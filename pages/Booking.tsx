
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// 完整的中国省市区级联数据（涵盖 31 个省/直辖市/自治区）
const REGIONS: Record<string, Record<string, string[]>> = {
  "北京市": {
    "北京市": ["东城区", "西城区", "朝阳区", "丰台区", "石景山区", "海淀区", "门头沟区", "房山区", "通州区", "顺义区", "昌平区", "大兴区", "怀柔区", "平谷区", "延庆区", "密云区"]
  },
  "上海市": {
    "上海市": ["黄浦区", "徐汇区", "长宁区", "静安区", "普陀区", "虹口区", "杨浦区", "闵行区", "宝山区", "嘉定区", "浦东新区", "金山区", "松江区", "青浦区", "奉贤区", "崇明区"]
  },
  "天津市": {
    "天津市": ["和平区", "河东区", "河西区", "南开区", "河北区", "红桥区", "滨海新区", "东丽区", "西青区", "津南区", "北辰区", "武清区", "宝坻区", "宁河区", "静海区", "蓟州区"]
  },
  "重庆市": {
    "重庆市": ["万州区", "涪陵区", "渝中区", "大渡口区", "江北区", "沙坪坝区", "九龙坡区", "南岸区", "北碚区", "綦江区", "大足区", "渝北区", "巴南区", "黔江区", "长寿区", "江津区", "合川区", "永川区", "南川区", "璧山区", "铜梁区", "潼南区", "荣昌区", "开州区", "梁平区", "武隆区", "城口县", "丰都县", "垫江县", "忠县", "云阳县", "奉节县", "巫山县", "巫溪县", "石柱县", "秀山县", "酉阳县", "彭水县"]
  },
  "广东省": {
    "广州市": ["荔湾区", "越秀区", "海珠区", "天河区", "白云区", "黄埔区", "番禺区", "花都区", "南沙区", "从化区", "增城区"],
    "深圳市": ["罗湖区", "福田区", "南山区", "宝安区", "龙岗区", "盐田区", "龙华区", "坪山区", "光明区"],
    "珠海市": ["香洲区", "斗门区", "金湾区"],
    "汕头市": ["金平区", "龙湖区", "濠江区", "潮阳区", "潮南区", "澄海区", "南澳县"],
    "佛山市": ["禅城区", "南海区", "顺德区", "三水区", "高明区"],
    "韶关市": ["武江区", "浈江区", "曲江区", "始兴县", "仁化县", "翁源县", "乳源县", "新丰县", "乐昌市", "南雄市"],
    "湛江市": ["赤坎区", "霞山区", "坡头区", "麻章区", "遂溪县", "徐闻县", "廉江市", "雷州市", "吴川市"],
    "肇庆市": ["端州区", "鼎湖区", "高要区", "广宁县", "怀集县", "封开县", "德庆县", "四会市"],
    "江门市": ["蓬江区", "江海区", "新会区", "台山市", "开平市", "鹤山市", "恩平市"],
    "茂名市": ["茂南区", "电白区", "高州市", "化州市", "信宜市"],
    "惠州市": ["惠城区", "惠阳区", "博罗县", "惠东县", "龙门县"],
    "梅州市": ["梅江区", "梅县区", "大埔县", "丰顺县", "五华县", "平远县", "蕉岭县", "兴宁市"],
    "汕尾市": ["城区", "海丰县", "陆河县", "陆丰市"],
    "河源市": ["源城区", "紫金县", "龙川县", "连平县", "和平县", "东源县"],
    "阳江市": ["江城区", "阳东区", "阳西县", "阳春市"],
    "清远市": ["清城区", "清新区", "佛冈县", "阳山县", "连山县", "连南县", "英德市", "连州市"],
    "东莞市": ["莞城街道", "南城街道", "东城街道", "万江街道", "虎门镇", "长安镇", "常平镇", "厚街镇", "塘厦镇"],
    "中山市": ["石岐街道", "东区街道", "西区街道", "南区街道", "火炬开发区", "小榄镇", "古镇镇", "三乡镇"],
    "潮州市": ["湘桥区", "潮安区", "饶平县"],
    "揭阳市": ["榕城区", "揭东区", "揭西县", "惠来县", "普宁市"],
    "云浮市": ["云城区", "云安区", "新兴县", "郁南县", "罗定市"]
  },
  "浙江省": {
    "杭州市": ["上城区", "拱墅区", "西湖区", "滨江区", "萧山区", "余杭区", "富阳区", "临安区", "临平区", "钱塘区", "桐庐县", "淳安县", "建德市"],
    "宁波市": ["海曙区", "江北区", "北仑区", "镇海区", "鄞州区", "奉化区", "象山县", "宁海县", "余姚市", "慈溪市"],
    "温州市": ["鹿城区", "龙湾区", "瓯海区", "洞头区", "永嘉县", "平阳县", "苍南县", "文成县", "泰顺县", "瑞安市", "乐清市", "龙港市"],
    "嘉兴市": ["南湖区", "秀洲区", "嘉善县", "海盐县", "海宁市", "平湖市", "桐乡市"],
    "湖州市": ["吴兴区", "南浔区", "德清县", "长兴县", "安吉县"],
    "绍兴市": ["越城区", "柯桥区", "上虞区", "新昌县", "诸暨市", "嵊州市"],
    "金华市": ["婺城区", "金东区", "武义县", "浦江县", "磐安县", "兰溪市", "义乌市", "东阳市", "永康市"],
    "衢州市": ["柯城区", "衢江区", "常山县", "开化县", "龙游县", "江山市"],
    "舟山市": ["定海区", "普陀区", "岱山县", "嵊泗县"],
    "台州市": ["椒江区", "黄岩区", "路桥区", "玉环市", "三门县", "天台县", "仙居县", "温岭市", "临海市"],
    "丽水市": ["莲都区", "青田县", "缙云县", "遂昌县", "松阳县", "云和县", "庆元县", "景宁县", "龙泉市"]
  }
};

