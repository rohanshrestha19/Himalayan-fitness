
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <section className="py-20 bg-slate-900 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-oswald text-5xl md:text-6xl font-bold uppercase text-white mb-6">About Us</h1>
          <p className="text-accent uppercase tracking-widest font-semibold">Our Journey, Your Transformation</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="mb-12">
              <h2 className="font-oswald text-3xl font-bold uppercase text-white mb-6 border-l-4 border-accent pl-4">Who We Are</h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                Himalayan Fitness Hub is a community-driven gym in Nepal focused on strength, discipline, and healthy living. We believe fitness is not just about muscles — it’s about mindset. Established with the vision of bringing world-class fitness facilities to Kathmandu, we've helped hundreds of individuals transform their lives.
              </p>
            </div>

            <div className="mb-12">
              <h2 className="font-oswald text-3xl font-bold uppercase text-white mb-6 border-l-4 border-accent pl-4">Our Mission</h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                To help people of all fitness levels achieve a healthier and more confident life through science-backed training, proper nutrition, and a supportive community.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Founded', val: '2018' },
                { label: 'Members', val: '500+' },
                { label: 'Trainers', val: '10+' },
                { label: 'Equipment', val: '50+' }
              ].map((stat, i) => (
                <div key={i} className="bg-slate-900 p-6 rounded-xl border border-white/5">
                  <div className="text-3xl font-bold text-accent mb-1">{stat.val}</div>
                  <div className="text-xs uppercase text-gray-500 tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800" 
                alt="Gym Interior" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-accent text-primary p-8 rounded-2xl hidden md:block max-w-[200px]">
              <p className="font-bold text-2xl uppercase font-oswald mb-2">6 Years</p>
              <p className="text-sm font-semibold">Of Excellence in Nepal's Fitness Scene</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech-Enabled Features Section */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brandBlue uppercase tracking-[0.4em] font-bold text-xs">The Himalayan Edge</span>
            <h2 className="font-oswald text-4xl md:text-5xl font-bold uppercase text-white mt-4">Premium <span className="text-brandBlue italic">Tech</span> Features</h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">We use modern technology to ensure your hard work results in measurable success.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-white/5 transition-all group">
              <div className="w-14 h-14 bg-brandBlue/10 rounded-2xl flex items-center justify-center text-brandBlue mb-6 group-hover:bg-brandBlue group-hover:text-white transition-all">
                <i className="fa-solid fa-chart-line text-2xl"></i>
              </div>
              <h3 className="text-white font-bold text-xl mb-3 uppercase font-oswald">Progress Reports</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Receive weekly digital summaries tracking your weight, strength gains, and attendance. Visual data helps you stay motivated.
              </p>
            </div>

            <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-white/5 transition-all group">
              <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-primary transition-all">
                <i className="fa-solid fa-comments text-2xl"></i>
              </div>
              <h3 className="text-white font-bold text-xl mb-3 uppercase font-oswald">Trainer Chat</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Direct WhatsApp integration for 24/7 access to your trainer. Ask about form, diet, or motivation anytime, anywhere.
              </p>
            </div>

            <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-white/5 transition-all group">
              <div className="w-14 h-14 bg-brandBlue/10 rounded-2xl flex items-center justify-center text-brandBlue mb-6 group-hover:bg-brandBlue group-hover:text-white transition-all">
                <i className="fa-solid fa-dna text-2xl"></i>
              </div>
              <h3 className="text-white font-bold text-xl mb-3 uppercase font-oswald">InBody Scan</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Advanced body composition analysis to track muscle mass vs fat percentage with medical-grade precision.
              </p>
            </div>

            <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-white/5 transition-all group">
              <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-primary transition-all">
                <i className="fa-solid fa-users-viewfinder text-2xl"></i>
              </div>
              <h3 className="text-white font-bold text-xl mb-3 uppercase font-oswald">Workshops</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Monthly exclusive seminars on powerlifting technique, yoga breathing, and holistic Nepali nutrition plans.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-oswald text-4xl font-bold uppercase text-center mb-16 text-white">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: 'Discipline', icon: 'fa-shield-halved', desc: 'Consistency over intensity. We help you build habits that last.' },
              { title: 'Consistency', icon: 'fa-repeat', desc: 'The secret to any transformation is showing up day after day.' },
              { title: 'Community', icon: 'fa-users', desc: 'You are never alone. Join a tribe that motivates and supports.' },
              { title: 'Health First', icon: 'fa-heartbeat', desc: 'Wellness over aesthetics. Longevity is our primary focus.' }
            ].map((v, i) => (
              <div key={i} className="bg-slate-800/50 p-8 rounded-2xl border border-white/5 text-center group hover:bg-accent transition-all duration-300">
                <i className="fa-solid fa-shield-halved text-4xl text-accent group-hover:text-primary mb-6"></i>
                <h3 className="text-xl font-bold text-white group-hover:text-primary uppercase mb-4">{v.title}</h3>
                <p className="text-gray-400 group-hover:text-primary/80 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
