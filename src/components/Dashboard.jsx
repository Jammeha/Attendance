import React from 'react'
import { useAttendance, groups } from '../context/AttendanceContext'
import { TrendingUp, Users, CheckCircle, Clock, Calendar } from 'lucide-react'
import { format } from 'date-fns'

export default function Dashboard({ setActiveTab }) {
  const { students, attendance } = useAttendance()
  const todayStr = format(new Date(), 'yyyy-MM-dd')
  
  const stats = [
    { label: 'Total Students', value: students.length, icon: <Users className="text-blue-400" />, color: 'bg-blue-500/10' },
    { label: 'Present Today', value: attendance.filter(a => a.date === todayStr && a.status === 'present').length, icon: <CheckCircle className="text-emerald-400" />, color: 'bg-emerald-500/10' },
    { label: 'Late/Absent', value: attendance.filter(a => a.date === todayStr && (a.status === 'late' || a.status === 'absent')).length, icon: <Clock className="text-amber-400" />, color: 'bg-amber-500/10' },
    { label: 'Attendance Rate', value: `${students.length ? Math.round((attendance.filter(a => a.date === todayStr && a.status === 'present').length / students.length) * 100) : 0}%`, icon: <TrendingUp className="text-indigo-400" />, color: 'bg-indigo-500/10' },
  ]

  return (
    <div className="animate-fade-in space-y-8 py-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Dashboard</h2>
          <p className="text-slate-400 mt-1 flex items-center gap-2">
            <Calendar size={14} className="text-blue-400" />
            {format(new Date(), 'EEEE, MMMM do, yyyy')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-slate-900 border border-white/5 rounded-2xl p-6 flex items-center gap-4 shadow-xl transition-all hover:border-blue-500/30">
            <div className={`p-3 rounded-2xl ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-bold text-white mt-0.5">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900 border border-white/5 rounded-2xl p-8 shadow-xl">
          <h3 className="font-bold text-xl text-white mb-6">Upcoming Classes</h3>
          <div className="space-y-4">
            {groups.map((group) => (
              <div key={group.id} className="flex items-center justify-between p-5 bg-slate-800/40 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold shadow-sm transition-all ${
                    group.days.includes(new Date().getDay()) 
                    ? 'bg-blue-600 text-white ring-4 ring-blue-500/20' 
                    : 'bg-slate-800 text-slate-500'
                  }`}>
                    {group.id === 'cs-fundamentals' ? 'CS' : 'FDP'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-200">{group.name}</h4>
                      {group.days.includes(new Date().getDay()) && (
                        <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[9px] font-black uppercase tracking-widest rounded-md border border-blue-500/20">
                          Active Today
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      {group.days.map(d => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]).join(', ')}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveTab('attendance')}
                  className="px-5 py-2.5 bg-slate-800 text-slate-300 rounded-xl font-semibold border border-white/5 hover:bg-slate-700 transition-all active:scale-95"
                >
                  Mark Attendance
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 border-none relative overflow-hidden group shadow-2xl">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
            <TrendingUp size={120} />
          </div>
          <div className="relative z-10">
            <h3 className="font-bold text-xl text-white mb-3">Admin Focus</h3>
            <p className="text-blue-100 text-sm leading-relaxed mb-8 opacity-80 font-medium">
              Maintain consistent attendance records to ensure student success. Export your reports weekly.
            </p>
            <button 
              onClick={() => setActiveTab('reports')}
              className="w-full py-3.5 bg-white text-blue-700 rounded-xl font-bold hover:bg-slate-50 transition-colors shadow-xl"
            >
              Generate Weekly Report
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
