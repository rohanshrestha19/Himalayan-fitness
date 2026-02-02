
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROGRAMS, GALLERY_ITEMS } from '../constants';
import AppointmentForm from '../components/AppointmentForm';

const Home: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('Book Your Free Trial');

  const openTrialModal = () => {
    setModalTitle('Book Your Free Trial');
    setIsModalOpen(true);
  };

  const openJoinModal = () => {
    setModalTitle('Join Himalayan Fitness');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="animate-in fade-in duration-700 relative">
      {/* Conversion Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
          <div 
            className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={closeModal}
          ></div>
          <div className="relative w-full max-w-2xl animate-in zoom-in slide-in-from-bottom-8 duration-300">
            <button 
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white/70 hover:text-white flex items-center gap-2 uppercase text-xs font-bold tracking-widest transition-colors"
            >
              <i className="fa-solid fa-xmark text-xl"></i>
              Close
            </button>
            <AppointmentForm 
              title={modalTitle}
              subtitle="Fill in your details and start your transformation with a specialized coaching session."
              onSuccess={() => {
                setTimeout(closeModal, 2500);
              }}
            />
          </div>
        </div>
      )}

      {/* Hero Section with Video Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            poster="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920"
            className="w-full h-full object-cover"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-man-working-out-in-the-gym-23254-large.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-[1px]"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="font-oswald text-4xl sm:text-6xl md:text-8xl font-bold text-white mb-6 leading-none uppercase tracking-tighter">
            Train <span className="text-accent italic">Strong</span>. Live <span className="text-brandBlue">Healthy</span>.
            <br />
            <span className="text-2xl sm:text-4xl md:text-5xl block mt-2 font-normal text-white/90">Himalayan Fitness Hub</span>
          </h1>
          <p className="text-gray-300 text-base sm:text-lg md:text-xl mb-10 max-w-3xl mx-auto font-light leading-relaxed">
            Your journey to strength, confidence, and a healthier lifestyle starts here in Nepal. Experience world-class coaching in the heart of the Himalayas.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={openJoinModal}
              className="w-full sm:w-auto bg-accent text-primary px-10 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-white hover:scale-105 transition-all duration-300 shadow-xl shadow-accent/20"
            >
              Join Now
            </button>
            <button 
              onClick={openTrialModal}
              className="w-full sm:w-auto border-2 border-white/30 text-white px-10 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-white hover:text-primary hover:border-white transition-all duration-300"
            >
              Book Free Trial
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2">
          <span className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-bold">Scroll</span>
          <i className="fa-solid fa-chevron-down text-accent text-xl"></i>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-oswald text-4xl font-bold uppercase mb-4 text-white">Why Choose Us</h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-16"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: 'fa-dumbbell', title: 'Modern Equipment', desc: 'Latest machines & free weights from top international brands.' },
              { icon: 'fa-user-tie', title: 'Certified Trainers', desc: 'Experienced & friendly Nepali trainers focused on your success.' },
              { icon: 'fa-clock', title: 'Flexible Timings', desc: 'Morning & evening slots from 5 AM to 9 PM to suit your busy life.' }
            ].map((item, i) => (
              <div key={i} className="group p-8 glass-card rounded-2xl hover:border-accent/50 transition-all duration-300">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-accent transition-all duration-300">
                  <i className={`fa-solid ${item.icon} text-3xl text-accent group-hover:text-primary`}></i>
                </div>
                <h3 className="text-xl font-bold mb-4 text-white uppercase">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Section */}
      <section id="appointment" className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 skew-x-12 translate-x-32"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-accent uppercase tracking-[0.3em] font-bold text-xs">Ready to begin?</span>
              <h2 className="font-oswald text-5xl font-bold uppercase text-white mt-4 mb-8 leading-tight">Book your <span className="text-accent">First Session</span> for Free</h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Step into Himalayan Fitness Hub and experience our world-class atmosphere. No commitments, just results. Meet our trainers, try our equipment, and see if we're the right fit for you.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-white">
                  <div className="w-10 h-10 rounded-full bg-brandBlue/20 flex items-center justify-center text-brandBlue">
                    <i className="fa-solid fa-check"></i>
                  </div>
                  <span className="font-semibold">60-Min Training Session</span>
                </div>
                <div className="flex items-center gap-4 text-white">
                  <div className="w-10 h-10 rounded-full bg-brandBlue/20 flex items-center justify-center text-brandBlue">
                    <i className="fa-solid fa-check"></i>
                  </div>
                  <span className="font-semibold">Body Composition Analysis</span>
                </div>
                <div className="flex items-center gap-4 text-white">
                  <div className="w-10 h-10 rounded-full bg-brandBlue/20 flex items-center justify-center text-brandBlue">
                    <i className="fa-solid fa-check"></i>
                  </div>
                  <span className="font-semibold">Personal Health Consultation</span>
                </div>
              </div>
            </div>
            <div>
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="font-oswald text-4xl font-bold uppercase text-white">Quick Gallery Preview</h2>
              <p className="text-gray-400 mt-2">See what it's like inside the Hub</p>
            </div>
            <Link to="/gallery" className="text-accent uppercase font-bold text-sm border-b-2 border-accent hover:text-white hover:border-white transition-all">
              View Full Gallery
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {GALLERY_ITEMS.slice(0, 4).map((item) => (
              <div key={item.id} className="relative aspect-square overflow-hidden rounded-xl group">
                <img src={item.url} alt="Gym" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-all"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Highlight */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <h2 className="font-oswald text-4xl font-bold uppercase mb-6 text-white leading-tight">Find us in the heart of <span className="text-accent">Kathmandu</span></h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Located at Thamel, easy access from all parts of the city with dedicated parking facilities for our members. Join the hub today!
            </p>
            <div className="space-y-4 mb-10 text-gray-400">
              <div className="flex items-center gap-3">
                <i className="fa-solid fa-location-dot text-accent"></i>
                <span>Thamel, Kathmandu, Nepal</span>
              </div>
              <div className="flex items-center gap-3">
                <i className="fa-solid fa-square-parking text-accent"></i>
                <span>Free Parking for Members</span>
              </div>
            </div>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-brandBlue text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-brandBlue/80 transition-all">
              <i className="fa-solid fa-map-location-dot"></i>
              Find Us
            </Link>
          </div>
          <div className="relative">
             <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-800">
               <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200" alt="Location" className="w-full h-full object-cover" />
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-oswald text-4xl font-bold uppercase mb-16 text-white">What Our Members Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Kushal Sharma', text: 'The best gym environment in Kathmandu. The trainers actually care about your progress.', rating: 5 },
              { name: 'Priya Shrestha', text: 'Clean equipment and very professional atmosphere. Love the yoga sessions here!', rating: 5 },
              { name: 'Sameer KC', text: 'Joined 3 months ago for weight loss and already lost 10kg thanks to Arjun coach.', rating: 4 }
            ].map((t, i) => (
              <div key={i} className="bg-slate-900 p-8 rounded-2xl border border-white/5 relative">
                <div className="flex text-accent mb-4 justify-center">
                  {[...Array(5)].map((_, idx) => (
                    <i key={idx} className={`fa-solid fa-star ${idx >= t.rating ? 'text-gray-700' : ''}`}></i>
                  ))}
                </div>
                <p className="text-gray-300 italic mb-6">"{t.text}"</p>
                <h4 className="text-white font-bold">{t.name}</h4>
                <p className="text-xs text-accent uppercase tracking-widest mt-1">Verified Member</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Philosophy Section - New */}
      <section className="py-32 bg-slate-900 border-t border-white/5 relative overflow-hidden">
        {/* Background Decorative Element */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,_rgba(163,230,53,0.1)_0%,_transparent_50%)]"></div>
          <i className="fa-solid fa-mountain text-[40rem] absolute -bottom-48 -left-48 text-white/5"></i>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="text-accent uppercase tracking-[0.4em] font-bold text-xs">The Mindset</span>
            <h2 className="font-oswald text-5xl md:text-6xl font-bold uppercase text-white mt-4 tracking-tighter">Our <span className="text-accent italic">Philosophy</span></h2>
            <div className="w-24 h-1.5 bg-accent mx-auto mt-6 rounded-full shadow-[0_0_10px_rgba(163,230,53,0.5)]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            <div className="group space-y-6 p-8 rounded-[2rem] bg-slate-950/40 border border-white/5 hover:border-accent/40 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
              <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-500 shadow-xl">
                <i className="fa-solid fa-brain text-2xl"></i>
              </div>
              <h3 className="font-oswald text-2xl font-bold text-white uppercase tracking-tight">Mind Over Muscle</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                We believe true strength starts in the mind. Our training methods don't just build physique; they forge mental resilience (Dhirya) that helps you conquer life's daily challenges beyond the gym.
              </p>
            </div>

            <div className="group space-y-6 p-8 rounded-[2rem] bg-slate-950/40 border border-white/5 hover:border-brandBlue/40 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] md:-translate-y-8">
              <div className="w-14 h-14 bg-brandBlue/10 rounded-2xl flex items-center justify-center text-brandBlue group-hover:bg-brandBlue group-hover:text-white transition-all duration-500 shadow-xl">
                <i className="fa-solid fa-mountain-sun text-2xl"></i>
              </div>
              <h3 className="font-oswald text-2xl font-bold text-white uppercase tracking-tight">The High Altitude Standard</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Like the peaks of Nepal, we aim high. We push our members to find their summit—whether that's a new personal record or simply a healthier heart. We settle for nothing less than excellence.
              </p>
            </div>

            <div className="group space-y-6 p-8 rounded-[2rem] bg-slate-950/40 border border-white/5 hover:border-accent/40 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
              <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-500 shadow-xl">
                <i className="fa-solid fa-heart-pulse text-2xl"></i>
              </div>
              <h3 className="font-oswald text-2xl font-bold text-white uppercase tracking-tight">Sustainable Strength</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Fitness isn't a 12-week challenge; it's a life-long journey. We focus on functional health and sustainable habits that ensure you're as strong and active at 80 as you are today.
              </p>
            </div>
          </div>

          <div className="mt-20 pt-16 border-t border-white/5 text-center">
            <p className="font-oswald text-white/40 uppercase tracking-[0.5em] text-[10px] font-black">Building a Stronger Nepal, One Rep at a Time</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
