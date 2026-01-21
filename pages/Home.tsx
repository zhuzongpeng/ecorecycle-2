
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      {/* Header */}
      <div className="flex items-center bg-transparent p-4 pb-2 justify-between">
        <div className="flex size-12 shrink-0 items-center">
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary/20" 
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAHV88RSPDv6B2dsimsRtNF7W_PBhalWf4PI313LseGwtFgT2UqRP0Hk3uDEsMUaIWwaZfAF4XYpj7pS59Ey9ohogwz9ejfw2bqYftTtFz7pQgtbdbJMOYLqLsROurRKaA9QZXXubsvUzZ-FUEW0LY0z_d0CHy0zHAzQYttwSR4dnx10o-RxTCi5VbD7BPcQMvfzoJJXHMns_s1iCCzZ5sweX0sJepVsGiiXCkTj_se_mlgyVp80LejrXN4wcPUrnn7T1n5iEUY26A")' }}
          ></div>
        </div>
        <div className="flex flex-col flex-1 px-3">
          <span className="text-xs font-medium text-primary/70 dark:text-primary/90 uppercase tracking-widest">欢迎回来</span>
          <h2 className="text-[#131615] dark:text-white text-lg font-bold leading-tight">莎拉·詹金斯</h2>
        </div>
        <div className="flex w-12 items-center justify-end">
          <button className="flex size-10 items-center justify-center rounded-full bg-white dark:bg-zinc-800 shadow-sm">
            <span className="material-symbols-outlined text-[#131615] dark:text-white">notifications</span>
          </button>
        </div>
      </div>

      {/* Stats Card */}
      <div className="p-4">
        <div className="relative overflow-hidden flex flex-col gap-4 rounded-xl p-6 bg-primary text-white shadow-xl shadow-primary/20">
          <div className="absolute -right-8 -top-8 size-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="flex justify-between items-start z-10">
            <div>
              <p className="text-white/80 text-sm font-medium uppercase tracking-wider">您的环保成就</p>
              <p className="text-3xl font-extrabold mt-1">50.4<span className="text-xl font-normal ml-1">kg 二氧化碳</span></p>
            </div>
            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-md">
              <span className="material-symbols-outlined">eco</span>
            </div>
          </div>
          <div className="flex gap-4 z-10 mt-2">
            <div className="flex-1 bg-white/10 rounded-lg p-3 backdrop-blur-sm border border-white/5">
              <p className="text-xs text-white/70">节约用水</p>
              <p className="text-lg font-bold">120L</p>
            </div>
            <div className="flex-1 bg-white/10 rounded-lg p-3 backdrop-blur-sm border border-white/5">
              <p className="text-xs text-white/70">环保积分</p>
              <p className="text-lg font-bold">2,450</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-4 py-4">
        <div className="bg-white dark:bg-zinc-900 rounded-xl p-6 border border-[#e5e7eb] dark:border-zinc-800 flex flex-col items-center text-center">
          <h3 className="text-xl font-bold mb-2">准备好断舍离了吗？</h3>
          <p className="text-[#6e7c78] dark:text-zinc-400 text-sm mb-6 max-w-[240px]">预约免费上门回收，让您的旧衣变奖励。</p>
          <button 
            onClick={() => navigate('/booking')}
            className="flex w-full items-center justify-center rounded-xl h-14 bg-primary text-white gap-3 text-base font-bold transition-transform active:scale-95 shadow-lg shadow-primary/20"
          >
            <span className="material-symbols-outlined">calendar_today</span>
            <span>预约上门回收</span>
          </button>
        </div>
      </div>

      {/* Prices List */}
      <div className="flex items-center justify-between px-4 pt-6 pb-2">
        <h3 className="text-[#131615] dark:text-white text-lg font-bold">当前回收金 (每公斤)</h3>
        <span className="text-primary text-sm font-semibold cursor-pointer">查看全部</span>
      </div>
      <div className="px-4 space-y-3">
        <PriceItem icon="apparel" title="普通衣物" desc="T恤、裤子和连衣裙" price="0.50" />
        <PriceItem icon="checkroom" title="外套大衣" desc="厚冬装及牛仔类" price="1.20" isHot />
      </div>

      {/* Process Section */}
      <div className="px-4 pt-10">
        <h3 className="text-[#131615] dark:text-white text-lg font-bold px-0 pb-6">回收流程</h3>
        <div className="grid grid-cols-4 gap-2 relative">
          <ProcessStep step={1} icon="edit_calendar" label="预约" active />
          <ProcessStep step={2} icon="inventory_2" label="打包" />
          <ProcessStep step={3} icon="local_shipping" label="取件" />
          <ProcessStep step={4} icon="card_giftcard" label="奖励" />
        </div>
      </div>

      {/* Tip Card */}
      <div className="px-4 pt-10 pb-10">
        <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-4 flex items-center gap-4 border border-primary/10">
          <span className="material-symbols-outlined text-primary">lightbulb</span>
          <p className="text-xs text-[#131615] dark:text-zinc-300 italic font-medium">"你知道吗？将衣物的使用寿命延长9个月，可以减少其30%的碳足迹。"</p>
        </div>
      </div>
    </div>
  );
};

const PriceItem: React.FC<{ icon: string; title: string; desc: string; price: string; isHot?: boolean }> = ({ icon, title, desc, price, isHot }) => (
  <div className="flex items-center gap-4 bg-white dark:bg-zinc-900 px-4 min-h-[72px] py-2 justify-between rounded-xl border border-[#e5e7eb] dark:border-zinc-800">
    <div className="flex items-center gap-4">
      <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-12">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-2">
          <p className="text-[#131615] dark:text-white text-base font-semibold">{title}</p>
          {isHot && (
            <span className="bg-accent-bonus/10 text-accent-bonus text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">热门</span>
          )}
        </div>
        <p className="text-[#6e7c78] dark:text-zinc-400 text-xs">{desc}</p>
      </div>
    </div>
    <div className="shrink-0 text-right">
      <p className={`text-base font-bold ${isHot ? 'text-accent-bonus' : 'text-[#131615] dark:text-white'}`}>¥{price}</p>
      <p className="text-[10px] text-zinc-400 font-medium">每公斤</p>
    </div>
  </div>
);

const ProcessStep: React.FC<{ step: number; icon: string; label: string; active?: boolean }> = ({ step, icon, label, active }) => (
  <div className="flex flex-col items-center gap-3">
    <div className={`size-12 rounded-full flex items-center justify-center z-10 relative bg-white dark:bg-zinc-800 border-2 ${active ? 'border-primary' : 'border-[#e5e7eb] dark:border-zinc-700'}`}>
      <span className={`material-symbols-outlined text-xl ${active ? 'text-primary' : 'text-[#6e7c78]'}`}>{icon}</span>
      <div className={`absolute -bottom-1 -right-1 size-5 rounded-full text-[10px] flex items-center justify-center font-bold ${active ? 'bg-primary text-white' : 'bg-[#e5e7eb] dark:bg-zinc-700 text-[#6e7c78]'}`}>
        {step}
      </div>
    </div>
    <p className={`text-[10px] font-bold text-center uppercase tracking-tight ${active ? 'text-[#131615] dark:text-zinc-300' : 'text-[#6e7c78]'}`}>{label}</p>
  </div>
);

export default Home;
