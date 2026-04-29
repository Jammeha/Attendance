import React, { useState, useMemo } from 'react'
import { useAttendance, groups } from '../context/AttendanceContext'
import { Search, Download, Table as TableIcon, Filter, Calendar } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { jsPDF } from 'jspdf'
import 'jspdf-autotable'
import * as XLSX from 'xlsx'

export default function Reports() {
  const { students, attendance } = useAttendance()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterGroup, setFilterGroup] = useState('all')
  const [filterDate, setFilterDate] = useState('')

  const filteredAttendance = useMemo(() => {
    return attendance.filter(record => {
      const student = students.find(s => s.id === record.studentId)
      if (!student) return false

      const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesGroup = filterGroup === 'all' || student.group === filterGroup
      const matchesDate = !filterDate || record.date === filterDate

      return matchesSearch && matchesGroup && matchesDate
    }).sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [attendance, students, searchTerm, filterGroup, filterDate])

  const exportPDF = () => {
    const doc = new jsPDF()
    doc.text('Jasseh Code Camp - Attendance Report', 14, 15)
    doc.setFontSize(10)
    const tableData = filteredAttendance.map(record => {
      const student = students.find(s => s.id === record.studentId)
      return [record.date, student?.name || 'Unknown', groups.find(g => g.id === student?.group)?.name || 'Unknown', record.status.toUpperCase(), record.reason || '-']
    })
    doc.autoTable({ startY: 30, head: [['Date', 'Student Name', 'Group', 'Status', 'Reason']], body: tableData, headStyles: { fillColor: [37, 99, 235] } })
    doc.save(`attendance-report-${format(new Date(), 'yyyy-MM-dd')}.pdf`)
  }

  const exportExcel = () => {
    const data = filteredAttendance.map(record => {
      const student = students.find(s => s.id === record.studentId)
      return { 'Date': record.date, 'Student Name': student?.name || 'Unknown', 'Group': groups.find(g => g.id === student?.group)?.name || 'Unknown', 'Status': record.status, 'Reason': record.reason || '' }
    })
    const ws = XLSX.utils.json_to_sheet(data); const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Attendance'); XLSX.writeFile(wb, `attendance-report-${format(new Date(), 'yyyy-MM-dd')}.xlsx`)
  }

  return (
    <div className="animate-fade-in py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight font-display">Intelligence Reports</h2>
          <p className="text-slate-400 mt-1">Audit and analyze student participation.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={exportPDF} className="px-5 py-2.5 bg-red-500/10 text-red-400 border border-red-500/20 border rounded-xl font-bold flex items-center gap-2 hover:bg-red-500/20 transition-all">
            <Download size={18} />
            PDF Report
          </button>
          <button onClick={exportExcel} className="px-5 py-2.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 border rounded-xl font-bold flex items-center gap-2 hover:bg-emerald-500/20 transition-all">
            <TableIcon size={18} />
            Excel Data
          </button>
        </div>
      </div>

      <div className="bg-slate-900 border border-white/5 rounded-2xl p-8 mb-8 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Search Student</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input type="text" placeholder="Name query..." className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-white/5 rounded-xl outline-none focus:border-blue-500 transition-all text-white placeholder:text-slate-600" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Program Track</label>
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <select className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-white/5 rounded-xl outline-none focus:border-blue-500 transition-all text-white appearance-none cursor-pointer" value={filterGroup} onChange={(e) => setFilterGroup(e.target.value)} >
                <option value="all">Every Program</option>
                {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Archive Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input type="date" className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-white/5 rounded-xl outline-none focus:border-blue-500 transition-all text-white" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-800/50 text-slate-500 text-[11px] font-bold uppercase tracking-[0.2em] border-b border-white/5">
                <th className="px-8 py-5">Date</th>
                <th className="px-8 py-5">Student Identity</th>
                <th className="px-8 py-5">Status</th>
                <th className="px-8 py-5">Note / Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredAttendance.length > 0 ? filteredAttendance.map((record, i) => {
                const student = students.find(s => s.id === record.studentId)
                return (
                  <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-8 py-5 font-bold text-slate-400 group-hover:text-blue-400 transition-colors whitespace-nowrap">{format(parseISO(record.date), 'MMM d, yyyy')}</td>
                    <td className="px-8 py-5">
                      <div className="font-bold text-slate-200 uppercase tracking-tight">{student?.name || 'Deactivated Account'}</div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">{groups.find(g => g.id === student?.group)?.name || 'Unknown Track'}</div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${record.status === 'present' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : record.status === 'late' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>{record.status}</span>
                    </td>
                    <td className="px-8 py-5 text-slate-500 text-sm font-medium italic max-w-sm break-words leading-relaxed">{record.reason || 'No observations recorded.'}</td>
                  </tr>
                )
              }) : (
                <tr>
                  <td colSpan="4" className="px-8 py-20 text-center text-slate-500 italic">No records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
