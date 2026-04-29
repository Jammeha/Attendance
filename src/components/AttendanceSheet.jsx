import React, { useState, useMemo } from 'react'
import { useAttendance, groups } from '../context/AttendanceContext'
import { Check, X, Clock, AlertCircle, Info, Calendar } from 'lucide-react'
import { format } from 'date-fns'

export default function AttendanceSheet() {
  const { students, attendance, markAttendance, currentDay } = useAttendance()
  const [reasonModal, setReasonModal] = useState(null)
  const [selectedGroup, setSelectedGroup] = useState('auto')
  
  const dayOfWeek = currentDay.getDay()
  const todayStr = format(currentDay, 'yyyy-MM-dd')

  const activeGroupToday = groups.find(g => g.days.includes(dayOfWeek))?.id

  const scheduledStudents = useMemo(() => {
    const groupId = selectedGroup === 'auto' ? activeGroupToday : selectedGroup
    if (!groupId) return []
    
    return students.filter(student => student.group === groupId)
  }, [students, selectedGroup, activeGroupToday])

  const getStatus = (studentId) => {
    return attendance.find(a => a.studentId === studentId && a.date === todayStr)?.status
  }

  const handleMark = (studentId, status) => {
    const currentStatus = getStatus(studentId)
    
    // Toggle: if clicking the same status, clear it
    if (currentStatus === status) {
      markAttendance(studentId, null)
      return
    }

    if (status === 'absent' || status === 'late') {
      setReasonModal({ studentId, status, reason: '' })
    } else {
      markAttendance(studentId, status)
    }
  }

  const submitReason = (e) => {
    e.preventDefault()
    markAttendance(reasonModal.studentId, reasonModal.status, reasonModal.reason)
    setReasonModal(null)
  }

  return (
    <div className="animate-fade-in py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Session Attendance</h2>
          <p className="text-slate-400 mt-1">Mark students for their scheduled session.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full md:w-auto">
          <div className="relative min-w-[200px]">
            <select 
              className="w-full pl-4 pr-10 py-3.5 bg-slate-900 border border-white/10 rounded-2xl outline-none focus:border-blue-500 transition-all text-slate-200 appearance-none cursor-pointer font-bold text-sm shadow-xl"
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
            >
              <option value="auto">Automatic (Today)</option>
              {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
              <Calendar size={16} />
            </div>
          </div>

          <div className="bg-slate-900 px-6 py-3 rounded-2xl border border-white/5 shadow-2xl flex items-center gap-4 h-[54px]">
            <div className={`w-2.5 h-2.5 rounded-full ${activeGroupToday ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`}></div>
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block leading-none mb-1">Today</span>
              <span className="font-bold text-slate-100 leading-none">{format(currentDay, 'EEEE, MMM do')}</span>
            </div>
          </div>
        </div>
      </div>

      {scheduledStudents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {scheduledStudents.map((student) => {
            const status = getStatus(student.id)
            return (
              <div key={student.id} className="bg-slate-900 border border-white/5 rounded-2xl p-8 relative overflow-hidden shadow-xl transition-all hover:border-blue-500/20 group">
                {status && (
                  <div className={`absolute top-0 right-0 px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-bl-xl shadow-lg
                    ${status === 'present' ? 'bg-emerald-600 text-white' : 
                      status === 'late' ? 'bg-amber-500 text-white' : 'bg-red-600 text-white'}`}>
                    {status}
                  </div>
                )}
                
                <div className="mb-8">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] block mb-2 opacity-60">
                    {groups.find(g => g.id === student.group)?.name}
                  </span>
                  <h3 className="font-bold text-2xl text-slate-100 group-hover:text-white transition-colors">{student.name}</h3>
                  {status && status !== 'present' && (
                    <div className="mt-3 flex items-start gap-2 p-3 bg-white/5 rounded-xl border border-white/5 animate-in fade-in slide-in-from-top-1">
                      <AlertCircle size={14} className={`mt-0.5 shrink-0 ${status === 'absent' ? 'text-red-400' : 'text-amber-400'}`} />
                      <p className="text-xs text-slate-400 leading-relaxed italic line-clamp-2">
                        {attendance.find(a => a.studentId === student.id && a.date === todayStr)?.reason || 'Reason not specified.'}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => handleMark(student.id, 'present')}
                      className={`px-4 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 ${status === 'present' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-white/5 hover:text-slate-200'}`}
                    >
                      <Check size={18} />
                      Present
                    </button>
                    <button 
                      onClick={() => handleMark(student.id, 'late')}
                      className={`px-4 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 ${status === 'late' ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20' : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-white/5 hover:text-slate-200'}`}
                    >
                      <Clock size={16} />
                      Late
                    </button>
                  </div>
                  <button 
                    onClick={() => handleMark(student.id, 'absent')}
                    className={`w-full px-4 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 ${status === 'absent' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-white/5 hover:text-slate-200'}`}
                  >
                    <X size={18} />
                    Absent
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="bg-slate-900 border border-white/5 rounded-3xl text-center py-24 flex flex-col items-center max-w-2xl mx-auto shadow-2xl">
          <div className="w-24 h-24 bg-slate-800 rounded-[2rem] flex items-center justify-center mb-8 border border-white/5 shadow-inner">
            <Info className="text-blue-500" size={42} />
          </div>
          <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">Operational Break</h3>
          <p className="text-slate-400 font-medium leading-relaxed px-12 text-lg">
            No classes are automatically scheduled for **{format(currentDay, 'EEEE')}**. 
          </p>
          <div className="mt-10 flex flex-col items-center gap-4">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Or select a group manually:</p>
            <div className="flex gap-3">
              {groups.map(g => (
                <button 
                  key={g.id}
                  onClick={() => setSelectedGroup(g.id)}
                  className="px-5 py-2.5 bg-slate-800 text-blue-400 rounded-xl font-bold border border-white/5 hover:bg-blue-600 hover:text-white transition-all active:scale-95"
                >
                  {g.id === 'cs-fundamentals' ? 'CS' : 'FDP'}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {reasonModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-md p-8 shadow-2xl">
            <div className="flex items-center gap-4 mb-8">
              <div className={`p-3 rounded-2xl ${reasonModal.status === 'absent' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'}`}>
                <AlertCircle size={28} />
              </div>
              <h3 className="text-xl font-bold text-white">Provide Reason</h3>
            </div>
            <form onSubmit={submitReason} className="space-y-6">
              <textarea 
                className="w-full px-4 py-3 bg-slate-800 border border-white/5 rounded-xl outline-none focus:border-blue-500 transition-all text-white placeholder:text-slate-600 min-h-[140px] resize-none"
                placeholder="Reason for tracking..."
                required
                value={reasonModal.reason}
                onChange={(e) => setReasonModal({...reasonModal, reason: e.target.value})}
              ></textarea>
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setReasonModal(null)} className="px-5 py-2.5 bg-slate-800 text-slate-300 rounded-xl font-semibold border border-white/5 hover:bg-slate-700 transition-all flex-1">Back</button>
                <button type="submit" className={`px-5 py-2.5 rounded-xl font-semibold flex-1 ${reasonModal.status === 'absent' ? 'bg-red-600' : 'bg-amber-500'} text-white shadow-lg`}>
                  Mark {reasonModal.status}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
