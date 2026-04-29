import React, { useState } from 'react'
import { useAttendance, groups } from '../context/AttendanceContext'
import { Plus, Search, Edit2, Trash2, UserPlus, Filter } from 'lucide-react'

export default function StudentList() {
  const { students, addStudent, updateStudent, deleteStudent } = useAttendance()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [editingStudent, setEditingStudent] = useState(null)
  
  const [formData, setFormData] = useState({ name: '', group: groups[0].id })

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingStudent) {
      updateStudent(editingStudent.id, formData)
    } else {
      addStudent(formData)
    }
    closeModal()
  }

  const openModal = (student = null) => {
    if (student) {
      setEditingStudent(student)
      setFormData({ name: student.name, group: student.group })
    } else {
      setEditingStudent(null)
      setFormData({ name: '', group: groups[0].id })
    }
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setFormData({ name: '', group: groups[0].id })
    setEditingStudent(null)
  }

  return (
    <div className="animate-fade-in py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Manage Students</h2>
          <p className="text-slate-400 mt-1">Directory of all Jasseh Code Camp students.</p>
        </div>
        <button onClick={() => openModal()} className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-semibold shadow-lg shadow-blue-600/20 hover:bg-blue-500 transition-all active:scale-95 flex items-center gap-2">
          <UserPlus size={18} />
          Add Student
        </button>
      </div>

      <div className="bg-slate-900 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-6 border-b border-white/5 bg-slate-900/50 flex flex-col md:flex-row items-center gap-4">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search by name..." 
              className="w-full pl-11 pr-4 py-3 bg-slate-800/50 border border-white/5 rounded-xl outline-none focus:border-blue-500/50 transition-all text-slate-200"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 text-slate-500 ml-auto">
            <Filter size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">Total: {filteredStudents.length}</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-800/50 text-slate-500 text-[11px] font-bold uppercase tracking-[0.2em] border-b border-white/5">
                <th className="px-8 py-5">Name</th>
                <th className="px-8 py-5">Program</th>
                <th className="px-8 py-5">Enrolled On</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredStudents.length > 0 ? filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-8 py-5">
                    <div className="font-bold text-slate-200 group-hover:text-blue-400 transition-colors uppercase tracking-tight">{student.name}</div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-blue-500/20">
                      {groups.find(g => g.id === student.group)?.name}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-slate-500 text-sm font-medium">
                    {new Date(student.joinedDate).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openModal(student)} className="p-2 hover:bg-blue-500/10 text-blue-400 rounded-lg transition-all">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => deleteStudent(student.id)} className="p-2 hover:bg-red-500/10 text-red-500 rounded-lg transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="4" className="px-8 py-20 text-center text-slate-500 italic">No students found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-white/10 rounded-2xl w-full max-w-md p-8 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-8">{editingStudent ? 'Edit Student Profile' : 'New Student Enrollment'}</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Full Name</label>
                <input 
                  type="text" 
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-white/5 rounded-xl outline-none focus:border-blue-500 transition-all text-white placeholder:text-slate-600"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Program Track</label>
                <select 
                  className="w-full px-4 py-3 bg-slate-800 border border-white/5 rounded-xl outline-none focus:border-blue-500 transition-all text-white appearance-none cursor-pointer"
                  value={formData.group}
                  onChange={(e) => setFormData({...formData, group: e.target.value})}
                >
                  {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-6">
                <button type="button" onClick={closeModal} className="px-5 py-2.5 bg-slate-800 text-slate-300 rounded-xl font-semibold border border-white/5 hover:bg-slate-700 transition-all flex-1">Discard</button>
                <button type="submit" className="px-5 py-2.5 bg-blue-600 text-white rounded-xl font-semibold shadow-lg shadow-blue-600/10 hover:bg-blue-500 transition-all flex-1">
                  {editingStudent ? 'Update' : 'Enroll'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
