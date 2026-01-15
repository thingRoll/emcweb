require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const axios = require('axios');
const { User, News, Contact, Config } = require('./models/Schemas');

const app = express();
const PORT = process.env.PORT || 5000;

// 确保上传目录存在
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// 中间件
app.use(cors());
app.use(express.json());
// 静态资源托管
app.use('/uploads', express.static(uploadDir));

// 数据库连接
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/emcweb')
  .then(() => console.log('MongoDB 连接成功'))
  .catch(err => console.error('MongoDB 连接失败:', err));

// 文件上传配置
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// 认证中间件
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: '无权限' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token无效' });
  }
};

// ================= API 路由 =================

// 1. 用户认证
app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;
  const userCount = await User.countDocuments();
  // 初始化管理员
  if (userCount === 0 && username === 'admin' && password === 'password') {
    const hashedPassword = await bcrypt.hash('password', 10);
    const newUser = await User.create({ id: '1', username: 'admin', password: hashedPassword, role: 'admin' });
    const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET || 'secret');
    return res.json({ ...newUser.toObject(), token });
  }
  const user = await User.findOne({ username });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(400).json({ message: '用户名或密码错误' });
  }
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || 'secret');
  res.json({ ...user.toObject(), token });
});

// 2. 资讯管理 (News)
app.get('/api/news', async (req, res) => {
  const news = await News.find().sort({ createdAt: -1 });
  res.json(news);
});
app.post('/api/news', authMiddleware, async (req, res) => {
  const newNews = { ...req.body, id: Date.now() }; 
  const created = await News.create(newNews);
  res.json(created);
});
app.put('/api/news/:id', authMiddleware, async (req, res) => {
  const updated = await News.findOneAndUpdate(
    { id: req.params.id }, 
    { ...req.body, updatedAt: new Date().toISOString() }, 
    { new: true }
  );
  res.json(updated);
});
app.delete('/api/news/:id', authMiddleware, async (req, res) => {
  await News.findOneAndDelete({ id: req.params.id });
  res.json({ success: true });
});
app.post('/api/news/:id/view', async (req, res) => {
  await News.findOneAndUpdate({ id: req.params.id }, { $inc: { views: 1 } });
  res.json({ success: true });
});

// 3. 联系人管理 (Contacts)
app.get('/api/contacts', authMiddleware, async (req, res) => {
  const contacts = await Contact.find().sort({ date: -1 });
  res.json(contacts);
});
app.post('/api/contacts', async (req, res) => {
  const newContact = { ...req.body, id: Date.now().toString() };
  const created = await Contact.create(newContact);
  res.json(created);
});
app.delete('/api/contacts/:id', authMiddleware, async (req, res) => {
  await Contact.findOneAndDelete({ id: req.params.id });
  res.json({ success: true });
});

// 4. 系统配置 (Config)
app.get('/api/config', async (req, res) => {
  let config = await Config.findOne();
  if (!config) {
    config = await Config.create({
      aiEndpoint: "http://127.0.0.1:11434/api/generate",
      companyName: "山东宜美科"
    });
  }
  res.json(config);
});
app.put('/api/config', authMiddleware, async (req, res) => {
  const config = await Config.findOneAndUpdate({}, req.body, { new: true, upsert: true });
  res.json(config);
});

// 5. 文件上传
app.post('/api/upload', authMiddleware, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const url = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  res.json({ url });
});

// 6. AI 代理接口 (关键修复)
app.post('/api/ai/proxy', authMiddleware, async (req, res) => {
  try {
    const { prompt } = req.body;
    const config = await Config.findOne();
    
    if (!config || !config.aiEndpoint) {
      return res.status(400).json({ message: '请先在系统设置中配置 AI Endpoint' });
    }

    const endpoint = config.aiEndpoint;
    const model = config.aiModel || 'qwen3-energy:latest';

    console.log(`Backend calling AI: ${endpoint} [Model: ${model}]`);

    // 构造请求头
    const aiHeaders = { 'Content-Type': 'application/json' };
    try {
      if (config.requestHeaders) Object.assign(aiHeaders, JSON.parse(config.requestHeaders));
    } catch(e) {}
    if (config.aiApiKey) aiHeaders['Authorization'] = `Bearer ${config.aiApiKey}`;

    // --- 关键修复：根据 Endpoint 智能构造请求体 ---
    let requestBody = {};

    if (endpoint.includes('/api/generate')) {
      // 场景 A: Ollama Generate 接口 (严格模式)
      requestBody = {
        model: model,
        prompt: prompt,
        stream: false
      };
    } else {
      // 场景 B: OpenAI / Ollama Chat 接口 (兼容模式)
      requestBody = {
        model: model,
        messages: [{ role: "user", content: prompt }],
        stream: false
      };
    }

    // 发起请求
    const response = await axios.post(endpoint, requestBody, { 
      headers: aiHeaders,
      timeout: 60000 // 60秒超时
    });
    
    // 解析响应
    let content = '';
    if (response.data.response) {
      // Ollama 格式
      content = response.data.response;
    } else if (response.data.choices && response.data.choices[0]?.message?.content) {
      // OpenAI 格式
      content = response.data.choices[0].message.content;
    } else if (typeof response.data === 'string') {
      content = response.data;
    } else {
      content = JSON.stringify(response.data);
    }

    res.json({ content });

  } catch (error) {
    // 详细错误日志
    console.error('AI Proxy Error:', error.message);
    if (error.response) {
      console.error('AI Response Status:', error.response.status);
      console.error('AI Response Data:', JSON.stringify(error.response.data));
      return res.status(error.response.status).json({ 
        message: 'AI服务报错', 
        details: error.response.data 
      });
    }
    res.status(500).json({ message: 'AI服务连接失败', details: error.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));