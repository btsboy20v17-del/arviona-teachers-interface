import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  BookOpen, 
  Clock, 
  TrendingUp, 
  Search, 
  Bell, 
  MoreHorizontal, 
  Plus, 
  CheckCircle2, 
  LayoutDashboard,
  GraduationCap,
  ClipboardList,
  BarChart3,
  UserCircle,
  LogOut,
  Sparkles
} from 'lucide-react';

interface DashboardProps {
  userName: string;
  onLogout: () => void;
}

export default function Dashboard({ userName, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('Dashboard');

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Course Modules', icon: BookOpen },
    { name: 'Assignments', icon: ClipboardList },
    { name: 'Students', icon: Users },
    { name: 'Analytics', icon: BarChart3 },
    { name: 'Profile', icon: UserCircle },
  ];

  const stats = [
    { label: 'Total Students', value: '142', change: '+4 this week', icon: Users, color: 'bg-blue-50 text-blue-600' },
    { label: 'Classes Today', value: '4', change: 'Next at 10:30 AM', icon: BookOpen, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Pending Reviews', value: '2', change: 'Requires attention', icon: Clock, color: 'bg-amber-50 text-amber-600' },
    { label: 'Avg Performance', value: '86%', change: '+2.4% from last month', icon: TrendingUp, color: 'bg-purple-50 text-purple-600' },
  ];

  const submissions = [
    { student: 'Sarah Connor', time: '10 mins ago', assignment: 'Algebra Ch.4', status: 'NEEDS GRADING', statusColor: 'bg-amber-100 text-amber-700' },
    { student: 'John Smith', time: '1 hour ago', assignment: 'Physics Lab Report', status: 'NEEDS GRADING', statusColor: 'bg-amber-100 text-amber-700' },
    { student: 'Emily Chen', time: '2 hours ago', assignment: 'History Essay', status: 'GRADED', statusColor: 'bg-emerald-100 text-emerald-700' },
  ];

  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <aside className="w-72 bg-[#1E1B4B] text-white flex flex-col p-6 h-full shadow-2xl relative z-20">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <GraduationCap size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight">Arviona Labs</span>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`sidebar-item w-full ${activeTab === item.name ? 'sidebar-item-active' : ''}`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.name}</span>
            </button>
          ))}
        </nav>

        <button 
           onClick={onLogout}
           className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all cursor-pointer font-medium"
        >
          <LogOut size={20} />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-10">
        {/* Header */}
        <header className="flex justify-between items-start mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-1">Good Morning, {userName}!</h2>
            <p className="text-slate-500">Here's what's happening in your classes today.</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-3 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-indigo-600 hover:border-indigo-100 shadow-sm transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 border-2 border-white rounded-full" />
            </button>
            <div className="flex items-center gap-3 pl-2">
              <div className="w-11 h-11 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/20 uppercase">
                {userName.charAt(0)}
              </div>
              <MoreHorizontal className="text-slate-400" />
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group"
            >
              <div className={`w-12 h-12 ${stat.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <div className="space-y-1">
                <span className="text-4xl font-bold text-slate-900">{stat.value}</span>
                <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
                <div className="pt-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-tight">{stat.change}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Submissions */}
          <section className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-900">Recent Submissions</h3>
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Filter submissions..."
                  className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
            </div>
            <div className="p-0">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50">
                    <th className="px-8 py-4">Student</th>
                    <th className="px-8 py-4">Assignment</th>
                    <th className="px-8 py-4">Status</th>
                    <th className="px-8 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {submissions.map((sub, i) => (
                    <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <div className="font-bold text-slate-900">{sub.student}</div>
                        <div className="text-xs text-slate-400 font-medium">{sub.time}</div>
                      </td>
                      <td className="px-8 py-6 text-sm text-slate-600 font-medium">{sub.assignment}</td>
                      <td className="px-8 py-6">
                        <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider ${sub.statusColor}`}>
                          {sub.status}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        {sub.status === 'GRADED' ? (
                          <div className="flex items-center justify-end gap-1 text-slate-400 text-sm font-bold">
                            <CheckCircle2 size={16} />
                            Done
                          </div>
                        ) : (
                          <button className="text-indigo-600 text-sm font-bold hover:underline">Mark Graded</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Quick Actions & AI Insights */}
          <div className="space-y-6">
             <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-6 font-sans">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-2xl flex items-center gap-3 font-bold transition-all shadow-lg shadow-indigo-200">
                    <Plus size={20} />
                    Create Test/Assignment
                  </button>
                  <button className="w-full bg-white border border-slate-100 hover:border-emerald-100 hover:bg-emerald-50 text-emerald-600 p-4 rounded-2xl flex items-center gap-3 font-bold transition-all text-sm group">
                    <div className="w-6 h-6 rounded-full border-2 border-emerald-500 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all">
                      <CheckCircle2 size={14} />
                    </div>
                    Grade Papers (2)
                  </button>
                  <button className="w-full bg-white border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50 text-indigo-600 p-4 rounded-2xl flex items-center gap-3 font-bold transition-all text-sm">
                    <BookOpen size={20} />
                    View Course Modules
                  </button>
                </div>
             </section>

             <section className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-8 rounded-3xl border border-indigo-200 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-200/50 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                      <Sparkles size={16} />
                    </div>
                    <h3 className="font-bold text-indigo-900">AI Teaching Insights</h3>
                  </div>
                  <p className="text-indigo-800/70 text-sm leading-relaxed mb-6">
                    Based on recent performance, **Clara's group** might benefit from a refresher on Algebra Ch.3 before the midterm.
                  </p>
                  <button className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
                    Generate Lesson Plan →
                  </button>
                </div>
             </section>
          </div>
        </div>
      </main>
    </div>
  );
}
