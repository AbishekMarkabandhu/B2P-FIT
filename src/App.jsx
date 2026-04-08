import React, { useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { LayoutDashboard, CalendarDays, ClipboardList, Info, RotateCcw, CheckCircle2, XCircle, Flame } from 'lucide-react';

const TNFitnessTracker = () => {
  const [activeTab, setActiveTab] = useState('tracker');
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [showAbout, setShowAbout] = useState(false);
  
  const [monthConfig, setMonthConfig] = useState({ name: "", days: 0, month: "", year: 2026 });
  const [isConfigured, setIsConfigured] = useState(false);
  const [customPlan, setCustomPlan] = useState([]);
  const [stats, setStats] = useState([{ name: 'Done', value: 0 }, { name: 'Pending', value: 0 }]);

  const COLORS = ['#DC2626', '#F1F5F9']; 

  const foodOptions = [
    { name: "Idli / Sambhar", type: "Moderate", workout: "20 min Brisk Walk", emoji: "🍚", val: 30 },
    { name: "Full Meals / Biryani", type: "Heavy", workout: "40 min HIIT Workout", emoji: "🍛", val: 80 },
    { name: "Millets / Salads", type: "Light", workout: "15 min Yoga", emoji: "🌾", val: 20 },
    { name: "Parotta / Fast Food", type: "Cheat", workout: "1 Hour Intense Cardio", emoji: "🥐", val: 100 },
  ];

  const fifteenDayPlan = [
    { day: 1, b: "Kambu Koozh", l: "Keerai Satham", d: "2 Idli + Sambhar" },
    { day: 2, b: "Thinai Pongal", l: "Vazhaipoo Poriyal + Rice", d: "Wheat Dosa" },
    { day: 3, b: "Boiled Eggs + Fruit", l: "Sambar Rice + Beetroot", d: "Veg Soup" },
    { day: 4, b: "Ragi Puttu", l: "Mutton/Chicken Soup + Rice", d: "Oats Upma" },
    { day: 5, b: "Paniyaram (Less Oil)", l: "Kootu + Brown Rice", d: "Papaya Salad" },
    { day: 6, b: "Sprouted Moong Dal", l: "Curd Rice + Pickle", d: "Chapati + Dal" },
    { day: 7, b: "Idiyappam + Coconut Milk", l: "Fish Curry (Less Oil)", d: "Milk + Nuts" },
    { day: 8, b: "Varagu Arisi Upma", l: "Karuveppilai Satham", d: "Steamed Corn" },
    { day: 9, b: "Adai Avial", l: "Vathal Kuzhambu + Rice", d: "Fruit Bowl" },
    { day: 10, b: "Oats Porridge", l: "Millet Briyani (Veg)", d: "Sprouts Salad" },
    { day: 11, b: "Kuthiraivali Dosa", l: "Rasam Rice + Egg", d: "Vegetable Salad" },
    { day: 12, b: "Bread Toast + PB", l: "Lemon Rice + Aviyal", d: "Clear Soup" },
    { day: 13, b: "Semiya Upma", l: "Pulinthari + Rice", d: "Baked Sweet Potato" },
    { day: 14, b: "Ragi Malt + Walnuts", l: "Grilled Chicken/Paneer", d: "Millet Curd Rice" },
    { day: 15, b: "Masala Omelette", l: "Standard Tamil Meals", d: "Light Veg Wrap" },
  ];

  const handleDayUpdate = (index, status) => {
    const newPlan = [...customPlan];
    newPlan[index].status = status;
    setCustomPlan(newPlan);
    const done = newPlan.filter(d => d.status === 'done').length;
    setStats([{ name: 'Done', value: done }, { name: 'Pending', value: newPlan.length - done }]);
  };

  const startMonth = (e) => {
    e.preventDefault();
    const rows = Array.from({ length: parseInt(monthConfig.days) }, (_, i) => ({
      day: i + 1, b: "", l: "", d: "", status: 'pending'
    }));
    setCustomPlan(rows);
    setStats([{ name: 'Done', value: 0 }, { name: 'Pending', value: rows.length }]);
    setIsConfigured(true);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      {/* NAVIGATION */}
      <nav className="bg-black text-white px-6 py-4 sticky top-0 z-50 shadow-xl">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-red-600 w-9 h-9 rounded flex items-center justify-center font-black italic">B</div>
            <span className="text-xl font-black tracking-tighter uppercase italic">B2P - <span className="text-red-600">Fit</span></span>
          </div>
          <div className="hidden md:flex bg-white/10 p-1 rounded-lg gap-1 border border-white/5 font-bold">
            <NavBtn active={activeTab === 'tracker'} onClick={() => setActiveTab('tracker')} icon={<LayoutDashboard size={16}/>} label="Tracker" />
            <NavBtn active={activeTab === '15day'} onClick={() => setActiveTab('15day')} icon={<CalendarDays size={16}/>} label="Diet Plan" />
            <NavBtn active={activeTab === 'custom'} onClick={() => setActiveTab('custom')} icon={<ClipboardList size={16}/>} label="Month Builder" />
          </div>
          <button onClick={() => setShowAbout(true)} className="p-2 hover:bg-red-600 rounded-full transition-all text-white/70 hover:text-white">
            <Info size={20}/>
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6">
        {/* --- TRACKER TAB --- */}
        {activeTab === 'tracker' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <header className="text-center py-12">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-slate-100 border border-slate-200 text-red-600 text-[10px] font-black uppercase tracking-widest mb-4">
                <Flame size={12} fill="currentColor"/> Tamil Nadu Health Protocol
              </div>
              <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-4 uppercase text-black">
                Fuel. <span className="text-red-600">Train.</span> Repeat.
              </h1>
              <p className="text-slate-500 text-lg max-w-xl mx-auto italic font-medium">B2P Fitness: The intersection of traditional diet and modern intensity.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 bg-white p-10 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex justify-between items-center mb-10 text-black">
                  <h2 className="text-3xl font-black italic uppercase">Intake Log</h2>
                  <button onClick={() => setSelectedMeal(null)} className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-red-600 transition-colors">
                    <RotateCcw size={14}/> Reset
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {foodOptions.map((food, i) => (
                    <button key={i} onClick={() => setSelectedMeal(food)} 
                      className={`flex items-center gap-5 p-6 rounded-xl border-2 transition-all text-left ${selectedMeal?.name === food.name ? 'border-red-600 bg-red-50' : 'border-slate-100 bg-slate-50 hover:border-slate-300'}`}>
                      <span className="text-4xl">{food.emoji}</span>
                      <div>
                        <p className="font-black text-black uppercase text-sm">{food.name}</p>
                        <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">{food.type}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className={`p-10 rounded-2xl shadow-xl transition-all duration-500 border-t-8 border-red-600 ${selectedMeal ? 'bg-black text-white scale-100' : 'bg-slate-50 text-slate-300 border-slate-200 scale-95 opacity-50'}`}>
                  <p className={`text-[10px] font-black uppercase tracking-[0.3em] mb-6 ${selectedMeal ? 'text-red-500' : 'text-slate-400'}`}>Target Routine</p>
                  {selectedMeal ? (
                    <>
                      <h3 className="text-4xl font-black mb-8 italic uppercase leading-tight">{selectedMeal.workout}</h3>
                      <button className="w-full py-5 bg-red-600 text-white rounded font-black uppercase text-xs tracking-widest hover:bg-red-700 shadow-lg shadow-red-600/20">Start Session</button>
                    </>
                  ) : <p className="text-xl font-bold italic py-10 uppercase text-center">Waiting for Input...</p>}
                </div>
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 text-center">Intensity Spectrum</h4>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={foodOptions}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" hide />
                        <Bar dataKey="val" fill="#DC2626" radius={[4, 4, 0, 0]} barSize={50} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- DIET PLAN TAB --- */}
        {activeTab === '15day' && (
          <div className="bg-white p-12 rounded-2xl border border-slate-200 shadow-sm animate-in zoom-in duration-500">
            <div className="mb-12 border-l-8 border-red-600 pl-6 text-black">
              <h2 className="text-4xl font-black uppercase italic">The 15-Day <span className="text-red-600">Regimen</span></h2>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-[0.2em] mt-2">Distinct Tamil Nadu Traditions</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {fifteenDayPlan.map((item) => (
                <div key={item.day} className="bg-slate-50 p-6 rounded-xl border border-slate-100 hover:border-red-600 hover:shadow-xl transition-all duration-300 group">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-red-600 font-black text-xs bg-white px-3 py-1 rounded shadow-sm border border-red-100">DAY {item.day}</span>
                    <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
                  </div>
                  <div className="space-y-5 text-black">
                    <div className="border-b border-slate-200 pb-2">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 group-hover:text-red-600 transition-colors">Breakfast</p>
                      <p className="text-sm font-black uppercase leading-tight">{item.b}</p>
                    </div>
                    <div className="border-b border-slate-200 pb-2">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 group-hover:text-red-600 transition-colors">Lunch</p>
                      <p className="text-sm font-black uppercase leading-tight">{item.l}</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 group-hover:text-red-600 transition-colors">Dinner</p>
                      <p className="text-sm font-black uppercase leading-tight">{item.d}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --- MONTH BUILDER TAB --- */}
        {activeTab === 'custom' && (
          <div className="animate-in slide-in-from-bottom-8 duration-700">
            {!isConfigured ? (
              <div className="max-w-md mx-auto bg-white p-12 rounded-2xl shadow-2xl border-t-[8px] border-black mt-10 text-black">
                <h2 className="text-4xl font-black mb-2 uppercase italic">Setup Plan</h2>
                <p className="text-slate-400 text-[10px] font-black mb-10 uppercase tracking-widest">Monthly Metric Builder</p>
                <form onSubmit={startMonth} className="space-y-5">
                  <Input label="Name" placeholder="Abishek" onChange={(e)=>setMonthConfig({...monthConfig, name:e.target.value})} />
                  <Input label="Total Days" type="number" placeholder="30" onChange={(e)=>setMonthConfig({...monthConfig, days:e.target.value})} />
                  <div className="flex gap-4">
                    <Input label="Month" placeholder="April" onChange={(e)=>setMonthConfig({...monthConfig, month:e.target.value})} />
                    <Input label="Year" placeholder="2026" onChange={(e)=>setMonthConfig({...monthConfig, year:e.target.value})} />
                  </div>
                  <button className="w-full bg-red-600 text-white py-5 rounded font-black uppercase tracking-widest hover:bg-black transition-all mt-6 shadow-xl">Generate Sheet</button>
                </form>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-8 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div className="text-black">
                      <h2 className="text-3xl font-black italic uppercase">{monthConfig.name}'s {monthConfig.month}</h2>
                      <p className="text-[10px] font-black text-red-600 uppercase tracking-[0.3em]">{monthConfig.year} Fitness Journal</p>
                    </div>
                    <button onClick={() => setIsConfigured(false)} className="bg-black text-white px-5 py-2 rounded font-black text-[10px] uppercase hover:bg-red-600 transition-colors shadow-lg shadow-black/10">Reset</button>
                  </div>
                  <div className="overflow-x-auto max-h-[600px] overflow-y-auto custom-scroll">
                    <table className="w-full text-left">
                      <thead className="sticky top-0 bg-white z-20 border-b border-slate-100">
                        <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          <th className="p-6">Day</th>
                          <th>Breakfast</th>
                          <th>Lunch</th>
                          <th>Dinner</th>
                          <th className="text-center">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-black">
                        {customPlan.map((d, i) => (
                          <tr key={i} className={`hover:bg-slate-50 transition-colors ${d.status === 'done' ? 'bg-red-50' : ''}`}>
                            <td className="p-6 font-black text-red-600">{d.day}</td>
                            <td><input className="bg-transparent border-none outline-none w-full text-sm font-bold text-slate-700" placeholder="..." value={d.b} onChange={(e) => { const n = [...customPlan]; n[i].b = e.target.value; setCustomPlan(n); }} /></td>
                            <td><input className="bg-transparent border-none outline-none w-full text-sm font-bold text-slate-700" placeholder="..." value={d.l} onChange={(e) => { const n = [...customPlan]; n[i].l = e.target.value; setCustomPlan(n); }} /></td>
                            <td><input className="bg-transparent border-none outline-none w-full text-sm font-bold text-slate-700" placeholder="..." value={d.d} onChange={(e) => { const n = [...customPlan]; n[i].d = e.target.value; setCustomPlan(n); }} /></td>
                            <td className="p-4">
                              <div className="flex justify-center gap-4">
                                <button onClick={() => handleDayUpdate(i, 'done')} className={`${d.status === 'done' ? 'text-red-600 scale-125' : 'text-slate-200'} hover:text-red-500 transition-all`}><CheckCircle2 size={24}/></button>
                                <button onClick={() => handleDayUpdate(i, 'pending')} className={`${d.status === 'pending' ? 'text-black scale-110' : 'text-slate-200'} hover:text-black transition-all`}><XCircle size={24}/></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:col-span-4 space-y-6">
                  <div className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center">
                    <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-slate-400 mb-10 text-center">Efficiency Analytics</h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie data={stats} innerRadius={75} outerRadius={95} paddingAngle={2} dataKey="value" stroke="none">
                          {stats.map((entry, index) => <Cell key={index} fill={COLORS[index]} />)}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                      <div className="bg-red-600 p-5 rounded text-center shadow-lg shadow-red-200"><p className="text-white font-black text-2xl">{stats[0].value}</p><p className="text-[10px] font-black text-white/70 uppercase">Done</p></div>
                      <div className="bg-slate-100 p-5 rounded text-center"><p className="text-black font-black text-2xl">{stats[1].value}</p><p className="text-[10px] font-black text-slate-400 uppercase">Wait</p></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="mt-20 py-12 text-center border-t border-slate-100 bg-white">
        <p className="text-[10px] font-black text-slate-300 tracking-[0.4em] uppercase">B2P GROUPS • MISSION 2026 • HEALTHY TAMIL NADU</p>
      </footer>

      {/* ABOUT MODAL */}
      {showAbout && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-12 max-w-lg w-full shadow-2xl relative border-t-8 border-red-600 text-black text-left">
             <button onClick={() => setShowAbout(false)} className="absolute top-8 right-8 text-slate-300 hover:text-black transition-colors text-2xl">✕</button>
             <div className="bg-red-600 text-white text-[10px] font-black px-4 py-1 rounded uppercase inline-block mb-6 tracking-widest italic">Official Suite</div>
             <h2 className="text-5xl font-black mb-8 italic uppercase tracking-tighter">B2P Groups</h2>
             <div className="space-y-3 mb-10">
                <div className="bg-slate-50 p-5 rounded-lg flex justify-between items-center border border-slate-100">
                  <span className="text-[10px] font-black text-slate-400 uppercase">Chief Executive</span>
                  <span className="font-black text-black uppercase italic">Abishek Markabandhu</span>
                </div>
                <div className="bg-slate-50 p-5 rounded-lg flex justify-between items-center border border-slate-100">
                  <span className="text-[10px] font-black text-slate-400 uppercase">Technical Director</span>
                  <span className="font-black text-black uppercase italic">Ravi Shankar Saravanan</span>
                </div>
             </div>
             <p className="text-slate-500 font-bold leading-relaxed border-l-4 border-black pl-6 text-sm italic">
               "Forged by freshers and freelancers, B2P Groups builds high-performance digital systems for the modern era."
             </p>
          </div>
        </div>
      )}

      <style>{`
        .custom-scroll::-webkit-scrollbar { width: 4px; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #000; border-radius: 10px; }
        .custom-scroll::-webkit-scrollbar-thumb:hover { background: #DC2626; }
      `}</style>
    </div>
  );
};

const NavBtn = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} className={`flex items-center gap-2 px-6 py-2.5 rounded font-black text-[10px] uppercase tracking-widest transition-all ${active ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-white/40 hover:text-white'}`}>
    {icon} {label}
  </button>
);

const Input = ({ label, ...props }) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">{label}</label>
    <input {...props} className="w-full bg-slate-50 border border-slate-200 p-4 rounded outline-none focus:border-red-600 transition-all text-sm font-black uppercase text-black placeholder:font-normal placeholder:lowercase" />
  </div>
);

export default TNFitnessTracker;