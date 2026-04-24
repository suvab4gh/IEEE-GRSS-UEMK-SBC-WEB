import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AppEvent {
  id: string;
  title: string;
  date: string;
  status: 'upcoming' | 'past';
  image: string;
  desc: string;
}

export default function EventsPage() {
  const [events, setEvents] = useState<AppEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        if (!supabase) return;
        const { data, error } = await supabase
          .from('app_events')
          .select('*')
          .order('created_at', { ascending: false });
          
        if (error) {
          console.error('Error fetching events:', error);
          return;
        }
        setEvents(data || []);
      } catch (err) {
        console.error('Exception fetching events:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const upcomingEvents = events.filter(e => e.status === 'upcoming');
  const pastEvents = events.filter(e => e.status === 'past');
  const cancelledEvents = events.filter(e => e.status === 'cancelled');

  return (
    <div className="pt-20 pb-24">
      <div className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-display font-bold text-white mb-6 uppercase tracking-wider"
        >
          Events
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-400 max-w-2xl mx-auto text-lg"
        >
          Discover what will happen and explore what happened in our past activities.
        </motion.p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-8 h-8 text-brand-cyan animate-spin" />
        </div>
      ) : (
        <div className="space-y-24">
          {/* Upcoming Events Section */}
          <section>
            <div className="flex items-center gap-4 mb-10 border-b border-white/10 pb-4">
              <h2 className="text-3xl font-display font-semibold text-white">Upcoming Events</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-brand-cyan/50 to-transparent"></div>
            </div>
            
            {(upcomingEvents.length === 0 && cancelledEvents.length === 0) ? (
              <div className="glass-card p-10 text-center rounded-2xl">
                <p className="text-slate-400 text-lg">No upcoming events are currently scheduled. Stay tuned!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[...upcomingEvents, ...cancelledEvents].map((event, index) => (
                  <motion.div 
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`glass-card overflow-hidden group rounded-2xl flex flex-col ${event.status === 'cancelled' ? 'opacity-70 grayscale-[50%]' : ''}`}
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={event.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop"} 
                        alt={event.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                        <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ${
                          event.status === 'cancelled' ? 'bg-red-500/90 text-white' : 'bg-brand-cyan/90 text-brand-blue'
                        }`}>
                          {event.status === 'cancelled' ? 'Cancelled' : 'Upcoming'}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-2xl font-bold text-white mb-2 line-clamp-2">{event.title}</h3>
                      <div className="flex items-center gap-2 text-brand-cyan text-sm mb-4">
                        <Calendar className="w-4 h-4" />
                        <span>{event.date}</span>
                      </div>
                      <p className="text-slate-300 font-light leading-relaxed mb-6 flex-1 whitespace-pre-wrap">
                        {event.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </section>

          {/* Past Events Section */}
          <section>
            <div className="flex items-center gap-4 mb-10 border-b border-white/10 pb-4">
              <h2 className="text-3xl font-display font-semibold text-white">Past Events</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-emerald-500/50 to-transparent"></div>
            </div>
            
            {pastEvents.length === 0 ? (
              <div className="glass-card p-10 text-center rounded-2xl">
                <p className="text-slate-400 text-lg">No past events found.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {pastEvents.map((event, index) => (
                  <motion.div 
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="glass-card overflow-hidden group rounded-2xl flex flex-col grayscale-[30%] hover:grayscale-0 transition-all duration-500"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={event.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop"} 
                        alt={event.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                        <span className="px-3 py-1 bg-slate-800/90 text-slate-300 border border-slate-700/50 text-xs font-bold rounded-full uppercase tracking-wider">
                          Past
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-bold text-slate-200 mb-2 line-clamp-2">{event.title}</h3>
                      <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                        <Calendar className="w-4 h-4" />
                        <span>{event.date}</span>
                      </div>
                      <p className="text-slate-400 font-light leading-relaxed mb-6 flex-1 whitespace-pre-wrap text-sm">
                        {event.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
