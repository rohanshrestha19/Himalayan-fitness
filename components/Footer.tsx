
import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-gray-400 py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <span className="text-accent text-3xl">
                <i className="fa-solid fa-mountain-sun"></i>
              </span>
              <span className="font-oswald text-2xl font-bold text-white uppercase">
                Himalayan <span className="text-accent">Fitness</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Your journey to strength, confidence, and a healthier lifestyle starts here in the heart of Kathmandu, Nepal. Join our community-driven gym today.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent transition-colors"><i className="fa-brands fa-facebook-f text-xl"></i></a>
              <a href="#" className="hover:text-accent transition-colors"><i className="fa-brands fa-instagram text-xl"></i></a>
              <a href="#" className="hover:text-accent transition-colors"><i className="fa-brands fa-tiktok text-xl"></i></a>
              <a href="#" className="hover:text-accent transition-colors"><i className="fa-brands fa-youtube text-xl"></i></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-oswald text-lg uppercase mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-sm hover:text-accent transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-oswald text-lg uppercase mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <i className="fa-solid fa-location-dot mt-1 text-accent"></i>
                <span>Thamel, Kathmandu<br />Nepal</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fa-solid fa-phone text-accent"></i>
                <span>+977-9800000000</span>
              </li>
              <li className="flex items-center gap-3">
                <i className="fa-solid fa-envelope text-accent"></i>
                <span>himalayanfitnesshub@gmail.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-oswald text-lg uppercase mb-6">Hours</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between">
                <span>Mon - Sat:</span>
                <span className="text-white font-semibold">5:00 AM - 9:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span className="text-accent">Closed</span>
              </li>
              <li className="mt-6">
                <div className="bg-slate-900 p-4 rounded-lg border border-white/5">
                  <p className="text-xs text-center">Sign up for our newsletter to get training tips and offers.</p>
                  <div className="mt-2 flex">
                    <input type="email" placeholder="Email" className="bg-slate-800 text-white px-3 py-2 text-xs rounded-l w-full border-none focus:ring-1 focus:ring-accent" />
                    <button className="bg-accent text-primary px-3 py-2 text-xs font-bold rounded-r">GO</button>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Himalayan Fitness Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
