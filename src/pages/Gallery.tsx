import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { supabase } from '../lib/supabase';


export default function Gallery() {
  const [selectedEvent, setSelectedEvent] = useState<any | null>(null);
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    if (!selectedEvent) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelectedEvent(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedEvent]);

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
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setSelectedEvent(event))}
            role="button"
            tabIndex={0}
            aria-label={`Open ${event.title}`}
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
            role="dialog"
            aria-modal="true"
            aria-label={selectedEvent.title}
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
                aria-label="Close"
                autoFocus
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
