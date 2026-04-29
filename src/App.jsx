import { useState } from 'react'
import { AttendanceProvider } from './context/AttendanceContext'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import AttendanceSheet from './components/AttendanceSheet'
import StudentList from './components/StudentList'
import Reports from './components/Reports'
import { LayoutDashboard, Users, ClipboardCheck, FileText } from 'lucide-react'

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'attendance', label: 'Attendance', icon: <ClipboardCheck size={18} /> },
    { id: 'students', label: 'Students', icon: <Users size={18} /> },
    { id: 'reports', label: 'Reports', icon: <FileText size={18} /> },
  ]

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-200 flex flex-col font-sans selection:bg-blue-500/30">
      <Header tabs={tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 max-w-7xl mx-auto px-4 w-full pb-20">
        {activeTab === 'dashboard' && <Dashboard setActiveTab={setActiveTab} />}
        {activeTab === 'attendance' && <AttendanceSheet />}
        {activeTab === 'students' && <StudentList />}
        {activeTab === 'reports' && <Reports />}
      </main>
      
      <footer className="py-12 border-t border-white/5 bg-[#05070a]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">J</div>
            <span className="text-slate-400 font-bold text-sm tracking-tight text-center md:text-left">Jasseh Code Camp</span>
          </div>
          <p className="text-slate-600 text-xs font-medium">
            &copy; {new Date().getFullYear()} Student Affairs Management System. All rights reserved.
          </p>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/5"></div>
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/5"></div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function App() {
  return (
    <AttendanceProvider>
      <AppContent />
    </AttendanceProvider>
  )
}

export default App
