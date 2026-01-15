const mongoose = require('mongoose');

// 用户模型
const userSchema = new mongoose.Schema({
  id: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'admin' },
  createdAt: { type: String, default: () => new Date().toISOString() }
});

// 资讯模型
const newsSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: String,
  summary: String,
  content: String, // 存储富文本 HTML
  date: String,
  category: String,
  tags: [String],
  imageUrl: String,
  localImagePath: String,
  views: { type: Number, default: 0 },
  status: { type: String, default: 'published' }, // 'draft' | 'published'
  createdAt: { type: String, default: () => new Date().toISOString() },
  updatedAt: { type: String, default: () => new Date().toISOString() }
});

// 联系表单模型
const contactSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: String,
  company: String,
  email: String,
  phone: String,
  subject: String,
  message: String,
  date: { type: String, default: () => new Date().toISOString() }
});

// 系统配置模型
const configSchema = new mongoose.Schema({
  companyName: String,
  siteTitle: String,
  logoUrl: String,
  companyDescription: String,
  contactEmail: String,
  contactPhone: String,
  contactAddress: String,
  aiEndpoint: String,
  aiModel: String,
  aiApiKey: String,
  requestHeaders: String,
  generatePrompt: String,
  optimizePrompt: String
});

module.exports = {
  User: mongoose.model('User', userSchema),
  News: mongoose.model('News', newsSchema),
  Contact: mongoose.model('Contact', contactSchema),
  Config: mongoose.model('Config', configSchema)
};