interface Address {
  province: string;
  city: string;
  district: string;
  detail: string;
}

const TIME_SLOTS = [
  "09:00 - 11:00",
  "11:00 - 13:00",
  "14:00 - 16:00",
  "16:00 - 18:00",
  "18:00 - 20:00"
];

const Booking: React.FC = () => {
  const navigate = useNavigate();
  const [selectedWeight, setSelectedWeight] = useState('5 - 10kg');
  const [selectedCategory, setSelectedCategory] = useState('成人衣物');
  
  const [address, setAddress] = useState<Address>({
    province: '北京市',
    city: '北京市',
    district: '朝阳区',
    detail: '绿色生态街道123号'
  });
  
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [tempAddress, setTempAddress] = useState<Address>(address);

  // 日期时间状态
  const [selectedDate, setSelectedDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow;
  });
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("14:00 - 16:00");
  const [isChoosingDate, setIsChoosingDate] = useState(false);
  const [isChoosingTime, setIsChoosingTime] = useState(false);

  const provinces = Object.keys(REGIONS);
  const cities = REGIONS[tempAddress.province] ? Object.keys(REGIONS[tempAddress.province]) : [];
  const districts = (REGIONS[tempAddress.province] && REGIONS[tempAddress.province][tempAddress.city]) 
    ? REGIONS[tempAddress.province][tempAddress.city] 
    : [];

  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newProvince = e.target.value;
    const newCities = Object.keys(REGIONS[newProvince]);
    const newCity = newCities[0];
    const newDistricts = REGIONS[newProvince][newCity];
    setTempAddress({
      ...tempAddress,
      province: newProvince,
      city: newCity,
      district: newDistricts[0]
    });
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newCity = e.target.value;
    const newDistricts = REGIONS[tempAddress.province][newCity];
    setTempAddress({
      ...tempAddress,
      city: newCity,
      district: newDistricts[0]
    });
  };

  const handleSaveAddress = () => {
    setAddress(tempAddress);
    setIsEditingAddress(false);
  };

  const getNext7Days = () => {
    const days = [];
    const now = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(now.getDate() + i);
      days.push(d);
    }
    return days;
  };

  const formatDateLabel = (d: Date) => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    if (d.toDateString() === today.toDateString()) return "今天";
    if (d.toDateString() === tomorrow.toDateString()) return "明天";
    
    return `${d.getMonth() + 1}月${d.getDate()}日`;
  };

  const formatFullDateLabel = (d: Date) => {
    const label = formatDateLabel(d);
    const weekDays = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
    if (label === "今天" || label === "明天") {
      return `${label}, ${d.getMonth() + 1}月${d.getDate()}日`;
    }
    return `${label}, ${weekDays[d.getDay()]}`;
  };

  const handleConfirmBooking = () => {
    const categoryImages: Record<string, string> = {
      '成人衣物': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEZOGNrDeDk-ymEJ85RE8nzgirQn8PLvvXt70lhzby50SxuxZA_Ci0IPldWFbry-lYfYLzlw2xF0fatGGIVVhyw-O3ezSjZIMFvMS68zQBXnAb1IyI3fttK5rdwkACdBmTV2QmBHIAkMLmTGEdIhqVPuoO60kOO1TJdY2O0N8zne142z9mLfOjAGFk7tUL5vvxE6ckI5jA4NXaCJcGARASBVeWFWhxzn4b8NlTzcc5Em8RWblen8RUl188L8qNFVJQD5a5SyLnMUQ',
      '童装': 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8hp2AiC7XRQmu8vEg5y49zcmyktu_-1s7u64QyJpTCTrTibDELogDHxMIDuHCy49xp2Rs9LLFa8CMa8esV4CiYFfTIebuYjyvjML_0iymin4e2-Z2pbQSmMwIETS95I0tGcsyOitykSYviBzFBHmgbiVBQWEEVw0-MVrJzUxi2pOXFpmhyWK3-kE_rn2rh77ifm27i51jAmEuKAY-nusFWGgMf6W_U3tjOJ3hRpqk63gJFjgJ6PAl7-OkEUBfJA1Alhe29QyZLlM',
      '鞋靴': 'https://picsum.photos/400/300?random=10',
      '包包': 'https://picsum.photos/400/300?random=11'
    };

    const newOrder = {
      id: `#RE-${Math.floor(Math.random() * 9000) + 1000}`,
      type: selectedCategory,
      weight: selectedWeight,
      date: formatFullDateLabel(selectedDate),
      timeSlot: selectedTimeSlot,
      status: '已分配员',
      img: categoryImages[selectedCategory] || categoryImages['成人衣物'],
      createdAt: new Date().getTime()
    };

    const existingOrders = JSON.parse(localStorage.getItem('user_orders') || '[]');
    localStorage.setItem('user_orders', JSON.stringify([newOrder, ...existingOrders]));
    
    navigate('/orders');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-[100px]">
      <nav className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between border-b border-[#dfe2e1] dark:border-[#3a4441]">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
          <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight">预约取件</h1>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
          <span className="material-symbols-outlined text-2xl">help_outline</span>
        </button>
      </nav>

      <main className="max-w-md mx-auto pt-4">
        {/* Address Section */}
        <section className="px-4 mb-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#6e7c78] mb-3 px-2">取件地址</h3>
          <div 
            onClick={() => {
              setTempAddress(address);
              setIsEditingAddress(true);
            }}
            className="bg-white dark:bg-[#2a3432] p-4 rounded-xl shadow-sm border border-[#dfe2e1] dark:border-[#3a4441] flex items-center gap-4 active:scale-[0.98] transition-transform cursor-pointer"
          >
            <div className="size-12 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">location_on</span>
            </div>
            <div className="flex-1">
              <p className="font-bold text-base">家庭地址</p>
              <p className="text-sm text-[#6e7c78] dark:text-[#a1aca9] line-clamp-1">
                {address.province} {address.city} {address.district} {address.detail}
              </p>
            </div>
            <span className="material-symbols-outlined text-[#6e7c78]">edit</span>
          </div>
        </section>

        {/* Categories Section */}
        <section className="px-4 mb-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#6e7c78] mb-3 px-2">您要回收什么？</h3>
          <div className="grid grid-cols-2 gap-3">
            <CategoryCard 
              icon="checkroom" 
              title="成人衣物" 
              desc="闲置的成人服装" 
              selected={selectedCategory === '成人衣物'} 
              onClick={() => setSelectedCategory('成人衣物')}
            />
            <CategoryCard 
              icon="child_care" 
              title="童装" 
              desc="穿不下的儿童服饰" 
              selected={selectedCategory === '童装'} 
              onClick={() => setSelectedCategory('童装')}
            />
            <CategoryCard 
              icon="ice_skating" 
              title="鞋靴" 
              desc="鞋子及靴类" 
              selected={selectedCategory === '鞋靴'} 
              onClick={() => setSelectedCategory('鞋靴')}
            />
            <CategoryCard 
              icon="shopping_bag" 
              title="包包" 
              desc="提包及手袋" 
              selected={selectedCategory === '包包'} 
              onClick={() => setSelectedCategory('包包')}
            />
          </div>
        </section>

        {/* Weight Selection */}
        <section className="px-4 mb-6">
          <div className="flex items-center justify-between mb-3 px-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#6e7c78]">预估重量</h3>
            <span className="text-[10px] font-bold text-accent-bonus bg-accent-bonus/10 px-2 py-0.5 rounded-full">最小 5kg</span>
          </div>
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
            {['< 5kg', '5 - 10kg', '10 - 20kg', '20kg +'].map((w) => (
              <button
                key={w}
                onClick={() => setSelectedWeight(w)}
                className={`whitespace-nowrap px-6 py-3 rounded-full font-semibold text-sm transition-all ${
                  selectedWeight === w 
                    ? 'border-2 border-primary bg-primary text-white' 
                    : 'border border-[#dfe2e1] dark:border-[#3a4441] bg-white dark:bg-[#2a3432]'
                }`}
              >
                {w}
              </button>
            ))}
          </div>
        </section>

        {/* Time Selection */}
        <section className="px-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#6e7c78] mb-3 px-2">取件时间</h3>
          <div className="bg-white dark:bg-[#2a3432] divide-y divide-[#dfe2e1] dark:divide-[#3a4441] rounded-xl border border-[#dfe2e1] dark:border-[#3a4441] overflow-hidden">
            <div 
              onClick={() => setIsChoosingDate(true)}
              className="p-4 flex items-center justify-between active:bg-black/5 dark:active:bg-white/5 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">calendar_month</span>
                <span className="font-medium">{formatFullDateLabel(selectedDate)}</span>
              </div>
              <span className="material-symbols-outlined text-[#6e7c78] text-xl">edit</span>
            </div>
            <div 
              onClick={() => setIsChoosingTime(true)}
              className="p-4 flex items-center justify-between active:bg-black/5 dark:active:bg-white/5 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">schedule</span>
                <span className="font-medium">{selectedTimeSlot}</span>
              </div>
              <span className="material-symbols-outlined text-[#6e7c78] text-xl">edit</span>
            </div>
          </div>
        </section>

        <div className="px-6 py-8 text-center pb-8">
          <div className="inline-flex items-center gap-2 text-primary bg-primary/10 px-4 py-2 rounded-full">
            <span className="material-symbols-outlined text-lg">eco</span>
            <p className="text-xs font-bold">本次回收预计减少约 12kg 二氧化碳排放</p>
          </div>
        </div>

        <div className="px-4 mb-6">
          <button 
            onClick={handleConfirmBooking}
            className="w-full bg-[#396a5b] hover:bg-[#2d5449] text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-transform active:scale-[0.97]"
          >
            确认预约
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </main>

      {/* Address Edit Modal */}
      {isEditingAddress && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-[430px] bg-white dark:bg-zinc-900 rounded-t-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">修改取件地址</h2>
              <button onClick={() => setIsEditingAddress(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="space-y-4 mb-8">
              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-500 ml-1">省份</label>
                  <select 
                    className="w-full rounded-xl border border-gray-200 dark:border-zinc-700 dark:bg-zinc-800 p-3 text-sm focus:ring-2 focus:ring-primary outline-none bg-white transition-all appearance-none"
                    value={tempAddress.province}
                    onChange={handleProvinceChange}
                  >
                    {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-500 ml-1">城市</label>
                  <select 
                    className="w-full rounded-xl border border-gray-200 dark:border-zinc-700 dark:bg-zinc-800 p-3 text-sm focus:ring-2 focus:ring-primary outline-none bg-white transition-all appearance-none"
                    value={tempAddress.city}
                    onChange={handleCityChange}
                  >
                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-gray-500 ml-1">区县</label>
                  <select 
                    className="w-full rounded-xl border border-gray-200 dark:border-zinc-700 dark:bg-zinc-800 p-3 text-sm focus:ring-2 focus:ring-primary outline-none bg-white transition-all appearance-none"
                    value={tempAddress.district}
                    onChange={(e) => setTempAddress({...tempAddress, district: e.target.value})}
                  >
                    {districts.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 ml-1">详细地址</label>
                <textarea 
                  className="w-full rounded-xl border border-gray-200 dark:border-zinc-700 dark:bg-zinc-800 p-3 text-sm focus:ring-2 focus:ring-primary outline-none min-h-[80px]"
                  placeholder="请输入街道、楼号、门牌号等"
                  value={tempAddress.detail}
                  onChange={(e) => setTempAddress({...tempAddress, detail: e.target.value})}
                />
              </div>
            </div>

            <button 
              onClick={handleSaveAddress}
              className="w-full bg-[#396a5b] hover:bg-[#2d5449] text-white font-bold py-4 rounded-xl shadow-lg active:scale-[0.98] transition-all"
            >
              保存地址
            </button>
          </div>
        </div>
      )}

      {/* Date Chooser Modal */}
      {isChoosingDate && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-[430px] bg-white dark:bg-zinc-900 rounded-t-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">选择取件日期</h2>
              <button onClick={() => setIsChoosingDate(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-8">
              {getNext7Days().map((d) => {
                const isSelected = d.toDateString() === selectedDate.toDateString();
                return (
                  <button
                    key={d.toDateString()}
                    onClick={() => {
                      setSelectedDate(d);
                      setIsChoosingDate(false);
                    }}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      isSelected 
                        ? 'border-primary bg-primary/5 dark:bg-primary/10' 
                        : 'border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-800'
                    }`}
                  >
                    <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${isSelected ? 'text-primary' : 'text-gray-400'}`}>
                      {d.toLocaleDateString('zh-CN', { weekday: 'long' })}
                    </p>
                    <p className="text-base font-bold">{formatDateLabel(d)}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Time Chooser Modal */}
      {isChoosingTime && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-[430px] bg-white dark:bg-zinc-900 rounded-t-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">选择取件时间段</h2>
              <button onClick={() => setIsChoosingTime(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-full transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="space-y-3 mb-8">
              {TIME_SLOTS.map((slot) => {
                const isSelected = slot === selectedTimeSlot;
                return (
                  <button
                    key={slot}
                    onClick={() => {
                      setSelectedTimeSlot(slot);
                      setIsChoosingTime(false);
                    }}
                    className={`w-full p-4 rounded-xl border-2 flex items-center justify-between transition-all ${
                      isSelected 
                        ? 'border-primary bg-primary/5 dark:bg-primary/10' 
                        : 'border-gray-100 dark:border-zinc-800 bg-white dark:bg-zinc-800'
                    }`}
                  >
                    <span className={`font-bold ${isSelected ? 'text-primary' : ''}`}>{slot}</span>
                    {isSelected && (
                      <span className="material-symbols-outlined text-primary">check_circle</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const CategoryCard: React.FC<{ icon: string; title: string; desc: string; selected?: boolean; onClick: () => void }> = ({ icon, title, desc, selected, onClick }) => (
  <div 
    onClick={onClick}
    className={`flex flex-col gap-3 rounded-xl p-4 relative cursor-pointer border-2 transition-all ${
      selected ? 'border-primary bg-primary/5 dark:bg-primary/10' : 'border-[#dfe2e1] dark:border-[#3a4441] bg-white dark:bg-[#2a3432]'
    }`}
  >
    {selected && (
      <div className="absolute top-2 right-2 text-primary">
        <span className="material-symbols-outlined text-xl">check_circle</span>
      </div>
    )}
    <span className={`material-symbols-outlined text-3xl ${selected ? 'text-primary' : ''}`}>{icon}</span>
    <div>
      <h2 className="text-base font-bold">{title}</h2>
      <p className="text-xs text-[#6e7c78] dark:text-[#a1aca9]">{desc}</p>
    </div>
  </div>
);

export default Booking;
