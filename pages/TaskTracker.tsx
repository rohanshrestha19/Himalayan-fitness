
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { FitnessTask, PersonalRecord, SubTask, MacroProgress } from '../types';

const INITIAL_TASKS: FitnessTask[] = [
  { 
    id: '1', 
    title: 'Leg Day Protocol', 
    category: 'Workout', 
    priority: 'High', 
    dueDate: new Date().toISOString().split('T')[0], 
    completed: true, 
    trainerName: 'Ram Thapa', 
    scheduledTime: '06:00',
  },
  { 
    id: '2', 
    title: 'Post-Workout Fuel', 
    category: 'Nutrition', 
    priority: 'Medium', 
    dueDate: new Date().toISOString().split('T')[0], 
    completed: false, 
    macros: { p: 40, c: 60, f: 10 }
  },
  { 
    id: '3', 
    title: 'Morning Yoga Stretch', 
    category: 'Recovery', 
    priority: 'Low', 
    dueDate: new Date().toISOString().split('T')[0], 
    completed: false, 
    scheduledTime: '07:00'
  },
  // Adding some dummy history for the report visualization
  { id: 'h1', title: 'Chest Day', category: 'Workout', priority: 'High', dueDate: new Date(Date.now() - 86400000).toISOString().split('T')[0], completed: true },
  { id: 'h2', title: 'Morning Cardio', category: 'Workout', priority: 'Medium', dueDate: new Date(Date.now() - 86400000).toISOString().split('T')[0], completed: true },
  { id: 'h3', title: 'Rest Day', category: 'Recovery', priority: 'Low', dueDate: new Date(Date.now() - 172800000).toISOString().split('T')[0], completed: false },
  { id: 'h4', title: 'Back Protocol', category: 'Workout', priority: 'High', dueDate: new Date(Date.now() - 259200000).toISOString().split('T')[0], completed: true },
];

