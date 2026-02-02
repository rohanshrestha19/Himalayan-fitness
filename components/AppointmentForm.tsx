
import React, { useState, useEffect } from 'react';
import { PROGRAMS, TRAINERS } from '../constants';

interface AppointmentFormProps {
  title?: string;
  subtitle?: string;
  initialProgram?: string;
  initialTrainer?: string;
  initialNotes?: string;
  onSuccess?: () => void;
}

const AppointmentForm: React.FC<AppointmentFormProps> = ({ 
  title = "Book Your Free Trial", 
  subtitle = "Start your fitness journey today with a complimentary session.",
  initialProgram,
  initialTrainer,
  initialNotes = "",
  onSuccess
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    program: initialProgram || 'Strength Training',
    trainer: initialTrainer || 'Any Available',
    date: '',
    time: 'Morning',
    notes: initialNotes
  });

  // Sync initial props if they change externally
  useEffect(() => {
    if (initialProgram) {
      setFormData(prev => ({ ...prev, program: initialProgram }));
    }
  }, [initialProgram]);

  useEffect(() => {
    if (initialTrainer) {
      setFormData(prev => ({ ...prev, trainer: initialTrainer }));
    }
  }, [initialTrainer]);

  useEffect(() => {
    if (initialNotes !== undefined) {
      setFormData(prev => ({ ...prev, notes: initialNotes }));
    }
  }, [initialNotes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (onSuccess) {
      setTimeout(() => {
        onSuccess();
      }, 3000);
    }
  };

  if (submitted) {
    return (
      <div className="bg-slate-900 p-8 rounded-3xl border border-accent/20 text-center animate-in zoom-in duration-300">
        <div className="w-16 h-16 bg-accent text-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(163,230,53,0.4)]">
          <i className="fa-solid fa-check text-2xl"></i>
        </div>
        <h3 className="text-2xl font-bold text-white mb-2 font-oswald uppercase">Success!</h3>
        <p className="text-gray-400 mb-4">Our team and coach <b>{formData.trainer}</b> will call you shortly to confirm your {formData.program} enrollment.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="text-accent text-sm font-bold uppercase tracking-widest hover:underline"
        >
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/80 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-2xl">
      <h3 className="text-2xl font-bold text-white mb-2 font-oswald uppercase tracking-tight">{title}</h3>
      <p className="text-gray-400 text-sm mb-8">{subtitle}</p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1.5 tracking-widest">Full Name</label>
          <input 
            required
            type="text" 
            placeholder="Kushal Sharma"
            className="w-full bg-slate-950/50 text-white rounded-xl px-4 py-3 border border-white/5 focus:ring-1 focus:ring-accent outline-none transition-all text-sm"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1.5 tracking-widest">Phone Number</label>
            <input 
              required
              type="tel" 
              placeholder="98XXXXXXXX"
              className="w-full bg-slate-950/50 text-white rounded-xl px-4 py-3 border border-white/5 focus:ring-1 focus:ring-accent outline-none transition-all text-sm"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1.5 tracking-widest">Tactical Coach</label>
            <select 
              className="w-full bg-slate-950 text-white rounded-xl px-4 py-3 border border-white/5 focus:ring-1 focus:ring-accent outline-none transition-all text-sm appearance-none"
              value={formData.trainer}
              onChange={(e) => setFormData({...formData, trainer: e.target.value})}
            >
              <option value="Any Available">Any Available Coach</option>
              {TRAINERS.map(t => (
                <option key={t.id} value={t.name}>{t.name} ({t.role})</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1.5 tracking-widest">Selected Plan/Program</label>
            <select 
              className="w-full bg-slate-950 text-white rounded-xl px-4 py-3 border border-white/5 focus:ring-1 focus:ring-accent outline-none transition-all text-sm appearance-none"
              value={formData.program}
              onChange={(e) => setFormData({...formData, program: e.target.value})}
            >
              <optgroup label="Virtual Services">
                <option value="Virtual Pro">Virtual Pro</option>
                <option value="Video Consultant Session">Video Consultant Session</option>
              </optgroup>
              <optgroup label="Standard Plans">
                <option value="Basic Plan">Basic Plan</option>
                <option value="Standard Plan">Standard Plan</option>
                <option value="Premium Plan">Premium Plan</option>
              </optgroup>
              <optgroup label="Programs">
                {PROGRAMS.map(p => <option key={p.id} value={p.title}>{p.title}</option>)}
              </optgroup>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1.5 tracking-widest">Start Date</label>
            <input 
              required
              type="date" 
              className="w-full bg-slate-950/50 text-white rounded-xl px-4 py-3 border border-white/5 focus:ring-1 focus:ring-accent outline-none transition-all text-sm"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1.5 tracking-widest">Preferred Visit Time</label>
          <select 
            className="w-full bg-slate-950 text-white rounded-xl px-4 py-3 border border-white/5 focus:ring-1 focus:ring-accent outline-none transition-all text-sm appearance-none"
            value={formData.time}
            onChange={(e) => setFormData({...formData, time: e.target.value})}
          >
            <option value="Morning">Morning (5am - 10am)</option>
            <option value="Afternoon">Afternoon (12pm - 4pm)</option>
            <option value="Evening">Evening (4pm - 9pm)</option>
          </select>
        </div>

        <div>
          <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1.5 tracking-widest">Custom Requirements / Goals</label>
          <textarea 
            rows={3}
            placeholder="E.g. Focus on mobility, specific diet restrictions, or bulking targets..."
            className="w-full bg-slate-950/50 text-white rounded-xl px-4 py-3 border border-white/5 focus:ring-1 focus:ring-accent outline-none transition-all text-sm resize-none"
            value={formData.notes}
            onChange={(e) => setFormData({...formData, notes: e.target.value})}
          ></textarea>
        </div>

        <button 
          type="submit"
          className="w-full bg-accent text-primary py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-white hover:scale-[1.02] transition-all mt-4"
        >
          Confirm Registration
        </button>
      </form>
    </div>
  );
};

export default AppointmentForm;
