
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { TRAINERS, PLANS } from '../constants';
import { Trainer, Plan } from '../types';

interface TrainerCardProps {
  trainer: Trainer;
  isExpanded: boolean;
  onToggle: () => void;
  isAnyExpanded: boolean;
  onChoose: (trainer: Trainer) => void;
}

const TrainerCard: React.FC<TrainerCardProps> = ({ trainer, isExpanded, onToggle, isAnyExpanded, onChoose }) => {
  const [showFullBio, setShowFullBio] = useState(false);
  const bioLimit = 120;
  const isLongBio = trainer.bio.length > bioLimit;

  useEffect(() => {
    if (!isExpanded) setShowFullBio(false);
  }, [isExpanded]);

  const displayBio = showFullBio || !isLongBio 
    ? trainer.bio 
    : `${trainer.bio.substring(0, bioLimit)}...`;

  const getStatusColor = (status: Trainer['availability']) => {
    switch (status) {
      case 'Available': return 'bg-green-500 shadow-green-500/40';
      case 'Booked': return 'bg-red-500 shadow-red-500/40';
      case 'On Leave': return 'bg-orange-500 shadow-orange-500/40';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div 
      className={`group relative flex flex-col cursor-pointer transition-all duration-700 rounded-[2.5rem] p-5 bg-slate-900/40 border border-white/5 
        ${isExpanded ? 'shadow-[0_0_60px_rgba(163,230,53,0.15)] border-accent/60 scale-[1.03] z-20 bg-slate-900' : 'hover:border-accent/40 hover:bg-slate-900/60 z-10'}
        ${isAnyExpanded && !isExpanded ? 'opacity-40 grayscale blur-[1px] scale-95' : 'opacity-100'}
      `}
      onClick={onToggle}
    >
      <div className="aspect-[4/5] rounded-[2rem] overflow-hidden mb-8 border-2 border-white/5 group-hover:border-accent/30 transition-all duration-500 shadow-2xl relative">
        <img 
          src={trainer.image} 
          alt={trainer.name} 
          loading="lazy"
          className={`trainer-image w-full h-full object-cover transition-all duration-700 block ${isExpanded ? 'scale-110' : 'group-hover:scale-105'}`} 
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            const placeholder = 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=60&w=800';
            if (target.src !== placeholder) {
              target.src = placeholder;
            }
          }}
        />
        
        <div className="absolute top-4 left-4 flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 z-10">
          <div className={`w-2 h-2 rounded-full animate-pulse ${getStatusColor(trainer.availability)}`}></div>
          <span className="text-[9px] text-white font-black uppercase tracking-wider">{trainer.availability}</span>
        </div>

        <div className="absolute top-4 right-4 bg-accent text-primary text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-lg z-10">
          Certified
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
        
        <div className={`absolute bottom-6 left-0 right-0 transition-all duration-500 transform flex items-center justify-center gap-3 z-10 ${isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0'}`}>
          <a href="#" className="w-9 h-9 bg-white/10 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all" onClick={(e) => e.stopPropagation()}><i className="fa-brands fa-instagram text-sm"></i></a>
          <a href="#" className="w-9 h-9 bg-white/10 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-accent hover:text-primary transition-all" onClick={(e) => e.stopPropagation()}><i className="fa-brands fa-facebook-f text-sm"></i></a>
        </div>
      </div>
      
      <div className="text-center px-2">
        <div className="flex items-center justify-center gap-2 mb-1">
          <h3 className="text-2xl font-bold text-white uppercase font-oswald tracking-tight group-hover:text-accent transition-colors">{trainer.name}</h3>
          <i className={`fa-solid fa-chevron-down text-accent text-xs transition-transform duration-500 ${isExpanded ? 'rotate-180' : ''}`}></i>
        </div>
        <p className="text-accent/60 font-bold uppercase text-[9px] tracking-[0.3em] mb-2">{trainer.role}</p>
        
        {/* PROMINENT SPECIALIZATION DISPLAY */}
        <div className="mb-8 px-4">
           <p className="text-white font-oswald text-lg font-bold uppercase italic tracking-tight leading-tight">
             {trainer.specialization}
           </p>
           <div className="w-12 h-1 bg-accent mx-auto mt-3 opacity-50 group-hover:w-24 transition-all duration-700"></div>
        </div>
        
        <div className={`grid transition-all duration-500 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 overflow-hidden'}`}>
          <div className="overflow-hidden">
            <div className="pt-2 border-t border-white/10 space-y-6">
              <div className="text-left bg-slate-800/50 p-6 rounded-3xl border border-white/5 relative group/bio">
                <i className="fa-solid fa-quote-left text-accent/20 text-3xl mb-3 block"></i>
                <div className={`text-gray-300 text-sm md:text-base tracking-wide relative transition-all duration-300 ${showFullBio ? 'leading-[1.8] not-italic' : 'leading-7 italic'}`}>
                  {displayBio.split('\n').map((paragraph, index, array) => (
                    <p key={index} className={index !== array.length - 1 ? 'mb-2' : ''}>{paragraph}</p>
                  ))}
                </div>
                {isLongBio && (
                  <button onClick={(e) => { e.stopPropagation(); setShowFullBio(!showFullBio); }} className="mt-5 text-[10px] font-black uppercase tracking-widest text-accent hover:text-white transition-colors flex items-center gap-2 group/btn">
                    <span>{showFullBio ? 'Show Less' : 'Read Full Bio'}</span>
                    <i className={`fa-solid ${showFullBio ? 'fa-minus' : 'fa-plus'} text-[8px] group-hover/btn:scale-125 transition-transform`}></i>
                  </button>
                )}
              </div>

              <div className="flex items-center justify-center gap-6 py-2">
                 <div className="text-center">
                    <p className="text-accent font-bold text-xl leading-none">5+</p>
                    <p className="text-[9px] text-gray-500 uppercase tracking-tighter mt-1">Years Exp</p>
                 </div>
                 <div className="w-px h-8 bg-white/10"></div>
                 <div className="text-center">
                    <p className="text-accent font-bold text-xl leading-none">100+</p>
                    <p className="text-[9px] text-gray-500 uppercase tracking-tighter mt-1">Clients</p>
                 </div>
              </div>
              
              <div className="flex gap-2">
                <button className="flex-1 bg-white/5 hover:bg-white/10 transition-all py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-white/5 shadow-inner text-gray-400" onClick={(e) => { e.stopPropagation(); onToggle(); }}>Close Profile</button>
                <button className="flex-1 bg-accent text-primary py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-accent/20" onClick={(e) => { e.stopPropagation(); onChoose(trainer); }}>Choose Coach</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Trainers: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);
  const [showFinalConfirmation, setShowFinalConfirmation] = useState(false);
  const [countdown, setCountdown] = useState(10);
  const countdownInterval = useRef<number | null>(null);
  const navigate = useNavigate();

  const handleToggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleChooseTrainer = (trainer: Trainer) => {
    setSelectedTrainer(trainer);
    setSelectedPlanId(null);
    setShowFinalConfirmation(false);
    setCountdown(10);
  };

  const handleDismiss = () => {
    setSelectedTrainer(null);
    setSelectedPlanId(null);
    setShowFinalConfirmation(false);
    if (countdownInterval.current) {
      window.clearInterval(countdownInterval.current);
    }
  };

  const finalizeSelection = () => {
    setShowFinalConfirmation(true);
    setCountdown(10); // Reset timer for the final confirmation popup
  };

  const handleNavigateToMembership = () => {
    const plan = PLANS.find(p => p.id === selectedPlanId);
    navigate('/membership', { 
      state: { 
        selectedPlan: plan?.name, 
        selectedTrainer: selectedTrainer?.name 
      } 
    });
  };

  useEffect(() => {
    if ((selectedTrainer && !selectedPlanId) || showFinalConfirmation) {
      if (countdownInterval.current) window.clearInterval(countdownInterval.current);
      
      countdownInterval.current = window.setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            if (showFinalConfirmation) {
              handleNavigateToMembership();
            } else {
              handleDismiss();
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (countdownInterval.current) window.clearInterval(countdownInterval.current);
    }

    return () => {
      if (countdownInterval.current) window.clearInterval(countdownInterval.current);
    };
  }, [selectedTrainer, selectedPlanId, showFinalConfirmation]);

  const handlePlanSelect = (planId: string) => {
    setSelectedPlanId(planId);
  };

  const selectedPlan = PLANS.find(p => p.id === selectedPlanId);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* FINAL PROTOCOL CONFIRMATION POPUP */}
      {showFinalConfirmation && selectedTrainer && selectedPlan && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-2xl animate-in fade-in duration-500"></div>
          <div className="relative w-full max-w-lg bg-slate-900 rounded-[3rem] border border-accent/30 p-12 text-center shadow-[0_0_150px_rgba(163,230,53,0.25)] animate-in zoom-in slide-in-from-bottom-12 duration-500 overflow-hidden">
             {/* Pulse ring background */}
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(163,230,53,0.05)_0%,_transparent_70%)] animate-pulse"></div>
             
             <div className="relative z-10">
                <div className="w-24 h-24 bg-accent text-primary rounded-[2rem] flex items-center justify-center text-4xl mx-auto mb-8 shadow-[0_0_50px_rgba(163,230,53,0.4)] animate-bounce">
                  <i className="fa-solid fa-shield-halved"></i>
                </div>

                <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.25em] mb-8">
                  Protocol Locked ({countdown}s)
                </div>

                <h2 className="font-oswald text-4xl font-bold text-white uppercase mb-8 tracking-tighter">
                  YOU SELECTED THE <span className="text-accent italic">{selectedPlan.name}</span>
                </h2>

                <div className="bg-slate-950 p-6 rounded-3xl border border-white/5 space-y-4 mb-10 text-left">
                   <div className="flex justify-between items-center border-b border-white/5 pb-3">
                      <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Lead Architect</span>
                      <span className="text-sm text-white font-bold">{selectedTrainer.name}</span>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Monthly Investment</span>
                      <span className="text-xl text-accent font-oswald font-bold">NPR {selectedPlan.price}</span>
                   </div>
                </div>

                <div className="flex flex-col gap-4">
                  <button 
                    onClick={handleNavigateToMembership}
                    className="w-full bg-accent text-primary py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-accent/20 hover:scale-[1.05] transition-all"
                  >
                    Confirm & Proceed
                  </button>
                  <button 
                    onClick={() => setShowFinalConfirmation(false)}
                    className="w-full bg-white/5 text-gray-500 py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:text-white transition-all"
                  >
                    Back to Selection
                  </button>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* TRAINER & PLAN SELECTION POPUP */}
      {selectedTrainer && !showFinalConfirmation && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8 overflow-y-auto">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl animate-in fade-in duration-300" onClick={handleDismiss}></div>
          <div className="relative w-full max-w-2xl bg-slate-900 rounded-[3rem] border border-accent/20 p-8 md:p-12 shadow-[0_0_100px_rgba(163,230,53,0.15)] animate-in zoom-in duration-300 max-h-full overflow-y-auto">
            {!selectedPlanId && (
              <div className="absolute top-0 left-0 h-1 bg-accent/20 w-full overflow-hidden rounded-t-full">
                <div 
                  className="h-full bg-accent transition-all duration-1000 ease-linear"
                  style={{ width: `${(countdown / 10) * 100}%` }}
                ></div>
              </div>
            )}

            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left mb-10">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-accent shadow-2xl flex-shrink-0">
                <img src={selectedTrainer.image} alt={selectedTrainer.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow">
                <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] mb-4">
                  <i className="fa-solid fa-circle-check"></i>
                  Selection Initialized {!selectedPlanId && `(${countdown}s)`}
                </div>
                <h2 className="font-oswald text-3xl md:text-4xl font-bold text-white uppercase tracking-tighter">
                  YOU CHOSE <span className="text-accent italic">{selectedTrainer.name}</span>
                </h2>
                <p className="text-gray-400 text-sm mt-2">To complete your tactical alliance, select a membership protocol below.</p>
              </div>
            </div>
            
            <div className="mb-10">
              <h3 className="text-white font-oswald text-lg font-bold uppercase tracking-widest mb-6 border-l-4 border-accent pl-4">Choose Your Plan</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PLANS.map((plan) => (
                  <button 
                    key={plan.id}
                    onClick={() => handlePlanSelect(plan.id)}
                    className={`relative p-5 rounded-2xl border transition-all text-left flex flex-col justify-between group/plan ${
                      selectedPlanId === plan.id 
                        ? 'bg-accent/10 border-accent shadow-lg shadow-accent/10' 
                        : 'bg-slate-950 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className={`text-[10px] font-black uppercase tracking-widest ${selectedPlanId === plan.id ? 'text-accent' : 'text-gray-500'}`}>
                          {plan.name}
                        </span>
                        {selectedPlanId === plan.id && <i className="fa-solid fa-circle-check text-accent animate-in zoom-in"></i>}
                      </div>
                      <div className="flex items-baseline gap-1 mb-4">
                        <span className="text-white font-oswald text-xl font-bold">NPR {plan.price}</span>
                        <span className="text-gray-600 text-[10px] font-bold uppercase">/ mo</span>
                      </div>
                    </div>
                    <ul className="space-y-1">
                      {plan.features.slice(0, 2).map((f, i) => (
                        <li key={i} className="text-[9px] text-gray-500 flex items-center gap-2">
                          <i className="fa-solid fa-check text-accent/50"></i>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                disabled={!selectedPlanId}
                onClick={finalizeSelection}
                className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all ${
                  selectedPlanId 
                    ? 'bg-accent text-primary shadow-xl shadow-accent/20 hover:scale-[1.02]' 
                    : 'bg-white/5 text-gray-600 cursor-not-allowed border border-white/5'
                }`}
              >
                Finalize Protocol {selectedPlanId && `(NPR ${selectedPlan?.price})`}
              </button>
              <button 
                onClick={handleDismiss}
                className="w-full bg-white/5 text-gray-400 py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:text-white transition-all"
              >
                Cancel Selection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Page Header */}
      <section className="py-20 bg-slate-900 border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="font-oswald text-5xl md:text-6xl font-bold uppercase text-white mb-6 tracking-tighter">
            Meet Our <span className="text-accent italic">Elite</span> Team
          </h1>
          <p className="text-gray-400 uppercase tracking-[0.3em] font-bold text-xs">Transforming Lives in Kathmandu</p>
        </div>
      </section>

      {/* Trainers Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 group/list">
          {TRAINERS.map((trainer) => (
            <TrainerCard 
              key={trainer.id}
              trainer={trainer}
              isExpanded={expandedId === trainer.id}
              onToggle={() => handleToggle(trainer.id)}
              isAnyExpanded={expandedId !== null}
              onChoose={handleChooseTrainer}
            />
          ))}
        </div>
        
        {/* Recruitment CTA */}
        <div className="mt-32 relative group">
          <div className="absolute inset-0 bg-accent blur-[100px] opacity-5 group-hover:opacity-10 transition-opacity"></div>
          <div className="bg-slate-900 p-12 rounded-[3rem] border border-white/10 text-center relative z-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <h2 className="font-oswald text-4xl font-bold text-white uppercase mb-4">Join the <span className="text-accent">Himalayan</span> Family</h2>
            <p className="text-gray-400 mb-10 max-w-xl mx-auto text-lg">
              Are you a certified fitness expert looking to make an impact? We're always looking for passion.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="mailto:himalayanfitnesshub@gmail.com" className="bg-accent text-primary px-12 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white hover:scale-105 transition-all shadow-xl shadow-accent/20">
                Apply as a Coach
              </a>
              <Link to="/contact" className="text-white hover:text-accent font-bold uppercase tracking-widest text-sm transition-colors">
                Contact Management
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Trainers;