const TaskTracker: React.FC = () => {
  const [tasks, setTasks] = useState<FitnessTask[]>(INITIAL_TASKS);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [statusFilter, setStatusFilter] = useState<'All' | 'Completed' | 'Pending'>('All');
  const [activeView, setActiveView] = useState<'daily' | 'reports'>('daily');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  
  // Task Form State
  const [taskForm, setTaskForm] = useState({
    title: '',
    category: 'Workout' as 'Workout' | 'Nutrition' | 'Recovery',
    priority: 'Medium' as 'High' | 'Medium' | 'Low',
    time: '08:00',
    date: selectedDate
  });
  
  useEffect(() => {
    if (!editingTaskId) {
      setTaskForm(prev => ({ ...prev, date: selectedDate }));
    }
  }, [selectedDate, editingTaskId]);

  // Session Timer
  const [timerActive, setTimerActive] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef<number | null>(null);

  // Rest Timer
  const [restSeconds, setRestSeconds] = useState(0);
  const restTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (timerActive) {
      timerRef.current = window.setInterval(() => setSeconds(s => s + 1), 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [timerActive]);

  useEffect(() => {
    if (restSeconds > 0) {
      restTimerRef.current = window.setInterval(() => setRestSeconds(s => s - 1), 1000);
    } else {
      if (restTimerRef.current) clearInterval(restTimerRef.current);
    }
    return () => { if (restTimerRef.current) clearInterval(restTimerRef.current); };
  }, [restSeconds]);

  const resetSession = () => {
    setTimerActive(false);
    setSeconds(0);
    setRestSeconds(0);
    if (window.confirm("Do you want to reset all protocol progress for today?")) {
      setTasks(prev => prev.map(t => t.dueDate === selectedDate ? { ...t, completed: false } : t));
    }
  };

  const stopSession = () => {
    if (timerActive || seconds > 0) {
      setTimerActive(false);
      setShowSummary(true);
    }
  };

  const formatTime = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSaveTask = () => {
    if (!taskForm.title.trim()) return;
    
    if (editingTaskId) {
      setTasks(prev => prev.map(t => t.id === editingTaskId ? {
        ...t,
        title: taskForm.title,
        category: taskForm.category,
        priority: taskForm.priority,
        dueDate: taskForm.date,
        scheduledTime: taskForm.time
      } : t));
    } else {
      const task: FitnessTask = {
        id: Math.random().toString(36).substr(2, 9),
        title: taskForm.title,
        category: taskForm.category,
        priority: taskForm.priority,
        dueDate: taskForm.date,
        completed: false,
        scheduledTime: taskForm.time,
        macros: taskForm.category === 'Nutrition' ? { p: 0, c: 0, f: 0 } : undefined
      };
      setTasks([...tasks, task]);
    }
    closeModal();
  };

  const openEditModal = (task: FitnessTask) => {
    setEditingTaskId(task.id);
    setTaskForm({
      title: task.title,
      category: task.category,
      priority: task.priority,
      time: task.scheduledTime || '08:00',
      date: task.dueDate
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTaskId(null);
    setTaskForm({ title: '', category: 'Workout', priority: 'Medium', time: '08:00', date: selectedDate });
  };

  const deleteTask = (id: string) => {
    if (window.confirm("Abort this protocol permanently?")) {
      setTasks(prev => prev.filter(t => t.id !== id));
    }
  };

  const getWeekDays = () => {
    const days = [];
    const today = new Date();
    for (let i = -3; i <= 3; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const ds = d.toISOString().split('T')[0];
      days.push({
        full: ds,
        dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
        dateNum: d.getDate(),
        hasTasks: tasks.some(t => t.dueDate === ds)
      });
    }
    return days;
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesStatus = statusFilter === 'All' || (statusFilter === 'Completed' ? task.completed : !task.completed);
      return matchesStatus && task.dueDate === selectedDate;
    });
  }, [tasks, statusFilter, selectedDate]);

  // Analytics Calculations
  const dayStats = useMemo(() => {
    const dayTasks = tasks.filter(t => t.dueDate === selectedDate);
    const total = dayTasks.length;
    const completed = dayTasks.filter(t => t.completed).length;
    const remaining = total - completed;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, remaining, percentage };
  }, [tasks, selectedDate]);

  const weeklyReports = useMemo(() => {
    const reports = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const ds = d.toISOString().split('T')[0];
      const dayTasks = tasks.filter(t => t.dueDate === ds);
      const total = dayTasks.length;
      const completed = dayTasks.filter(t => t.completed).length;
      reports.push({
        date: ds,
        label: d.toLocaleDateString('en-US', { weekday: 'short' }),
        completion: total > 0 ? Math.round((completed / total) * 100) : 0,
        count: total
      });
    }
    return reports;
  }, [tasks]);

  const monthlyStats = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const monthTasks = tasks.filter(t => {
      const d = new Date(t.dueDate);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });
    
    const total = monthTasks.length;
    const completed = monthTasks.filter(t => t.completed).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    let rank = "Novice";
    let icon = "fa-seedling";
    if (percentage > 90) { rank = "Elite Spartan"; icon = "fa-shield-halved"; }
    else if (percentage > 75) { rank = "Hub Soldier"; icon = "fa-medal"; }
    else if (percentage > 50) { rank = "Active Scout"; icon = "fa-person-running"; }

    return { total, completed, percentage, rank, icon };
  }, [tasks]);

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const cloneTask = (task: FitnessTask) => {
    const nextDay = new Date(selectedDate);
    nextDay.setDate(nextDay.getDate() + 1);
    const cloned: FitnessTask = {
      ...task,
      id: Math.random().toString(36).substr(2, 9),
      dueDate: nextDay.toISOString().split('T')[0],
      completed: false
    };
    setTasks([...tasks, cloned]);
  };

  const handleDownloadPDF = () => {
    window.print();
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'Medium': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
      case 'Low': return 'text-green-500 bg-green-500/10 border-green-500/20';
      default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20';
    }
  };

  return (
    <div className="animate-in fade-in duration-700 min-h-screen bg-slate-950 pb-32">
      
      {/* Print Only Header */}
      <div className="print-only mb-10 pb-6 border-b-2 border-slate-950">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="font-oswald text-4xl font-bold uppercase text-primary">Himalayan Fitness Hub</h1>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Tactical Progress Report</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black uppercase text-slate-400">Report Generated</p>
            <p className="text-sm font-bold text-primary">{new Date().toLocaleDateString('en-NP', { dateStyle: 'long' })}</p>
          </div>
        </div>
      </div>

      {/* View Toggle */}
      <div className="max-w-7xl mx-auto px-4 pt-10 sm:px-6 lg:px-8 no-print">
        <div className="bg-slate-900/50 p-1 rounded-2xl border border-white/5 inline-flex gap-1">
          <button 
            onClick={() => setActiveView('daily')}
            className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
              activeView === 'daily' ? 'bg-accent text-primary shadow-lg shadow-accent/10' : 'text-gray-300 hover:text-white'
            }`}
          >
            Daily Protocol
          </button>
          <button 
            onClick={() => setActiveView('reports')}
            className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
              activeView === 'reports' ? 'bg-brandBlue text-white shadow-lg shadow-brandBlue/10' : 'text-gray-500 hover:text-white'
            }`}
          >
            Performance Reports
          </button>
        </div>
      </div>

      {activeView === 'daily' ? (
        <>
          {/* Session Intelligence HUD */}
          <section className="bg-slate-900 border-b border-white/5 py-4 sticky top-20 z-40 backdrop-blur-xl mt-6 no-print">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                  <div className="bg-slate-950 px-5 py-2.5 rounded-2xl border border-white/5 flex items-center gap-4 shadow-inner">
                    <div className={`w-2.5 h-2.5 rounded-full ${timerActive ? 'bg-red-500 animate-pulse' : 'bg-gray-700'}`}></div>
                    <span className="text-xl font-mono font-bold text-white tracking-tighter">{formatTime(seconds)}</span>
                  </div>
                  <div className="flex gap-2">
                    {!timerActive && seconds === 0 ? (
                      <button onClick={() => setTimerActive(true)} className="bg-accent text-primary px-6 py-2.5 rounded-xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-accent/20 transition-all hover:scale-105">
                        Start Session
                      </button>
                    ) : (
                      <>
                        <button onClick={stopSession} className="bg-orange-500 text-white px-6 py-2.5 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all">
                          End & Summary
                        </button>
                        <button onClick={resetSession} className="bg-white/5 border border-white/10 text-gray-400 px-4 py-2.5 rounded-xl font-black uppercase text-[10px] tracking-widest hover:text-white transition-all">
                          Reset
                        </button>
                      </>
                    )}
                  </div>
              </div>
              <div className="flex items-center gap-6">
                  <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-950 rounded-xl border border-white/5">
                    <i className="fa-solid fa-hourglass-start text-[10px] text-brandBlue"></i>
                    <span className="text-xs font-mono font-bold text-white">{restSeconds > 0 ? formatTime(restSeconds) : '00:00'}</span>
                    <div className="flex gap-1 ml-2">
                        <button onClick={() => setRestSeconds(60)} className="px-2 py-0.5 bg-brandBlue/10 text-brandBlue rounded text-[9px] font-bold">60s</button>
                        <button onClick={() => setRestSeconds(90)} className="px-2 py-0.5 bg-brandBlue/10 text-brandBlue rounded text-[9px] font-bold">90s</button>
                    </div>
                  </div>
              </div>
            </div>
          </section>

          {/* 7-Day Protocol Strip */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 no-print">
            <div className="bg-slate-900/40 p-6 rounded-[2.5rem] border border-white/5 shadow-xl">
              <div className="flex items-center justify-between mb-8 px-4">
                  <h2 className="font-oswald text-2xl font-bold text-white uppercase tracking-tight">Deployment <span className="text-accent italic">Calendar</span></h2>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent"></div>
                    <span className="text-[10px] text-gray-500 font-bold uppercase">Today</span>
                  </div>
              </div>
              <div className="grid grid-cols-7 gap-4">
                  {getWeekDays().map(day => (
                    <button
                      key={day.full}
                      onClick={() => setSelectedDate(day.full)}
                      className={`relative flex flex-col items-center justify-center p-4 rounded-3xl transition-all border group ${
                        selectedDate === day.full 
                        ? 'bg-accent border-accent shadow-xl shadow-accent/10' 
                        : 'bg-slate-900 border-white/5 text-gray-500 hover:border-white/20'
                      }`}
                    >
                      <span className={`text-[9px] font-black uppercase tracking-widest ${selectedDate === day.full ? 'text-primary/60' : 'text-gray-600'}`}>
                        {day.dayName}
                      </span>
                      <span className={`text-2xl font-black mt-1 ${selectedDate === day.full ? 'text-primary' : 'text-white'}`}>
                        {day.dateNum}
                      </span>
                      {day.hasTasks && (
                        <div className={`absolute bottom-2 w-1 h-1 rounded-full ${selectedDate === day.full ? 'bg-primary/40' : 'bg-accent shadow-[0_0_5px_rgba(163,230,53,0.5)]'}`}></div>
                      )}
                    </button>
                  ))}
              </div>
            </div>
          </section>

          {/* Protocols Feed */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 no-print">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex gap-2">
                    {['All', 'Pending', 'Completed'].map(f => (
                      <button 
                        key={f} 
                        onClick={() => setStatusFilter(f as any)}
                        className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                          statusFilter === f ? 'bg-white text-primary border-white shadow-lg shadow-white/10' : 'bg-white/5 text-gray-500 border-white/5'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                </div>
                <button onClick={() => setIsModalOpen(true)} className="w-12 h-12 rounded-2xl bg-accent text-primary flex items-center justify-center shadow-lg shadow-accent/20 hover:scale-105 transition-all">
                    <i className="fa-solid fa-plus text-lg"></i>
                </button>
              </div>

              <div className="space-y-4">
                {filteredTasks.length === 0 ? (
                  <div className="h-64 rounded-[3rem] border-2 border-dashed border-white/5 flex flex-col items-center justify-center opacity-40">
                    <i className="fa-solid fa-calendar-plus text-4xl mb-4"></i>
                    <p className="font-bold uppercase tracking-widest text-xs">No protocols scheduled</p>
                  </div>
                ) : (
                  filteredTasks.map(task => (
                    <div 
                      key={task.id}
                      className={`group p-8 rounded-[2.5rem] border transition-all duration-500 ${
                        task.completed 
                        ? 'bg-slate-900/40 border-white/5 grayscale opacity-50' 
                        : 'bg-slate-900 border-white/10 hover:border-accent/40 shadow-2xl'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                            <div className={`w-16 h-16 rounded-3xl flex items-center justify-center text-2xl ${
                              task.category === 'Workout' ? 'bg-accent/10 text-accent' : 
                              task.category === 'Nutrition' ? 'bg-orange-500/10 text-orange-500' : 'bg-brandBlue/10 text-brandBlue'
                            } ${!task.completed && 'shadow-inner'}`}>
                              <i className={`fa-solid ${
                                task.category === 'Workout' ? 'fa-dumbbell' : 
                                task.category === 'Nutrition' ? 'fa-bowl-rice' : 'fa-bed'
                              }`}></i>
                            </div>
                            <div>
                              <h3 className="text-2xl font-bold font-oswald text-white uppercase tracking-tight">{task.title}</h3>
                              <div className="flex items-center gap-4 mt-2">
                                  <span className="text-[10px] text-gray-600 font-black uppercase tracking-widest">{task.scheduledTime}</span>
                                  <div className="w-1 h-1 rounded-full bg-white/10"></div>
                                  <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-[0.2em] border ${getPriorityColor(task.priority)}`}>
                                    {task.priority} Priority
                                  </span>
                              </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex gap-2 transition-opacity opacity-0 group-hover:opacity-100">
                              <button onClick={() => openEditModal(task)} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-brandBlue/20 transition-all flex items-center justify-center"><i className="fa-solid fa-pen text-[10px]"></i></button>
                              <button onClick={() => cloneTask(task)} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all flex items-center justify-center"><i className="fa-solid fa-clone text-[10px]"></i></button>
                              <button onClick={() => deleteTask(task.id)} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-red-500 hover:bg-red-500/10 transition-all flex items-center justify-center"><i className="fa-solid fa-trash-can text-[10px]"></i></button>
                            </div>
                            <button onClick={() => toggleTask(task.id)} className={`w-16 h-16 rounded-3xl flex items-center justify-center transition-all ${
                              task.completed ? 'bg-accent text-primary' : 'bg-slate-950 border border-white/10 text-gray-700 hover:text-accent'
                            }`}>
                              <i className={`fa-solid ${task.completed ? 'fa-check-double text-xl' : 'fa-check text-xl'}`}></i>
                            </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Sidebar Analytics (Small Snapshot) */}
            <aside className="lg:col-span-4 space-y-8 no-print">
              <div className="bg-slate-900 p-8 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                  <h4 className="font-oswald text-xl font-bold text-white uppercase mb-8 tracking-widest flex items-center gap-3">
                    Daily <span className="text-accent italic">Snapshot</span>
                  </h4>
                  <div className="space-y-6">
                    <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-[10px] text-gray-500 font-black uppercase">Session Load</span>
                          <span className="text-[10px] text-white font-bold">{dayStats.percentage}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                          <div className="h-full bg-accent transition-all duration-700" style={{ width: `${dayStats.percentage}%` }}></div>
                        </div>
                        <div className="flex justify-between mt-2">
                          <span className="text-[8px] text-accent font-bold uppercase">{dayStats.completed} / {dayStats.total} Protocols Done</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-950 p-5 rounded-3xl border border-white/5 text-center">
                          <p className="text-[9px] text-gray-600 font-black uppercase mb-1">Calories</p>
                          <p className="text-2xl font-black text-white">480</p>
                        </div>
                        <div className="bg-slate-950 p-5 rounded-3xl border border-white/5 text-center">
                          <p className="text-[9px] text-gray-600 font-black uppercase mb-1">Status</p>
                          <p className={`text-sm font-black uppercase tracking-widest ${dayStats.percentage === 100 ? 'text-accent' : 'text-orange-500'}`}>
                            {dayStats.percentage === 100 ? 'Elite' : 'Active'}
                          </p>
                        </div>
                    </div>
                  </div>
              </div>
            </aside>
          </section>
        </>
      ) : (
        /* REPORTS VIEW */
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 animate-in slide-in-from-right duration-500">
           
           {/* Weekly Trajectory Chart */}
           <div className="lg:col-span-8 bg-slate-900 p-10 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden">
              <div className="flex justify-between items-center mb-12">
                 <div>
                    <h2 className="font-oswald text-3xl font-bold text-white uppercase tracking-tight">Weekly <span className="text-brandBlue italic">Trajectory</span></h2>
                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mt-1">Completion Rates Over Last 7 Days</p>
                 </div>
                 <div className="flex gap-4 no-print">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-brandBlue"></div>
                       <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Protocol Sync</span>
                    </div>
                 </div>
              </div>

              <div className="h-64 flex items-end justify-between gap-4 px-4 border-b border-white/10 pb-2">
                 {weeklyReports.map((day, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center group">
                       <div className="relative w-full flex flex-col items-center">
                          {/* Tooltip (Hidden on Print) */}
                          <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-brandBlue text-white text-[10px] font-black px-3 py-1 rounded-lg shadow-xl z-10 pointer-events-none no-print">
                             {day.completion}% ({day.count} tasks)
                          </div>
                          {/* Bar */}
                          <div 
                            className="w-full max-w-[40px] bg-slate-950 rounded-t-xl overflow-hidden relative border border-white/5 group-hover:border-brandBlue/50 transition-all cursor-crosshair"
                            style={{ height: '200px' }}
                          >
                             <div 
                                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brandBlue/80 to-brandBlue transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                                style={{ height: `${day.completion}%` }}
                             ></div>
                          </div>
                       </div>
                       <span className={`text-[10px] font-black mt-4 uppercase tracking-widest ${idx === weeklyReports.length - 1 ? 'text-brandBlue' : 'text-gray-500'}`}>
                          {day.label}
                       </span>
                    </div>
                 ))}
              </div>
              <div className="mt-8 flex justify-between items-center text-gray-500">
                 <p className="text-[9px] font-bold uppercase tracking-[0.2em]">Peak Performance: {Math.max(...weeklyReports.map(d => d.completion))}%</p>
                 <p className="text-[9px] font-bold uppercase tracking-[0.2em]">Average Consistency: {Math.round(weeklyReports.reduce((acc, d) => acc + d.completion, 0) / 7)}%</p>
              </div>
           </div>

           {/* Monthly Protocol Report Card */}
           <div className="lg:col-span-4 space-y-8">
              <div className="bg-slate-900 p-8 rounded-[3rem] border border-brandBlue/20 shadow-[0_0_50px_rgba(59,130,246,0.1)] relative overflow-hidden group">
                 <div className="absolute -top-12 -left-12 w-48 h-48 bg-brandBlue/5 rounded-full blur-3xl group-hover:bg-brandBlue/10 transition-colors"></div>
                 
                 <div className="relative z-10 text-center">
                    <div className="w-20 h-20 bg-brandBlue/10 text-brandBlue rounded-[2rem] flex items-center justify-center text-3xl mx-auto mb-6 shadow-inner border border-brandBlue/20 animate-pulse">
                       <i className={`fa-solid ${monthlyStats.icon}`}></i>
                    </div>
                    
                    <h3 className="font-oswald text-2xl font-bold text-white uppercase tracking-tight mb-1">Monthly <span className="text-brandBlue italic">Report</span></h3>
                    <p className="text-[9px] text-gray-500 font-black uppercase tracking-[0.3em] mb-10">Status: {monthlyStats.rank}</p>

                    <div className="space-y-6 text-left mb-10">
                       <div className="bg-slate-950 p-6 rounded-3xl border border-white/5 group-hover:border-brandBlue/30 transition-all">
                          <div className="flex justify-between items-center mb-4">
                             <span className="text-[10px] text-gray-600 font-black uppercase tracking-widest">Global Progress</span>
                             <span className="text-2xl font-black text-white">{monthlyStats.percentage}%</span>
                          </div>
                          <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                             <div className="h-full bg-brandBlue shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all duration-1000" style={{ width: `${monthlyStats.percentage}%` }}></div>
                          </div>
                       </div>

                       <div className="grid grid-cols-2 gap-4">
                          <div className="bg-slate-950 p-5 rounded-3xl border border-white/5 flex flex-col items-center">
                             <p className="text-[9px] text-gray-600 font-black uppercase mb-1">Protocols</p>
                             <p className="text-xl font-black text-white">{monthlyStats.total}</p>
                          </div>
                          <div className="bg-slate-950 p-5 rounded-3xl border border-white/5 flex flex-col items-center">
                             <p className="text-[9px] text-gray-600 font-black uppercase mb-1">Clears</p>
                             <p className="text-xl font-black text-brandBlue">{monthlyStats.completed}</p>
                          </div>
                       </div>
                    </div>

                    <button 
                      onClick={handleDownloadPDF}
                      className="no-print w-full bg-brandBlue text-white py-4 rounded-2xl font-black uppercase tracking-[0.25em] text-[10px] shadow-xl shadow-brandBlue/20 hover:scale-105 transition-all flex items-center justify-center gap-2"
                    >
                       <i className="fa-solid fa-file-pdf"></i>
                       Download PDF Report
                    </button>
                 </div>
              </div>

              {/* Weekly Streak Insight */}
              <div className="bg-slate-900/50 p-8 rounded-[3rem] border border-white/5 text-center">
                 <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-4">Current Streak</p>
                 <div className="flex justify-center items-center gap-4">
                    {[...Array(7)].map((_, i) => (
                       <div key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs transition-all ${
                          weeklyReports[i]?.completion === 100 ? 'bg-accent text-primary shadow-lg shadow-accent/20' : 'bg-slate-950 text-gray-700'
                       }`}>
                          <i className={`fa-solid ${weeklyReports[i]?.completion === 100 ? 'fa-bolt' : 'fa-circle-dot opacity-30'}`}></i>
                       </div>
                    ))}
                 </div>
                 <p className="text-xs text-gray-400 mt-6 italic">
                   "Consistency is the catalyst for transformation."
                 </p>
              </div>
           </div>
        </section>
      )}

      {/* Protocol Form Modal (Add/Edit) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 no-print">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-300" onClick={closeModal}></div>
          <div className="relative w-full max-w-lg bg-slate-900 rounded-[3rem] border border-white/10 p-10 shadow-2xl animate-in zoom-in slide-in-from-bottom-8 duration-300">
             <h2 className="font-oswald text-3xl font-bold text-white uppercase mb-8">
               {editingTaskId ? 'Modify' : 'New'} <span className="text-accent italic">Protocol</span>
             </h2>
             <div className="space-y-6">
                <div>
                   <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Protocol Title</label>
                   <input 
                    type="text" 
                    className="w-full bg-slate-950 text-white p-4 rounded-xl border border-white/5 outline-none focus:ring-1 focus:ring-accent"
                    placeholder="e.g. Chest Smash 5000"
                    value={taskForm.title}
                    onChange={e => setTaskForm({...taskForm, title: e.target.value})}
                   />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Category</label>
                      <select 
                        className="w-full bg-slate-950 text-white p-4 rounded-xl border border-white/5 outline-none appearance-none cursor-pointer"
                        value={taskForm.category}
                        onChange={e => setTaskForm({...taskForm, category: e.target.value as any})}
                      >
                         <option value="Workout">Workout</option>
                         <option value="Nutrition">Nutrition</option>
                         <option value="Recovery">Recovery</option>
                      </select>
                   </div>
                   <div>
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Priority Level</label>
                      <select 
                        className="w-full bg-slate-950 text-white p-4 rounded-xl border border-white/5 outline-none appearance-none cursor-pointer"
                        value={taskForm.priority}
                        onChange={e => setTaskForm({...taskForm, priority: e.target.value as any})}
                      >
                         <option value="High">High Priority</option>
                         <option value="Medium">Medium Priority</option>
                         <option value="Low">Low Priority</option>
                      </select>
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Scheduled Time</label>
                      <input 
                        type="time" 
                        className="w-full bg-slate-950 text-white p-4 rounded-xl border border-white/5 outline-none"
                        value={taskForm.time}
                        onChange={e => setTaskForm({...taskForm, time: e.target.value})}
                      />
                   </div>
                   <div>
                      <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Due Date</label>
                      <input 
                        type="date" 
                        className="w-full bg-slate-950 text-white p-4 rounded-xl border border-white/5 outline-none"
                        value={taskForm.date}
                        onChange={e => setTaskForm({...taskForm, date: e.target.value})}
                      />
                   </div>
                </div>
                <div className="pt-4 flex gap-4">
                   <button onClick={closeModal} className="flex-1 py-4 rounded-2xl bg-white/5 text-white font-black uppercase text-[10px] tracking-widest hover:bg-white/10 transition-all">Cancel</button>
                   <button onClick={handleSaveTask} className="flex-[2] bg-accent text-primary px-10 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all shadow-xl shadow-accent/20">
                     {editingTaskId ? 'Update' : 'Deploy'} Protocol
                   </button>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* Session Summary Modal */}
      {showSummary && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 no-print">
          <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-xl animate-in fade-in duration-500"></div>
          <div className="relative w-full max-w-lg bg-slate-900 rounded-[3rem] border border-accent/20 p-12 text-center shadow-[0_0_100px_rgba(163,230,53,0.1)] animate-in zoom-in duration-300">
             <div className="w-24 h-24 bg-accent text-primary rounded-[2rem] flex items-center justify-center text-4xl mx-auto mb-8 shadow-2xl shadow-accent/20">
                <i className="fa-solid fa-flag-checkered"></i>
             </div>
             <h2 className="font-oswald text-4xl font-bold text-white uppercase mb-2 tracking-tighter">Session <span className="text-accent italic">Complete</span></h2>
             <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mb-10">Protocols Dispatched Successfully</p>
             <div className="grid grid-cols-2 gap-6 mb-12">
                <div className="bg-slate-950 p-6 rounded-3xl border border-white/5">
                   <p className="text-[10px] text-gray-600 font-black uppercase mb-2">Total Time</p>
                   <p className="text-3xl font-black text-white">{formatTime(seconds)}</p>
                </div>
                <div className="bg-slate-950 p-6 rounded-3xl border border-white/5">
                   <p className="text-[10px] text-gray-600 font-black uppercase mb-2">Efficiency</p>
                   <p className="text-3xl font-black text-accent">92%</p>
                </div>
             </div>
             <div className="flex flex-col gap-4">
                <button onClick={() => { setShowSummary(false); setSeconds(0); }} className="w-full bg-accent text-primary py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-accent/20 hover:scale-[1.02] transition-all">Commit to Logs</button>
                <button onClick={() => { setShowSummary(false); }} className="w-full bg-white/5 text-gray-400 py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:text-white transition-all">Edit Summary</button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskTracker;
