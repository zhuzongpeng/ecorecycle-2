
import React from 'react';

interface ProfileProps {
  onLogout?: () => void;
}

const Profile: React.FC<ProfileProps> = ({ onLogout }) => {
  const menuItems = [
    { icon: 'account_balance_wallet', label: '我的钱包', color: 'text-blue-500' },
    { icon: 'location_on', label: '地址管理', color: 'text-red-500' },
    { icon: 'bar_chart', label: '回收统计', color: 'text-orange-500' },
    { icon: 'workspace_premium', label: '环保证书', color: 'text-amber-500' },
    { icon: 'support_agent', label: '客户服务', color: 'text-green-500' },
  ];

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen relative overflow-x-hidden pb-32">
      <header className="sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-6 pt-12 pb-4 flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">个人中心</h1>
        <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300">
          <span className="material-symbols-outlined">settings</span>
        </button>
      </header>

      <main className="px-5 flex flex-col gap-6 w-full max-w-md mx-auto">
        {/* Profile Card */}
        <section className="relative w-full bg-white dark:bg-zinc-800 rounded-2xl p-6 shadow-lg flex flex-col items-center text-center overflow-hidden group">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-700"></div>
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-br from-primary/30 to-transparent">
              <img 
                alt="Profile" 
                className="w-full h-full rounded-full object-cover border-4 border-white dark:border-zinc-800 shadow-sm" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjeqMGy0TDLwZWG88HB72Zp8_tzeUpymsdowm6tTIWWbwGOeLzbUojmnBH-pMWZxoHjxL8N3TiAGQF660AVMMvofmHQmsAtAkajTVJB9mgSIrxBwy3_kmpEFAqiQHOr2FtW8OOV9suWdu_mMdmhzKdrGuUQEpZFLQm3Cl09KTAVrMbn3p3A3rAyJq1hsHaK6GdN8E9qKWUrXaNlN1aFpe76D2G6A2orFD0H6954sUDg_tYx7zo6hr1a09K440VgNOTpZrs9dRvzzM" 
              />
            </div>
            <div className="absolute bottom-0 right-0 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full border-2 border-white dark:border-zinc-800 shadow-sm flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px]">eco</span>
              LV.3
            </div>
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">莎拉·詹金斯</h2>
          <p className="text-sm text-gray-500 mb-4 tracking-wide">让世界多一点绿色 🌍</p>
          <div className="flex items-center gap-2 mb-4 bg-primary/5 dark:bg-primary/10 px-3 py-1.5 rounded-full">
            <span className="material-symbols-outlined text-primary text-lg filled">bolt</span>
            <span className="text-primary font-bold text-sm">2,450 绿色能量</span>
          </div>
          
          <div className="grid grid-cols-2 gap-4 w-full mt-2 pt-4 border-t border-gray-100 dark:border-gray-800">
            <div className="flex flex-col items-center">
              <span className="text-gray-400 text-xs font-medium mb-1">本月回收 (kg)</span>
              <span className="text-gray-900 dark:text-white font-bold text-lg">12.5</span>
            </div>
            <div className="flex flex-col items-center border-l border-gray-100 dark:border-gray-800">
              <span className="text-gray-400 text-xs font-medium mb-1">碳减排 (g)</span>
              <span className="text-gray-900 dark:text-white font-bold text-lg">8,240</span>
            </div>
          </div>
        </section>

        {/* Menu Items */}
        <section className="bg-white dark:bg-zinc-800 rounded-2xl shadow-sm overflow-hidden border border-gray-100 dark:border-zinc-700">
          <div className="flex flex-col">
            {menuItems.map((item, index) => (
              <button 
                key={item.label}
                className={`flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group border-b border-gray-50 dark:border-zinc-700 last:border-0`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl bg-gray-50 dark:bg-zinc-700 flex items-center justify-center ${item.color} group-hover:bg-opacity-10 transition-colors`}>
                    <span className="material-symbols-outlined">{item.icon}</span>
                  </div>
                  <span className="font-medium text-base text-gray-700 dark:text-gray-200">{item.label}</span>
                </div>
                <span className="material-symbols-outlined text-gray-400 text-xl">chevron_right</span>
              </button>
            ))}
          </div>
        </section>

        {/* Logout Section */}
        <section className="mt-2">
          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 bg-white dark:bg-zinc-800 text-red-500 font-bold py-4 rounded-2xl shadow-sm border border-red-100 dark:border-red-900/30 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all active:scale-[0.98]"
          >
            <span className="material-symbols-outlined">logout</span>
            退出登录
          </button>
        </section>

        {/* Version Info */}
        <div className="text-center py-4">
          <p className="text-gray-400 text-[10px] font-medium tracking-widest uppercase">EcoRecycle v1.2.0</p>
        </div>
      </main>
    </div>
  );
};

export default Profile;
