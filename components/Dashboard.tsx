import React from 'react';
import { LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Card } from './ui/Card';
import { ArrowUpRight, ArrowDownRight, Users, CheckCircle, AlertTriangle } from 'lucide-react';

const COLORS = ['#d946ef', '#8b5cf6', '#3b82f6', '#06b6d4']; // Fuchsia, Violet, Blue, Cyan

const dataQualityData = [
  { name: 'Mon', quality: 85 },
  { name: 'Tue', quality: 88 },
  { name: 'Wed', quality: 92 },
  { name: 'Thu', quality: 90 },
  { name: 'Fri', quality: 95 },
  { name: 'Sat', quality: 89 },
  { name: 'Sun', quality: 97 },
];

const errorTypeData = [
  { name: 'Missing', value: 400 },
  { name: 'Format', value: 300 },
  { name: 'Dupes', value: 300 },
  { name: 'Outliers', value: 200 },
];

const StatCard: React.FC<{ title: string; value: string; trend: string; isPositive: boolean; icon: React.ReactNode }> = ({ title, value, trend, isPositive, icon }) => (
  <div className="bg-[#18181B] p-6 rounded-2xl border border-white/5 shadow-lg flex items-start justify-between relative overflow-hidden group hover:border-white/10 transition-all">
    <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/5 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity opacity-50 group-hover:opacity-100"></div>
    <div className="relative z-10">
      <p className="text-sm font-medium text-zinc-400">{title}</p>
      <h3 className="text-3xl font-bold text-white mt-2 tracking-tight">{value}</h3>
      <div className={`flex items-center mt-3 text-xs font-medium ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
        {isPositive ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
        {trend} vs last week
      </div>
    </div>
    <div className={`p-3 rounded-xl border border-white/5 ${isPositive ? 'bg-emerald-500/10' : 'bg-rose-500/10'}`}>
      {React.cloneElement(icon as React.ReactElement, { className: `w-6 h-6 ${isPositive ? 'text-emerald-400' : 'text-rose-400'}` })}
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Dashboard</h2>
          <p className="text-zinc-400">Real-time overview of your data health.</p>
        </div>
        <button className="bg-white text-black hover:bg-zinc-200 px-4 py-2 rounded-xl text-sm font-semibold transition-colors shadow-sm">
          Generate Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Total Records" 
          value="124,592" 
          trend="+12.5%" 
          isPositive={true} 
          icon={<Users />}
        />
        <StatCard 
          title="Quality Score" 
          value="94.2%" 
          trend="+2.1%" 
          isPositive={true} 
          icon={<CheckCircle />}
        />
        <StatCard 
          title="Pending Issues" 
          value="23" 
          trend="-5.4%" 
          isPositive={false} 
          icon={<AlertTriangle />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Data Quality Trend">
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dataQualityData}>
                <defs>
                  <linearGradient id="colorQuality" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d946ef" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#d946ef" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
                  itemStyle={{ color: '#fff' }}
                  labelStyle={{ color: '#a1a1aa' }}
                />
                <Line type="monotone" dataKey="quality" stroke="#d946ef" strokeWidth={3} dot={{ r: 4, fill: '#18181b', strokeWidth: 2, stroke: '#d946ef' }} activeDot={{ r: 6, fill: '#d946ef' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Error Distribution">
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={errorTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {errorTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-3 ml-4">
              {errorTypeData.map((entry, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                  <span className="text-xs text-zinc-400 font-medium">{entry.name}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Card title="Recent Activity" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-zinc-500 font-medium border-b border-white/5">
              <tr>
                <th className="px-6 py-4">File Name</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Rows</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { name: 'customer_data_q3.csv', date: 'Oct 24, 2023', status: 'Completed', rows: '12,500' },
                { name: 'sales_dump_oct.json', date: 'Oct 23, 2023', status: 'Processing', rows: '4,200' },
                { name: 'inventory_snapshot.csv', date: 'Oct 22, 2023', status: 'Completed', rows: '8,900' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4 font-medium text-zinc-200 group-hover:text-white">{row.name}</td>
                  <td className="px-6 py-4 text-zinc-500">{row.date}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                      row.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-zinc-500">{row.rows}</td>
                  <td className="px-6 py-4 text-fuchsia-400 hover:text-fuchsia-300 cursor-pointer font-medium">View</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};