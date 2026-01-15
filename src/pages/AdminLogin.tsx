import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';
import { userService } from '@/services/dataService';

const AdminLogin: React.FC = () => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('password');
  const [isLoading, setIsLoading] = useState(false);
  const { setIsAuthenticated, setUserRole } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const user = userService.authenticate(username, password);
      if (user) {
        setIsAuthenticated(true);
        setUserRole(user.role);
        toast.success('登录成功，欢迎进入管理后台');
        navigate('/admin');
      } else {
        toast.error('用户名或密码错误');
      }
    } catch (error) {
      toast.error('登录失败，请稍后重试');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-lg">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-[#1A5653] rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-leaf text-white text-2xl"></i>
            </div>
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            后台管理登录
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            请输入管理员账号密码以登录
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="rounded-md -space-y-px">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                用户名
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[#1A5653] focus:border-[#1A5653] transition-colors duration-300"
                placeholder="用户名"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="mt-4">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                密码
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[#1A5653] focus:border-[#1A5653] transition-colors duration-300"
                placeholder="密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-[#1A5653] focus:ring-[#1A5653] border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                记住我
              </label>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-[#1A5653] hover:bg-[#154744] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1A5653] transition-colors duration-300"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center">
                  <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                  登录中...
                </div>
              ) : (
                <div className="flex items-center">
                  <i className="fa-solid fa-right-to-bracket mr-2"></i>
                  登录
                </div>
              )}
            </button>
          </div>
        </form>
        
        <div className="text-center mt-4 text-sm text-gray-600">
          <p>默认账号: admin | 默认密码: password</p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;