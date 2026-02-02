
import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../constants';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Interior', 'Training', 'Equipment'];

  const filteredItems = filter === 'All' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === filter);

  const instagramPosts = [
    { id: 1, img: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=400", likes: "1.2k" },
    { id: 2, img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400", likes: "850" },
    { id: 3, img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=400", likes: "2.4k" },
    { id: 4, img: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=400", likes: "940" },
    { id: 5, img: "https://images.unsplash.com/photo-1521805103424-d8f9433284b1?q=80&w=400", likes: "1.1k" },
    { id: 6, img: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?q=80&w=400", likes: "3.1k" },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="py-20 bg-slate-900 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-oswald text-5xl md:text-6xl font-bold uppercase text-white mb-6">Our Gym in Action</h1>
          <p className="text-accent uppercase tracking-widest font-semibold">Visualizing Excellence</p>
        </div>
      </section>

      {/* Main Gallery */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${
                filter === cat 
                  ? 'bg-accent text-primary' 
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div key={item.id} className="group relative aspect-square rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in duration-300">
              <img 
                src={item.url} 
                alt={item.category} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex items-end">
                <span className="bg-accent text-primary text-xs font-bold uppercase px-3 py-1 rounded-full">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="py-24 bg-slate-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <i className="fa-brands fa-instagram text-4xl text-accent mb-4"></i>
            <h2 className="font-oswald text-4xl font-bold uppercase text-white mb-2">Social Feed</h2>
            <p className="text-gray-400">Follow us <span className="text-accent font-bold">@HimalayanFitnessHub</span> for daily motivation</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {instagramPosts.map((post) => (
              <a 
                key={post.id} 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="relative aspect-square group overflow-hidden"
              >
                <img src={post.img} alt="Instagram post" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-bold text-sm">
                  <i className="fa-solid fa-heart"></i>
                  {post.likes}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="font-oswald text-2xl font-bold text-white uppercase mb-6 italic">"A journey of a thousand miles begins with a single step... or a single rep."</h3>
          <p className="text-gray-500">Visit us in Thamel and become part of our growing gallery of success stories.</p>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
