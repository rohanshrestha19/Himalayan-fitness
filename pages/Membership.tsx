
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PLANS } from '../constants';
import AppointmentForm from '../components/AppointmentForm';

const Membership: React.FC = () => {
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlanName, setSelectedPlanName] = useState<string>('');
  const [selectedTrainerName, setSelectedTrainerName] = useState<string>('');
  const [virtualFocus, setVirtualFocus] = useState<string>('Fat Loss Protocol');
  const [initialNotes, setInitialNotes] = useState<string>('');

  // Handle incoming selection from Trainers page
  useEffect(() => {
    const state = location.state as { selectedPlan?: string; selectedTrainer?: string };
    if (state?.selectedPlan) {
      setSelectedPlanName(state.selectedPlan);
      if (state.selectedTrainer) {
        setSelectedTrainerName(state.selectedTrainer);
      }
      setIsModalOpen(true);
    }
  }, [location.state]);

  const openModal = (planName: string) => {
    setSelectedPlanName(planName);
    setSelectedTrainerName(''); // Reset unless coming from trainers page
    if (planName === 'Virtual Pro') {
      setInitialNotes(`Primary Focus: ${virtualFocus}`);
    } else {
      setInitialNotes('');
    }
    setIsModalOpen(true);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 relative">
      {/* Registration Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
          <div 
            className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="relative w-full max-w-2xl animate-in zoom-in slide-in-from-bottom-8 duration-300">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute -top-12 right-0 text-white/70 hover:text-white flex items-center gap-2 uppercase text-xs font-bold tracking-widest transition-colors"
            >
              <i className="fa-solid fa-xmark text-xl"></i>
              Close
            </button>
            <AppointmentForm 
              title={`Join as ${selectedPlanName}`}
              subtitle="Secure your slot and our tactical coaches will architect your transformation journey."
              initialProgram={selectedPlanName}
              initialTrainer={selectedTrainerName}
              initialNotes={initialNotes}
              onSuccess={() => setTimeout(() => setIsModalOpen(false), 2500)}
            />
          </div>
        </div>
      )}

      <section className="py-20 bg-slate-900 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-oswald text-5xl md:text-6xl font-bold uppercase text-white mb-6 tracking-tight">Membership <span className="text-accent italic">Plans</span></h1>
          <p className="text-gray-400 uppercase tracking-[0.4em] font-bold text-xs">Invest in Your Health Today</p>
        </div>
      </section>

      {/* Standard Plans Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {PLANS.map((plan) => (
            <div 
              key={plan.id} 
              className={`relative flex flex-col p-8 rounded-3xl border-2 transition-all duration-500 ${
                plan.isPopular 
                  ? 'bg-slate-800 border-accent shadow-[0_0_50px_rgba(163,230,53,0.1)] scale-105 z-10' 
                  : 'bg-slate-900/50 border-white/5 hover:border-white/20'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-primary px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-lg">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-lg font-bold text-white uppercase mb-2 tracking-tight">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-gray-500 text-xs font-bold">NPR</span>
                  <span className="text-4xl font-bold text-white font-oswald">{plan.price}</span>
                  <span className="text-gray-600 text-xs uppercase font-bold">/ mo</span>
                </div>
              </div>

              <div className="flex-grow">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs text-gray-400">
                      <i className={`fa-solid ${feature.includes('Video') ? 'fa-video text-brandBlue' : 'fa-check text-accent'} mt-0.5`}></i>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Custom Focus for Virtual Pro */}
                {plan.id === 'virtual' && (
                  <div className="mt-4 mb-8 animate-in fade-in duration-500">
                    <label className="block text-[9px] font-black uppercase text-accent/60 mb-2 tracking-[0.2em]">Select Focus Area</label>
                    <select 
                      className="w-full bg-slate-950/50 text-white rounded-xl px-3 py-3 border border-white/10 text-[10px] outline-none focus:ring-1 focus:ring-accent appearance-none cursor-pointer"
                      value={virtualFocus}
                      onChange={(e) => setVirtualFocus(e.target.value)}
                    >
                      <option value="Fat Loss Protocol">Fat Loss Protocol</option>
                      <option value="Hypertrophy Blueprint">Hypertrophy Blueprint</option>
                      <option value="Endurance Architecture">Endurance Architecture</option>
                      <option value="Custom Protocol">Bespoke Custom Protocol</option>
                    </select>
                  </div>
                )}
              </div>

              <button 
                onClick={() => openModal(plan.name)}
                className={`w-full py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] text-center transition-all ${
                  plan.isPopular 
                    ? 'bg-accent text-primary hover:bg-white hover:scale-105 shadow-lg shadow-accent/20' 
                    : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                }`}
              >
                Join Today
              </button>
            </div>
          ))}
        </div>

        {/* CUSTOM ARCHITECT PLAN - HIGHLIGHT SECTION */}
        <div className="relative group overflow-hidden">
          <div className="absolute inset-0 bg-accent/5 rounded-[3rem] blur-3xl group-hover:bg-accent/10 transition-colors duration-700"></div>
          <div className="relative bg-slate-900/60 backdrop-blur-xl border border-accent/20 rounded-[3rem] p-10 md:p-16 flex flex-col lg:flex-row items-center gap-12 shadow-2xl">
            <div className="lg:w-2/3">
               <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] mb-6">
                  <i className="fa-solid fa-wand-magic-sparkles"></i>
                  Bespoke Transformation
               </div>
               <h2 className="font-oswald text-4xl md:text-5xl font-bold text-white uppercase mb-6 leading-tight">The Himalayan <span className="text-accent italic">Architect</span> Plan</h2>
               <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-2xl">
                 Our most exclusive tier. Forget generic routines. Work directly with our Head Coaches to build a custom tactical protocol that adapts to your biology, schedule, and specific student lifestyle in Kathmandu.
               </p>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
                  <div className="flex gap-4">
                     <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent flex-shrink-0 border border-accent/20">
                        <i className="fa-solid fa-microscope"></i>
                     </div>
                     <div>
                        <h4 className="text-white font-bold text-sm uppercase tracking-wide">Weekly Re-Calibration</h4>
                        <p className="text-gray-500 text-xs mt-1 leading-relaxed">Your plan evolves as you grow. No plateauing.</p>
                     </div>
                  </div>
                  <div className="flex gap-4">
                     <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent flex-shrink-0 border border-accent/20">
                        <i className="fa-solid fa-headset"></i>
                     </div>
                     <div>
                        <h4 className="text-white font-bold text-sm uppercase tracking-wide">Trainer Hotline</h4>
                        <p className="text-gray-500 text-xs mt-1 leading-relaxed">Direct 24/7 priority access for form checks & advice.</p>
                     </div>
                  </div>
               </div>

               <div className="flex flex-col sm:flex-row gap-4">
                 <button 
                   onClick={() => openModal('Architect Custom Plan')}
                   className="bg-accent text-primary px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white hover:scale-105 transition-all shadow-xl shadow-accent/20"
                 >
                   Design My Protocol
                 </button>
                 <Link 
                   to="/trainers"
                   className="bg-white/5 border border-white/10 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white/10 text-center transition-all"
                 >
                   Select Your Coach
                 </Link>
               </div>
            </div>

            <div className="lg:w-1/3 flex justify-center">
               <div className="relative">
                  <div className="w-64 h-64 bg-accent/20 rounded-full blur-[100px] absolute inset-0 animate-pulse"></div>
                  <div className="relative bg-slate-950 p-10 rounded-[3rem] border border-white/10 text-center shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-700">
                     <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-2">Architect Tier</p>
                     <h4 className="font-oswald text-2xl text-white font-bold mb-1">POA: CUSTOM</h4>
                     <p className="text-accent text-xs font-bold italic">Tailored Quotation</p>
                     <div className="mt-8 pt-8 border-t border-white/5 space-y-3">
                        <div className="flex items-center gap-3 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                           <i className="fa-solid fa-circle-check text-accent"></i>
                           Bespoke Dietetics
                        </div>
                        <div className="flex items-center gap-3 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                           <i className="fa-solid fa-circle-check text-accent"></i>
                           Biomechanic Review
                        </div>
                        <div className="flex items-center gap-3 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                           <i className="fa-solid fa-circle-check text-accent"></i>
                           Competition Prep
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>

        <div className="mt-20 text-center max-w-2xl mx-auto">
          <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest leading-relaxed">
            * All plans include a one-time registration fee of NPR 1,500. Student discounts available with valid ID. Talk to our front desk for group booking offers.
          </p>
        </div>
      </section>

      {/* Featured Video Consultant Section */}
      <section className="py-24 bg-slate-950 border-y border-white/5 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,_rgba(59,130,246,0.05)_0%,_transparent_50%)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <div className="relative">
                <div className="aspect-video bg-slate-900 rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl group">
                   <img 
                    src="https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1200" 
                    className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" 
                    alt="Video Consultation" 
                   />
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 bg-brandBlue text-white rounded-full flex items-center justify-center text-3xl animate-pulse shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                         <i className="fa-solid fa-video"></i>
                      </div>
                   </div>
                   <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                      <span className="text-[10px] text-white font-bold uppercase tracking-widest">Live Consultations Available</span>
                   </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/10 rounded-full blur-3xl"></div>
             </div>

             <div>
                <span className="text-brandBlue uppercase tracking-[0.3em] font-bold text-xs">New Feature</span>
                <h2 className="font-oswald text-4xl font-bold uppercase text-white mt-4 mb-6 leading-tight">Elite <span className="text-brandBlue">Video</span> Consultations</h2>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                  Train from anywhere in the world with our expert Nepali trainers. Get real-time form correction, personalized nutrition advice, and mindset coaching through high-definition video sessions.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                   <div className="flex gap-4">
                      <div className="w-10 h-10 bg-brandBlue/10 rounded-xl flex items-center justify-center text-brandBlue flex-shrink-0">
                         <i className="fa-solid fa-camera-rotate"></i>
                      </div>
                      <div>
                         <h4 className="text-white font-bold text-sm">Form Correction</h4>
                         <p className="text-gray-500 text-xs mt-1">Real-time adjustments for safety.</p>
                      </div>
                   </div>
                   <div className="flex gap-4">
                      <div className="w-10 h-10 bg-brandBlue/10 rounded-xl flex items-center justify-center text-brandBlue flex-shrink-0">
                         <i className="fa-solid fa-apple-whole"></i>
                      </div>
                      <div>
                         <h4 className="text-white font-bold text-sm">Nutrition Deep-Dive</h4>
                         <p className="text-gray-500 text-xs mt-1">Localized diet plans via video.</p>
                      </div>
                   </div>
                </div>
                <button 
                  onClick={() => openModal('Video Consultation')}
                  className="inline-block bg-brandBlue text-white px-10 py-4 rounded-full font-bold uppercase tracking-wider text-sm hover:bg-white hover:text-brandBlue transition-all shadow-xl shadow-brandBlue/20"
                >
                  Book a Video Consult
                </button>
             </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-oswald text-4xl font-bold uppercase text-center mb-12 text-white">Common Questions</h2>
          <div className="space-y-6">
            {[
              { q: 'Can I freeze my membership?', a: 'Yes, you can freeze your membership for up to 30 days per year for a small processing fee.' },
              { q: 'How do video consultations work?', a: 'Once booked, you will receive a secure video link via email. Sessions are conducted 1-on-1 with your selected trainer.' },
              { q: 'Is there a free trial?', a: 'Absolutely! We offer a one-day free trial for all new visitors. Visit our contact page to enquire.' },
              { q: 'Are trainers included in the basic plan?', a: 'The basic plan includes general guidance. For personalized 1-on-1 sessions, we recommend the Standard or Premium plans.' }
            ].map((faq, i) => (
              <div key={i} className="bg-slate-900 p-6 rounded-2xl border border-white/5">
                <h4 className="font-bold text-white mb-2">{faq.q}</h4>
                <p className="text-gray-400 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Membership;
