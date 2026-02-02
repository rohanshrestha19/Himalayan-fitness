
import React, { useState } from 'react';
import { PROGRAMS } from '../constants';
import { Program } from '../types';
import { Link } from 'react-router-dom';

const Programs: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 relative">
      <section className="py-20 bg-slate-900 border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/5 via-transparent to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="font-oswald text-5xl md:text-6xl font-bold uppercase text-white mb-6">Our Programs</h1>
          <p className="text-accent uppercase tracking-[0.3em] font-bold text-xs">Tailored Fitness for Every Goal</p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROGRAMS.map((program) => {
            const isExpanded = expandedId === program.id;
            return (
              <div 
                key={program.id} 
                className={`group flex flex-col glass-card rounded-[2.5rem] overflow-hidden border transition-all duration-500 ${
                  isExpanded 
                    ? 'border-accent shadow-[0_0_50px_rgba(163,230,53,0.15)] bg-slate-900 ring-1 ring-accent/20' 
                    : 'border-white/5 hover:border-accent/40 bg-slate-900/40'
                }`}
              >
                <div className="flex flex-col md:flex-row h-full">
                  {/* Image Part */}
                  <div className={`relative md:w-2/5 overflow-hidden transition-all duration-700 ${isExpanded ? 'h-64 md:h-auto' : 'h-48 md:h-full'}`}>
                    <img 
                      src={program.image} 
                      alt={program.title} 
                      loading="lazy"
                      className={`w-full h-full object-cover transition-all duration-700 block ${isExpanded ? 'scale-110' : 'group-hover:scale-110'}`}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=60&w=800';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60"></div>
                    <div className="absolute top-6 left-6 bg-accent text-primary w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg z-10">
                      <i className={`fa-solid ${program.icon} text-xl`}></i>
                    </div>
                  </div>

                  {/* Content Part */}
                  <div className="p-8 md:w-3/5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                         <span className="text-accent text-[10px] font-black uppercase tracking-[0.2em]">{program.intensity} INTENSITY</span>
                         <div className="w-1 h-1 rounded-full bg-white/20"></div>
                         <span className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]">Student Favorite</span>
                      </div>
                      <h3 className="text-3xl font-bold text-white uppercase mb-4 font-oswald tracking-tight">{program.title}</h3>
                      <p className={`text-gray-400 text-sm leading-relaxed transition-all duration-500 ${isExpanded ? '' : 'line-clamp-2'}`}>
                        {program.description}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center gap-4">
                      <button 
                        onClick={() => toggleExpand(program.id)}
                        className={`inline-flex items-center gap-2 font-bold uppercase tracking-widest text-[10px] transition-all px-6 py-3 rounded-full border ${
                          isExpanded 
                            ? 'bg-white/10 text-white border-white/20' 
                            : 'text-accent border-accent/20 hover:bg-accent/10'
                        }`}
                      >
                        {isExpanded ? 'Show Less' : 'Learn More'}
                        <i className={`fa-solid ${isExpanded ? 'fa-chevron-up' : 'fa-arrow-right-long'} transition-transform duration-300`}></i>
                      </button>
                      
                      {!isExpanded && (
                         <Link 
                          to="/membership" 
                          className="bg-accent text-primary px-6 py-3 rounded-full font-bold uppercase tracking-widest text-[10px] hover:scale-105 transition-all shadow-lg shadow-accent/10"
                        >
                          Enroll Now
                        </Link>
                      )}
                    </div>
                  </div>
                </div>

                {/* Expandable Section */}
                <div 
                  className={`grid transition-all duration-700 ease-in-out border-t border-white/5 ${
                    isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-8 md:p-12 bg-slate-950/30">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Benefits List */}
                        <div>
                          <h4 className="text-white font-bold uppercase text-[10px] tracking-[0.3em] mb-6 flex items-center gap-2">
                             <span className="w-8 h-px bg-accent"></span>
                             Key Benefits
                          </h4>
                          <ul className="space-y-4">
                            {program.benefits?.map((benefit, idx) => (
                              <li key={idx} className="flex items-start gap-4 text-sm text-gray-400 group/item">
                                <div className="w-6 h-6 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover/item:bg-accent transition-colors">
                                  <i className="fa-solid fa-check text-[10px] text-accent group-hover/item:text-primary"></i>
                                </div>
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Audience and Action */}
                        <div className="space-y-8">
                          <div>
                            <h4 className="text-white font-bold uppercase text-[10px] tracking-[0.3em] mb-6 flex items-center gap-2">
                               <span className="w-8 h-px bg-brandBlue"></span>
                               Perfect For
                            </h4>
                            <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5 italic text-gray-400 text-sm leading-relaxed">
                               "{program.targetAudience}"
                            </div>
                          </div>

                          <div className="pt-6">
                            <Link 
                              to="/contact" 
                              className="w-full bg-accent text-primary py-4 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-white hover:scale-[1.02] transition-all shadow-xl shadow-accent/20"
                            >
                              Consult with Ram Thapa
                              <i className="fa-solid fa-calendar-check"></i>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          
          {/* Custom Program Card - Matching Aesthetic */}
          <div className="bg-accent/5 p-12 rounded-[2.5rem] border-2 border-dashed border-accent/20 flex flex-col justify-center items-center text-center group hover:bg-accent/10 transition-all duration-500">
            <div className="w-20 h-20 bg-accent/20 rounded-3xl flex items-center justify-center text-accent mb-8 group-hover:scale-110 group-hover:bg-accent group-hover:text-primary transition-all shadow-2xl">
              <i className="fa-solid fa-wand-magic-sparkles text-3xl"></i>
            </div>
            <h3 className="text-3xl font-bold text-white uppercase mb-4 font-oswald tracking-tight">Need a Custom <span className="text-accent italic">Blueprint</span>?</h3>
            <p className="text-gray-400 mb-10 max-w-sm leading-relaxed">
              Every student body is different. If our standard programs don't align with your vision, we'll build a custom protocol just for you.
            </p>
            <Link 
              to="/contact" 
              className="bg-white text-primary px-12 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:bg-accent hover:scale-105 transition-all shadow-xl"
            >
              Get Custom Plan
            </Link>
          </div>
        </div>
      </section>

      {/* Motivational Divider */}
      <section className="py-24 bg-slate-950">
         <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="flex justify-center gap-2 mb-8">
               {[...Array(3)].map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-accent opacity-20"></div>
               ))}
            </div>
            <h2 className="font-oswald text-3xl md:text-5xl font-bold text-white/10 uppercase tracking-[0.2em]">
               No Excuses. Only <span className="text-white/20">Results</span>.
            </h2>
         </div>
      </section>
    </div>
  );
};

export default Programs;
