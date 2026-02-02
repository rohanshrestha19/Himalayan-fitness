
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="py-20 bg-slate-900 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-oswald text-5xl md:text-6xl font-bold uppercase text-white mb-6">Contact Us</h1>
          <p className="text-accent uppercase tracking-widest font-semibold">Start Your Journey Today</p>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <div>
            <h2 className="font-oswald text-4xl font-bold uppercase text-white mb-8">Get in Touch</h2>
            <p className="text-gray-400 text-lg mb-12">
              Have questions about our plans or want to book a trial session? Feel free to reach out to us via any of the following methods.
            </p>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <i className="fa-solid fa-location-dot text-2xl text-accent"></i>
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase text-sm mb-1">Address</h4>
                  <p className="text-gray-400">Thamel (near Garden of Dreams), Kathmandu, Nepal</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <i className="fa-solid fa-phone text-2xl text-accent"></i>
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase text-sm mb-1">Phone</h4>
                  <p className="text-gray-400">+977-9800000000</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <i className="fa-solid fa-envelope text-2xl text-accent"></i>
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase text-sm mb-1">Email</h4>
                  <p className="text-gray-400">himalayanfitnesshub@gmail.com</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <i className="fa-solid fa-clock text-2xl text-accent"></i>
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase text-sm mb-1">Opening Hours</h4>
                  <p className="text-gray-400">Mon - Sat: 5:00 AM – 9:00 PM<br />Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-slate-900 p-8 rounded-3xl border border-white/5 shadow-2xl">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 animate-in zoom-in">
                <div className="w-20 h-20 bg-brandGreen text-white rounded-full flex items-center justify-center mb-6">
                  <i className="fa-solid fa-check text-4xl"></i>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-gray-400">Thank you for reaching out. We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-2 tracking-widest">Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-slate-950 text-white rounded-xl px-4 py-3 border border-white/5 focus:ring-1 focus:ring-accent outline-none transition-all"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-2 tracking-widest">Phone</label>
                    <input 
                      required
                      type="tel" 
                      className="w-full bg-slate-950 text-white rounded-xl px-4 py-3 border border-white/5 focus:ring-1 focus:ring-accent outline-none transition-all"
                      placeholder="98XXXXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-2 tracking-widest">Email</label>
                  <input 
                    required
                    type="email" 
                    className="w-full bg-slate-950 text-white rounded-xl px-4 py-3 border border-white/5 focus:ring-1 focus:ring-accent outline-none transition-all"
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-2 tracking-widest">Message</label>
                  <textarea 
                    required
                    rows={5}
                    className="w-full bg-slate-950 text-white rounded-xl px-4 py-3 border border-white/5 focus:ring-1 focus:ring-accent outline-none transition-all resize-none"
                    placeholder="Tell us about your fitness goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-accent text-primary py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-white hover:scale-[1.02] transition-all"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Map Embed (Extra feature) */}
      <section className="h-[400px] w-full bg-slate-800 relative grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden">
        {/* Mock Map Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/20">
          <div className="text-center z-10">
            <i className="fa-solid fa-location-dot text-accent text-5xl mb-4"></i>
            <h3 className="font-oswald text-2xl text-white font-bold">HIMALAYAN FITNESS HUB</h3>
            <p className="text-gray-400">Kathmandu, Nepal</p>
          </div>
        </div>
        <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=2000" className="w-full h-full object-cover opacity-30" alt="Map View" />
      </section>
    </div>
  );
};

export default Contact;
