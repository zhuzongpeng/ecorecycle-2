
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

enum OrderTab {
  ACTIVE = '进行中',
  HISTORY = '历史订单'
}

interface OrderRecord {
  id: string;
  type: string;
  weight: string;
  date: string;
  timeSlot: string;
  status: string;
  img: string;
  createdAt: number;
}

const Orders: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<OrderTab>(OrderTab.ACTIVE);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 模拟加载
    const timer = setTimeout(() => {
      const storedOrders = JSON.parse(localStorage.getItem('user_orders') || '[]');
      
      // 如果没有数据，添加两条初始演示数据
      if (storedOrders.length === 0) {
        const demoOrders = [
          {
            id: "#RE-8821",
            type: "成人衣物",
            weight: "5-10kg",
            date: "明天, 10月24日",
            timeSlot: "14:00 - 16:00",
            status: "运输中",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEZOGNrDeDk-ymEJ85RE8nzgirQn8PLvvXt70lhzby50SxuxZA_Ci0IPldWFbry-lYfYLzlw2xF0fatGGIVVhyw-O3ezSjZIMFvMS68zQBXnAb1IyI3fttK5rdwkACdBmTV2QmBHIAkMLmTGEdIhqVPuoO60kOO1TJdY2O0N8zne142z9mLfOjAGFk7tUL5vvxE6ckI5jA4NXaCJcGARASBVeWFWhxzn4b8NlTzcc5Em8RWblen8RUl188L8qNFVJQD5a5SyLnMUQ",
            createdAt: Date.now() - 3600000
          },
          {
            id: "#RE-8904",
            type: "童装",
            weight: "5-10kg",
            date: "10月25日",
            timeSlot: "10:00 - 12:00",
            status: "已分配员",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8hp2AiC7XRQmu8vEg5y49zcmyktu_-1s7u64QyJpTCTrTibDELogDHxMIDuHCy49xp2Rs9LLFa8CMa8esV4CiYFfTIebuYjyvjML_0iymin4e2-Z2pbQSmMwIETS95I0tGcsyOitykSYviBzFBHmgbiVBQWEEVw0-MVrJzUxi2pOXFpmhyWK3-kE_rn2rh77ifm27i51jAmEuKAY-nusFWGgMf6W_U3tjOJ3hRpqk63gJFjgJ6PAl7-OkEUBfJA1Alhe29QyZLlM",
            createdAt: Date.now() - 7200000
          }
        ];
        localStorage.setItem('user_orders', JSON.stringify(demoOrders));
        setOrders(demoOrders);
      } else {
        setOrders(storedOrders);
      }
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      <div className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl border-b border-[#dfe2e1] dark:border-[#3d4744]">
        <div className="flex items-center p-4 pb-3 justify-between max-w-md mx-auto">
          <button 
            onClick={() => navigate('/')}
            className="text-primary dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-primary/10 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">我的订单</h2>
        </div>
        <div className="px-4 pb-0 max-w-md mx-auto">
          <div className="flex p-1 bg-primary/5 dark:bg-white/5 rounded-xl mb-3">
            <button 
              onClick={() => setActiveTab(OrderTab.ACTIVE)}
              className={`flex items-center justify-center rounded-lg py-2 flex-1 shadow-sm transition-all ${activeTab === OrderTab.ACTIVE ? 'bg-white dark:bg-primary text-primary dark:text-white' : 'text-[#6e7c78] dark:text-[#a1b0ad]'}`}
            >
              <p className="text-sm font-bold leading-normal">进行中</p>
            </button>
            <button 
              onClick={() => setActiveTab(OrderTab.HISTORY)}
              className={`flex items-center justify-center rounded-lg py-2 flex-1 shadow-sm transition-all ${activeTab === OrderTab.HISTORY ? 'bg-white dark:bg-primary text-primary dark:text-white' : 'text-[#6e7c78] dark:text-[#a1b0ad]'}`}
            >
              <p className="text-sm font-bold leading-normal">历史订单</p>
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-md mx-auto px-4 py-4 pb-24">
        {isLoading && (
          <div className="flex justify-center py-10">
            <span className="material-symbols-outlined animate-spin text-primary text-3xl">sync</span>
          </div>
        )}

        {!isLoading && activeTab === OrderTab.ACTIVE && (
          <section className="space-y-4">
            {orders.length > 0 ? (
              orders.map((order) => (
                <ActiveOrderCard 
                  key={order.id}
                  id={order.id} 
                  type={order.type} 
                  status={order.status} 
                  weight={order.weight} 
                  time={order.date} 
                  timeSlot={order.timeSlot}
                  img={order.img}
                />
              ))
            ) : (
              <div className="text-center py-20">
                <span className="material-symbols-outlined text-6xl text-gray-200 mb-4">inbox</span>
                <p className="text-gray-400">暂无进行中的订单</p>
                <button 
                  onClick={() => navigate('/booking')}
                  className="mt-4 text-primary font-bold"
                >
                  去预约回收
                </button>
              </div>
            )}
          </section>
        )}

        {!isLoading && activeTab === OrderTab.HISTORY && (
          <section className="space-y-4">
             <div className="pt-2 pb-2">
                <h3 className="text-[#131615] dark:text-white text-lg font-extrabold leading-tight tracking-[-0.015em]">往期订单</h3>
                <p className="text-[#6e7c78] dark:text-[#a1b0ad] text-sm">到目前为止，您已累计减少了 24kg 的纺织垃圾！</p>
              </div>
              <HistoryOrderCard 
                id="#RE-8790" 
                date="10月12日, 2023" 
                weight="9.4 kg" 
                points="+150 积分" 
                status="已完成" 
              />
              <HistoryOrderCard 
                id="#RE-8765" 
                date="2023年10月05日" 
                status="已取消" 
                cancelled
              />
          </section>
        )}
      </main>
    </div>
  );
};

const ActiveOrderCard: React.FC<{ id: string; type: string; status: string; weight: string; time: string; timeSlot: string; img: string }> = ({ id, type, status, weight, time, timeSlot, img }) => (
  <div className="flex flex-col items-stretch justify-start rounded-xl shadow-lg bg-white dark:bg-[#2c3633] border border-primary/5 overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
    <div 
      className="relative w-full h-40 bg-center bg-no-repeat bg-cover" 
      style={{ backgroundImage: `url("${img}")` }}
    >
      <div className={`absolute top-3 right-3 ${status === '运输中' ? 'bg-primary/90 text-white' : 'bg-white text-primary border border-primary/20'} px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-md`}>
        <span className="material-symbols-outlined text-[14px]">{status === '运输中' ? 'local_shipping' : 'assignment_ind'}</span>
        {status}
      </div>
    </div>
    <div className="flex w-full grow flex-col items-stretch justify-center gap-3 p-5">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-primary dark:text-primary/80 text-xs font-bold uppercase tracking-wider">{type}回收</p>
          <p className="text-[#131615] dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">订单号 {id}</p>
        </div>
        <div className="text-right">
          <p className="text-[#6e7c78] dark:text-[#a1b0ad] text-xs">预估重量</p>
          <p className="text-[#131615] dark:text-white font-bold">{weight}</p>
        </div>
      </div>
      <div className="flex items-center gap-3 bg-background-light dark:bg-background-dark/50 p-3 rounded-lg">
        <span className="material-symbols-outlined text-primary">calendar_today</span>
        <div>
          <p className="text-[#131615] dark:text-white text-sm font-medium">{time}</p>
          <p className="text-[#6e7c78] dark:text-[#a1b0ad] text-xs">{timeSlot}</p>
        </div>
      </div>
      <div className="flex items-center justify-between mt-1">
        <div className="flex -space-x-2">
          {[1, 2].map((i) => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-[#2c3633] bg-gray-200 overflow-hidden">
              <img className="w-full h-full object-cover" src={`https://picsum.photos/100/100?random=${i + (id.length)}`} alt="Avatar" />
            </div>
          ))}
          <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-white dark:border-[#2c3633] bg-primary text-white text-[10px] font-bold">
            +2
          </div>
        </div>
        <button className="flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-primary text-white text-sm font-bold transition-transform active:scale-95 shadow-md shadow-primary/20">
          <span className="truncate">联系小哥</span>
        </button>
      </div>
    </div>
  </div>
);

const HistoryOrderCard: React.FC<{ id: string; date: string; weight?: string; points?: string; status: string; cancelled?: boolean }> = ({ id, date, weight, points, status, cancelled }) => (
  <div className={`flex flex-col items-stretch justify-start rounded-xl overflow-hidden ${cancelled ? 'border border-dashed border-[#dfe2e1] dark:border-[#3d4744] bg-white/20 dark:bg-[#2c3633]/20' : 'shadow-md bg-white/60 dark:bg-[#2c3633]/60 grayscale-[0.2]'}`}>
    <div className="flex w-full grow flex-col items-stretch justify-center gap-3 p-5">
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-2">
          <span className={`material-symbols-outlined ${cancelled ? 'text-accent-bonus' : 'text-[#6e7c78] dark:text-[#a1b0ad]'}`}>{cancelled ? 'cancel' : 'check_circle'}</span>
          <p className={`text-lg font-bold leading-tight ${cancelled ? 'text-[#6e7c78] dark:text-[#a1b0ad]' : 'text-[#131615] dark:text-white'}`}>订单号 {id}</p>
        </div>
        <div className={`${cancelled ? 'bg-accent-bonus/10 text-accent-bonus' : 'bg-primary/10 text-primary'} px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest`}>
          {status}
        </div>
      </div>
      {cancelled ? (
        <p className="text-[#6e7c78] dark:text-[#a1b0ad] text-xs italic">订单已于 {date} 由用户取消</p>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          <div className="flex flex-col gap-0.5">
            <p className="text-[#6e7c78] dark:text-[#a1b0ad] text-[10px] uppercase font-bold">日期</p>
            <p className="text-[#131615] dark:text-white text-sm font-medium">{date}</p>
          </div>
          <div className="flex flex-col gap-0.5">
            <p className="text-[#6e7c78] dark:text-[#a1b0ad] text-[10px] uppercase font-bold">最终重量</p>
            <p className="text-[#131615] dark:text-white text-sm font-medium">{weight}</p>
          </div>
          <div className="flex flex-col gap-0.5 text-right">
            <p className="text-[#6e7c78] dark:text-[#a1b0ad] text-[10px] uppercase font-bold">奖励</p>
            <p className="text-primary dark:text-primary font-bold text-sm flex items-center justify-end gap-1">
              <span className="material-symbols-outlined text-[16px] filled">eco</span>
              {points}
            </p>
          </div>
        </div>
      )}
    </div>
  </div>
);

export default Orders;
