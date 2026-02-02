
import React, { useState } from 'react';
// Fix: Removed TRAINERS and PLANS from types import as they are not defined in types.ts
import { Member, FitnessTask } from '../types';
import { TRAINERS as TRAINERS_DATA, PLANS as PLANS_DATA } from '../constants';

const INITIAL_MEMBERS: Member[] = [
  {
    id: 'MEM-001',
    studentId: 'STU-9921',
    name: 'Kushal Sharma',
    email: 'kushal.s@example.com',
    assignedTrainer: 'Ram Thapa',
    planType: 'Standard Plan',
    status: 'Active',
    joinDate: '2024-01-15',
    customPlan: []
  },
  {
    id: 'MEM-002',
    studentId: 'STU-4410',
    name: 'Priya Shrestha',
    email: 'priya.sh@example.com',
    assignedTrainer: 'Sita Gurung',
    planType: 'Premium Plan',
    status: 'Active',
    joinDate: '2024-02-10',
    customPlan: []
  }
];

const Management: React.FC = () => {
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // New Member Form State
  const [newMember, setNewMember] = useState({
    name: '',
    email: '',
    studentId: '',
    assignedTrainer: TRAINERS_DATA[0].name,
    planType: PLANS_DATA[1].name
  });

  // Custom Plan Architect State (Temporary tasks before saving)
  const [tempPlan, setTempPlan] = useState<FitnessTask[]>([]);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [newTask, setNewTask] = useState<Partial<FitnessTask>>({
    title: '',
    category: 'Workout',
    priority: 'Medium',
    scheduledTime: '06:00'
  });

  const addMember = () => {
    if (!newMember.name || !newMember.email) return;

    const member: Member = {
      id: `MEM-${Math.floor(100 + Math.random() * 900)}`,
      studentId: newMember.studentId || `STU-${Math.floor(1000 + Math.random() * 9000)}`,
      name: newMember.name,
      email: newMember.email,
      assignedTrainer: newMember.assignedTrainer,
      planType: newMember.planType,
      status: 'Pending',
      joinDate: new Date().toISOString().split('T')[0],
      customPlan: tempPlan
    };

    setMembers([member, ...members]);
    setIsModalOpen(false);
    setNewMember({ name: '', email: '', studentId: '', assignedTrainer: TRAINERS_DATA[0].name, planType: PLANS_DATA[1].name });
    setTempPlan([]);
  };

  const addProtocolToTemp = () => {
    if (!newTask.title) return;
    const task: FitnessTask = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTask.title as string,
      category: newTask.category as any,
      priority: newTask.priority as any,
      dueDate: new Date().toISOString().split('T')[0],
      completed: false,
      scheduledTime: newTask.scheduledTime as string
    };
    setTempPlan([...tempPlan, task]);
    setNewTask({ title: '', category: 'Workout', priority: 'Medium', scheduledTime: '06:00' });
    setShowTaskForm(false);
  };

  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.studentId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="animate-in fade-in duration-700 min-h-screen bg-slate-950 pb-24">
      {/* Header Hub */}
      <section className="py-16 bg-slate-900 border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
           <div>
              <h1 className="font-oswald text-5xl font-bold text-white uppercase tracking-tight">Hub <span className="text-accent italic">Management</span></h1>
              <p className="text-gray-500 mt-2 font-bold uppercase tracking-widest text-xs">Onboard Members & Deploy Custom Protocols</p>
           </div>
           <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-accent text-primary px-10 py-4 rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-xl shadow-accent/20 hover:scale-105 transition-all flex items-center justify-center gap-3"
           >
              <i className="fa-solid fa-user-plus"></i>
              Register Member
           </button>
        </div>
      </section>

      {/* Control Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-slate-900/50 p-6 rounded-3xl border border-white/5 flex items-center gap-4">
           <div className="relative flex-grow">
              <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"></i>
              <input 
                type="text" 
                placeholder="Search by Name or Student ID..."
                className="w-full bg-slate-950 border border-white/5 rounded-xl pl-12 pr-4 py-3 text-white text-sm outline-none focus:ring-1 focus:ring-accent"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
           </div>
           <div className="flex gap-2">
              <button className="px-5 py-3 bg-slate-950 border border-white/5 rounded-xl text-xs font-bold text-gray-400 hover:text-white transition-all">
                <i className="fa-solid fa-sliders"></i>
              </button>
           </div>
        </div>
      </section>

      {/* Member Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {filteredMembers.map(member => (
             <div key={member.id} className="group bg-slate-900 rounded-[2.5rem] border border-white/10 p-8 hover:border-accent/40 transition-all duration-500 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-accent/10 transition-colors"></div>
                
                <div className="flex justify-between items-start mb-6">
                   <div>
                      <span className="text-[10px] font-black text-accent uppercase tracking-[0.3em]">{member.studentId}</span>
                      <h3 className="text-2xl font-bold font-oswald text-white uppercase mt-1 tracking-tight">{member.name}</h3>
                      <p className="text-gray-500 text-xs font-medium">{member.email}</p>
                   </div>
                   <div className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                      member.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'
                   }`}>
                      {member.status}
                   </div>
                </div>

                <div className="space-y-4 pt-6 border-t border-white/5">
                   <div className="flex justify-between items-center">
                      <span className="text-[10px] text-gray-600 font-black uppercase">Trainer</span>
                      <span className="text-xs text-white font-bold">{member.assignedTrainer}</span>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-[10px] text-gray-600 font-black uppercase">Plan</span>
                      <span className="text-xs text-white font-bold">{member.planType}</span>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-[10px] text-gray-600 font-black uppercase">Protocols</span>
                      <span className="text-xs text-white font-bold">{member.customPlan.length} Active</span>
                   </div>
                </div>

                <div className="mt-8 flex gap-3">
                   <button className="flex-1 py-3 bg-white/5 border border-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                      View Profile
                   </button>
                   <button className="w-12 h-12 bg-accent/10 text-accent rounded-xl flex items-center justify-center hover:bg-accent hover:text-primary transition-all">
                      <i className="fa-solid fa-dumbbell"></i>
                   </button>
                </div>
             </div>
           ))}
        </div>
      </section>

      {/* Onboarding Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-900 rounded-[3rem] border border-white/10 p-12 shadow-[0_0_100px_rgba(163,230,53,0.1)] animate-in zoom-in slide-in-from-bottom-8 duration-300">
             <div className="flex justify-between items-center mb-12">
                <h2 className="font-oswald text-4xl font-bold text-white uppercase tracking-tighter">Member <span className="text-accent italic">Architect</span></h2>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-white">
                   <i className="fa-solid fa-xmark text-2xl"></i>
                </button>
             </div>

             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Section 1: Identity */}
                <div className="space-y-8">
                   <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] mb-4 border-b border-white/5 pb-2">Student Identity</h4>
                   <div className="space-y-6">
                      <div>
                         <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest block mb-2">Full Name</label>
                         <input 
                            type="text" 
                            className="w-full bg-slate-950 text-white p-4 rounded-xl border border-white/5 outline-none focus:ring-1 focus:ring-accent"
                            placeholder="e.g. Sameer Gurung"
                            value={newMember.name}
                            onChange={e => setNewMember({...newMember, name: e.target.value})}
                         />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest block mb-2">Student ID</label>
                            <input 
                                type="text" 
                                className="w-full bg-slate-950 text-white p-4 rounded-xl border border-white/5 outline-none focus:ring-1 focus:ring-accent"
                                placeholder="STU-XXXX"
                                value={newMember.studentId}
                                onChange={e => setNewMember({...newMember, studentId: e.target.value})}
                            />
                         </div>
                         <div>
                            <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest block mb-2">Plan Type</label>
                            <select 
                                className="w-full bg-slate-950 text-white p-4 rounded-xl border border-white/5 outline-none cursor-pointer appearance-none"
                                value={newMember.planType}
                                onChange={e => setNewMember({...newMember, planType: e.target.value})}
                            >
                               {PLANS_DATA.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                            </select>
                         </div>
                      </div>
                      <div>
                         <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest block mb-2">Assigned Tactical Coach</label>
                         <select 
                            className="w-full bg-slate-950 text-white p-4 rounded-xl border border-white/5 outline-none cursor-pointer appearance-none"
                            value={newMember.assignedTrainer}
                            onChange={e => setNewMember({...newMember, assignedTrainer: e.target.value})}
                         >
                            {TRAINERS_DATA.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}
                         </select>
                      </div>
                   </div>
                </div>

                {/* Section 2: Custom Plan Architect */}
                <div className="space-y-8">
                   <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] mb-4 border-b border-white/5 pb-2">Protocol Architecture</h4>
                   
                   <div className="bg-slate-950 rounded-3xl p-6 border border-white/5 min-h-[250px] relative">
                      {tempPlan.length === 0 ? (
                         <div className="absolute inset-0 flex flex-col items-center justify-center opacity-30 text-center p-8">
                            <i className="fa-solid fa-diagram-project text-3xl mb-3"></i>
                            <p className="text-[10px] font-black uppercase tracking-widest">No protocols defined yet</p>
                         </div>
                      ) : (
                         <div className="space-y-3">
                            {tempPlan.map((task, idx) => (
                               <div key={idx} className="bg-slate-900 p-4 rounded-xl border border-white/10 flex justify-between items-center animate-in slide-in-from-right-4">
                                  <div>
                                     <p className="text-[9px] font-black uppercase text-accent">{task.category}</p>
                                     <p className="text-xs font-bold text-white">{task.title}</p>
                                  </div>
                                  <button onClick={() => setTempPlan(tempPlan.filter((_, i) => i !== idx))} className="text-red-500/50 hover:text-red-500">
                                     <i className="fa-solid fa-trash-can text-xs"></i>
                                  </button>
                               </div>
                            ))}
                         </div>
                      )}
                   </div>

                   {showTaskForm ? (
                      <div className="bg-slate-800/50 p-6 rounded-3xl border border-accent/20 animate-in slide-in-from-bottom-4">
                         <div className="grid grid-cols-2 gap-4 mb-4">
                            <input 
                               type="text" 
                               className="col-span-2 bg-slate-950 text-white p-4 rounded-xl border border-white/5 outline-none text-sm"
                               placeholder="Protocol Title (e.g. HIIT Morning)"
                               value={newTask.title}
                               onChange={e => setNewTask({...newTask, title: e.target.value})}
                            />
                            <select 
                               className="bg-slate-950 text-white p-4 rounded-xl border border-white/5 text-xs outline-none"
                               value={newTask.category}
                               onChange={e => setNewTask({...newTask, category: e.target.value as any})}
                            >
                               <option value="Workout">Workout</option>
                               <option value="Nutrition">Nutrition</option>
                               <option value="Recovery">Recovery</option>
                            </select>
                            <input 
                               type="time" 
                               className="bg-slate-950 text-white p-4 rounded-xl border border-white/5 text-xs outline-none"
                               value={newTask.scheduledTime}
                               onChange={e => setNewTask({...newTask, scheduledTime: e.target.value})}
                            />
                         </div>
                         <div className="flex gap-2">
                            <button onClick={addProtocolToTemp} className="flex-1 bg-accent text-primary py-3 rounded-xl font-black uppercase text-[10px] tracking-widest">Add to Plan</button>
                            <button onClick={() => setShowTaskForm(false)} className="px-4 py-3 bg-white/5 text-white rounded-xl text-xs"><i className="fa-solid fa-xmark"></i></button>
                         </div>
                      </div>
                   ) : (
                      <button 
                         onClick={() => setShowTaskForm(true)}
                         className="w-full py-4 rounded-2xl border-2 border-dashed border-white/10 text-gray-600 hover:border-accent/40 hover:text-accent transition-all flex items-center justify-center gap-3 font-black uppercase tracking-widest text-[10px]"
                      >
                         <i className="fa-solid fa-plus"></i>
                         Add Custom Protocol
                      </button>
                   )}
                </div>
             </div>

             <div className="mt-16 flex gap-4 pt-8 border-t border-white/5">
                <button 
                   onClick={() => setIsModalOpen(false)}
                   className="flex-1 py-5 rounded-2xl bg-white/5 text-white font-black uppercase tracking-[0.2em] text-[10px] hover:bg-white/10 transition-all"
                >
                   Abort Deployment
                </button>
                <button 
                   onClick={addMember}
                   className="flex-[2] bg-accent text-primary py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] shadow-2xl shadow-accent/30 hover:scale-[1.02] transition-all"
                >
                   Deploy Hub Plan
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Management;
