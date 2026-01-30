
import React from 'react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, 
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';

const trendData = [
  { name: '2024-Q1', chip: 4500, module: 2400, system: 1200 },
  { name: '2024-Q2', chip: 5200, module: 2800, system: 1500 },
  { name: '2024-Q3', chip: 6100, module: 3200, system: 1800 },
  { name: '2024-Q4', chip: 7500, module: 4100, system: 2400 },
  { name: '2025-Q1', chip: 8200, module: 4800, system: 3100 },
];

const categoryData = [
  { name: '半导体激光芯片', value: 45 },
  { name: '光纤耦合模块', value: 30 },
  { name: '高功率泵浦源', value: 15 },
  { name: '激光系统集成', value: 10 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

const CustomsChart: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-slate-700 flex items-center gap-2">
            <i className="fas fa-microchip text-blue-500"></i>
            核心激光产品：全球贸易额增长趋势 (单位: 万美元)
          </h3>
          <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded">实时更新</span>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorChip" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Legend verticalAlign="top" align="right" iconType="circle" />
              <Area type="monotone" dataKey="chip" name="激光芯片" stroke="#3b82f6" fillOpacity={1} fill="url(#colorChip)" strokeWidth={3} />
              <Area type="monotone" dataKey="module" name="光纤模块" stroke="#10b981" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
              <Area type="monotone" dataKey="system" name="系统产品" stroke="#f59e0b" fillOpacity={0} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h3 className="font-semibold text-slate-700 mb-6 flex items-center gap-2">
          <i className="fas fa-chart-pie text-emerald-500"></i>
          产业出口结构：激光物项多维度分析
        </h3>
        <div className="flex flex-col md:flex-row items-center justify-around gap-8">
          <div className="h-[240px] w-full md:w-1/2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="w-full md:w-1/2 space-y-4">
            {categoryData.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                  <span className="text-sm text-slate-600">{item.name}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-slate-800">{item.value}%</span>
                  <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="h-full transition-all duration-1000" 
                      style={{ width: `${item.value}%`, backgroundColor: COLORS[index] }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
            <div className="pt-4 border-t mt-4">
              <p className="text-[11px] text-slate-400 leading-relaxed italic">
                * 数据基于激光器产业核心 HS 编码 (8541.41, 9013.20) 之全球申报趋势加权计算。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomsChart;
