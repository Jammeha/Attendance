import { createContext, useContext, useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { format, isSameDay, parseISO } from 'date-fns';

const AttendanceContext = createContext();

export const groups = [
  { id: 'cs-fundamentals', name: 'Fundamentals of Computer Science', days: [1, 3, 5] }, // Mon, Wed, Fri
  { id: 'fdp-level-1', name: 'FDP Level 1', days: [2, 4] } // Tue, Thu
];

const initialStudents = [
  { id: '1', name: 'Aboubacarr', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '2', name: 'Bintou', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '3', name: 'Cherno Jallow', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '4', name: 'Hawa Njie', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '5', name: 'Hawa Boye', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '6', name: 'Mutarr Jallow', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '7', name: 'Malick', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '8', name: 'Mariama Manneh', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '9', name: 'Ndey Fatou', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '10', name: 'Ousman Jallow', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '11', name: 'Prince', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '12', name: 'Prisca', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '13', name: 'Rahman', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '14', name: 'Sulayman', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '15', name: 'Omar Charreh', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '16', name: 'Muhammed M Njie', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '17', name: 'Mariama Balder', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '18', name: 'Niamatullah', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '19', name: 'Kutobo', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '20', name: 'Ismaila Jallow', group: 'cs-fundamentals', joinedDate: '2026-01-01T00:00:00.000Z' },
  // FDP Level 1
  { id: '21', name: 'Alieu Jammeh', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '22', name: 'Ebrima Jallow', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '23', name: 'Ebrima Jasseh', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '24', name: 'Fatou Job', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '25', name: 'Fatou Senghore', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '26', name: 'Isatou Bah', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '27', name: 'Isatou Joof', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '28', name: 'Ishmael Jallow', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '29', name: 'Joe', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '30', name: 'Khaddijah Ameerah', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '31', name: 'Lamin', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '32', name: 'Mama', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '33', name: 'Mammadou Salieu Jallow', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '34', name: 'Marvelous', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '35', name: 'Maya Sowe', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '36', name: 'Modou Lamin Cessay', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '37', name: 'Momodou', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '38', name: 'MUHAMMED BITTAYE', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '39', name: 'Muhammed K Cessay', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '40', name: 'Naffie Cham', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '41', name: 'Omar', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '42', name: 'Pa Antu', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '43', name: 'Sarjo Kassama', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '44', name: 'Suwaibou', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '45', name: 'Willam', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '46', name: 'dodou', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
  { id: '47', name: 'saikou', group: 'fdp-level-1', joinedDate: '2026-01-01T00:00:00.000Z' },
];

export function AttendanceProvider({ children }) {
  const [students, setStudents] = useLocalStorage('jasseh-students', initialStudents);
  const [attendance, setAttendance] = useLocalStorage('jasseh-attendance-records', []);
  const [currentDay, setCurrentDay] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      if (!isSameDay(now, currentDay)) {
        setCurrentDay(now);
      }
    }, 60000); // Check every minute
    return () => clearInterval(timer);
  }, [currentDay]);

  useEffect(() => {
    // Merge missing initial students into the list
    if (students) {
      const missingStudents = initialStudents.filter(
        (initialS) => !students.some((s) => s.id === initialS.id)
      );
      if (missingStudents.length > 0) {
        setStudents([...students, ...missingStudents]);
      }
    }
  }, [students, setStudents]);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: crypto.randomUUID(), joinedDate: new Date().toISOString() }]);
  };

  const updateStudent = (id, updatedStudent) => {
    setStudents(students.map(s => s.id === id ? { ...s, ...updatedStudent } : s));
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
    setAttendance(attendance.filter(a => a.studentId !== id));
  };

  const markAttendance = (studentId, status, reason = '') => {
    const todayStr = format(currentDay, 'yyyy-MM-dd');
    const existingIndex = attendance.findIndex(a => a.studentId === studentId && a.date === todayStr);

    if (status === null) {
      if (existingIndex > -1) {
        setAttendance(attendance.filter((_, i) => i !== existingIndex));
      }
      return;
    }

    const newEntry = { studentId, status, reason, date: todayStr, timestamp: new Date().toISOString() };

    if (existingIndex > -1) {
      const newAttendance = [...attendance];
      newAttendance[existingIndex] = newEntry;
      setAttendance(newAttendance);
    } else {
      setAttendance([...attendance, newEntry]);
    }
  };

  return (
    <AttendanceContext.Provider value={{ 
      students, 
      attendance, 
      addStudent, 
      updateStudent, 
      deleteStudent, 
      markAttendance,
      currentDay,
      setCurrentDay
    }}>
      {children}
    </AttendanceContext.Provider>
  );
}

export const useAttendance = () => useContext(AttendanceContext);
