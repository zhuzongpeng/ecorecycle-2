
import React, { useState } from 'react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-300">
      {/* Top Header */}
      <div className="flex items-center bg-transparent p-4 justify-between">
        <div className="text-[#121714] dark:text-white flex size-12 shrink-0 items-center justify-center cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors">
          <span className="material-symbols-outlined">close</span>
        </div>
        <h2 className="text-[#121714] dark:text-white text-lg font-bold leading-tight flex-1 text-center pr-12">
          {tab === 'login' ? '欢迎回来' : '开启环保之旅'}
        </h2>
      </div>

      <div className="flex-1 flex flex-col px-6 pb-12">
        {/* Banner Illustration */}
        <div className="relative w-full aspect-[4/3] flex items-center justify-center mb-8">
          <div className="absolute inset-0 bg-primary-light/10 rounded-full blur-3xl transform -translate-y-4 scale-110 animate-pulse"></div>
          <div 
            className="w-full h-full bg-center bg-no-repeat bg-contain z-10" 
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBC5bznmtmH5LEATYvf05kaCTKcu1fp7-HMBFhVzgw-zex-R_X64RUt_Op2l0MENlSiPhJdiEz41dj-sr_WV7syEWCL5M7yKYI_hnOH4yIrA9-ECZ-85VTnJwlmuPFMTve8TH6zjFpNKPrUFFVX2cQSa5uxN-2qygISy-VIY07RysmGifhEoEvLXilGArhz3qoTr6N2G-RAkPYks79o5ZHLaI6u_F5cbRvKrhLSA2aKW6waEyYshvt57GrJvYiD5rVCqMTO980FAgM")' }}
          ></div>
        </div>

        {/* Card Form */}
        <div className="w-full bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-xl shadow-primary/5 border border-neutral-100 dark:border-neutral-800 transition-all">
          <div className="pb-6">
            <div className="flex border-b border-neutral-100 dark:border-neutral-800 px-2 justify-between">
              <button 
                onClick={() => setTab('login')}
                className={`flex flex-col items-center justify-center border-b-[3px] pb-3 pt-2 flex-1 transition-all ${tab === 'login' ? 'border-primary-light text-primary-light' : 'border-transparent text-neutral-400'}`}
              >
                <p className="text-sm font-bold tracking-wide">账号登录</p>
              </button>
              <button 
                onClick={() => setTab('register')}
                className={`flex flex-col items-center justify-center border-b-[3px] pb-3 pt-2 flex-1 transition-all ${tab === 'register' ? 'border-primary-light text-primary-light' : 'border-transparent text-neutral-400'}`}
              >
                <p className="text-sm font-bold tracking-wide">立即注册</p>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-col">
              <p className="text-[#121714] dark:text-neutral-300 text-sm font-bold pb-2 px-1">手机号/邮箱</p>
              <input 
                className="form-input flex w-full rounded-xl text-[#121714] dark:text-white focus:outline-0 focus:ring-4 focus:ring-primary-light/10 border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 h-14 placeholder:text-neutral-400 p-[15px] text-base font-medium transition-all" 
                placeholder="请输入您的手机号或邮箱" 
                type="text" 
              />
            </div>

            <div className="flex flex-col">
              <p className="text-[#121714] dark:text-neutral-300 text-sm font-bold pb-2 px-1">密码</p>
              <div className="flex w-full items-stretch rounded-xl group relative">
                <input 
                  className="form-input flex w-full min-w-0 flex-1 rounded-xl text-[#121714] dark:text-white focus:outline-0 focus:ring-4 focus:ring-primary-light/10 border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 h-14 placeholder:text-neutral-400 p-[15px] text-base font-medium transition-all" 
                  placeholder="请输入您的密码" 
                  type={showPassword ? "text" : "password"} 
                />
                <button 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 cursor-pointer hover:text-primary-light"
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                    {showPassword ? 'visibility' : 'visibility_off'}
                  </span>
                </button>
              </div>
            </div>

            {tab === 'register' && (
              <div className="flex flex-col animate-in fade-in slide-in-from-top-2 duration-300">
                <p className="text-[#121714] dark:text-neutral-300 text-sm font-bold pb-2 px-1">确认密码</p>
                <input 
                  className="form-input flex w-full rounded-xl text-[#121714] dark:text-white focus:outline-0 focus:ring-4 focus:ring-primary-light/10 border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 h-14 placeholder:text-neutral-400 p-[15px] text-base font-medium transition-all" 
                  placeholder="请再次输入您的密码" 
                  type="password" 
                />
              </div>
            )}

            {tab === 'login' && (
              <div className="flex justify-end pt-1">
                <button className="text-primary-light text-sm font-bold hover:underline">忘记密码？</button>
              </div>
            )}

            <button 
              onClick={onLogin}
              className="w-full bg-primary-light text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-light/30 hover:bg-primary-light/90 transition-all active:scale-[0.98] mt-6 flex items-center justify-center gap-2"
            >
              <span>{tab === 'login' ? '登 录' : '注 册'}</span>
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Footer Policy */}
        <div className="mt-auto pt-10 text-center">
          <p className="text-neutral-400 dark:text-neutral-600 text-xs leading-relaxed max-w-[280px] mx-auto">
            {tab === 'login' ? '登录' : '注册'}即代表您已阅读并同意我们的 <br />
            <a className="text-primary-light font-bold" href="#">服务条款</a> & <a className="text-primary-light font-bold" href="#">隐私政策</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
