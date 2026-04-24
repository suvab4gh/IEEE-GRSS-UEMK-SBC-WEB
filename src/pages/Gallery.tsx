import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { supabase } from '../lib/supabase';

const defaultEvents = [
  {
    id: 1,
    title: "UEMGREEN Symposium 2024",
    date: "Mars 15, 2024",
    desc: "Annual symposium on green technology and remote sensing applications for sustainable development.",
    image: "https://images.unsplash.com/photo-1541888048-97171ea7ceab?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "GIS Mapping Workshop",
    date: "Feb 20, 2024",
    desc: "Hands-on workshop covering fundamental concepts of Geographic Information Systems (GIS) mapping.",
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Satellite Imagery Analysis Seminar",
    date: "Jan 10, 2024",
    desc: "Expert talk by prominent researchers on interpreting modern satellite multispectral data.",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Climate Tech Hackathon",
    date: "Nov 05, 2023",
    desc: "A 48-hour challenge to build solutions addressing local climate change impacts using open data.",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "IEEE Day Celebration",
    date: "Oct 01, 2023",
    desc: "Gathering to celebrate the spirit of IEEE with networking, talks, and future project planning.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Drone Survey Field Trip",
    date: "Sep 15, 2023",
    desc: "Practical field experience for gathering elevation data using autonomous aerial vehicles.",
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=2040&auto=format&fit=crop"
  }
];

export default function Gallery() {
  const [selectedEvent, setSelectedEvent] = useState<any | null>(null);
  const [events, setEvents] = useState<any[]>(defaultEvents);

  useEffect(() => {
    if (supabase) {
      const fetchEvents = async () => {
        const { data } = await supabase.from('gallery_events').select('*').order('created_at', { ascending: false });
        if (data && data.length > 0) {
          setEvents(data);
        }
      };
      fetchEvents();
    }
  }, []);

  return (
    <div className="pt-20">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-display font-semibold mb-4 text-white">Event Gallery</h1>
        <p className="text-slate-400 font-light max-w-2xl">
          Visual glimpses into our workshops, seminars, and field activities. 
          We believe in learning through practical application.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-video bg-white/5"
            onClick={() => setSelectedEvent(event)}
          >
            <img 
              src={event.image} 
              alt={event.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
              <span className="text-brand-cyan text-xs font-semibold tracking-wider uppercase mb-1">{event.date}</span>
              <h3 className="text-white font-medium text-lg leading-tight">{event.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#0a0f1d] rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <button 
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/80 rounded-full flex items-center justify-center text-white transition-colors backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="aspect-[21/9] w-full">
                <img 
                  src={selectedEvent.image} 
                  alt={selectedEvent.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-8 md:p-10">
                <span className="text-brand-cyan text-sm font-semibold tracking-wider uppercase mb-2 inline-block">
                  {selectedEvent.date}
                </span>
                <h2 className="text-2xl md:text-3xl font-display font-semibold text-white mb-4">
                  {selectedEvent.title}
                </h2>
                <p className="text-slate-300 font-light leading-relaxed">
                  {selectedEvent.desc}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
