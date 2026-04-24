import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Award } from 'lucide-react';
import { supabase } from '../lib/supabase';

const IconMap: Record<string, any> = { Award, MapPin, Calendar };

const defaultTimelineEvents = [
  {
    id: 1,
    date: "Mars 2024",
    title: "UEMGREEN Symposium 2024",
    desc: "Our flagship event focusing on green tech. Over 500 attendees from across the region.",
    icon: 'Award',
    align: "left"
  },
  {
    id: 2,
    date: "February 2024",
    title: "GIS Mapping Masterclass",
    desc: "A rigorous 2-day hands-on workshop led by industry experts from leading spatial data firms.",
    icon: 'MapPin',
    align: "right"
  },
  {
    id: 3,
    date: "January 2024",
    title: "Chapter Orientation",
    desc: "Welcoming the new batch of enthusiasts to the IEEE GRSS UEMK family.",
    icon: 'Calendar',
    align: "left"
  },
  {
    id: 4,
    date: "November 2023",
    title: "HackEarth - Climate Hackathon",
    desc: "Students built innovative software utilizing real-time satellite APIs.",
    icon: 'Award',
    align: "right"
  },
  {
    id: 5,
    date: "August 2023",
    title: "Chapter Foundation",
    desc: "The official inauguration of the GRSS student branch chapter at UEM Kolkata.",
    icon: 'MapPin',
    align: "left"
  }
];

export default function Timeline() {
  const [timelineEvents, setTimelineEvents] = useState<any[]>(defaultTimelineEvents);

  useEffect(() => {
    if (supabase) {
      const fetchTimeline = async () => {
        const { data } = await supabase.from('timeline_events').select('*').order('created_at', { ascending: false });
        if (data && data.length > 0) {
          setTimelineEvents(data);
        }
      };
      fetchTimeline();
    }
  }, []);
  return (
    <div className="pt-20 pb-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-semibold mb-4 text-white">Our Journey</h1>
        <p className="text-slate-400 font-light max-w-2xl mx-auto">
          A track record of continuous learning, professional development, and community impact.
        </p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Central Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />

        <div className="space-y-12 md:space-y-24">
          {timelineEvents.map((item, index) => {
            const IconComponent = IconMap[item.icon] || MapPin;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center justify-center gap-8 ${
                  item.align === 'right' ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content Panel */}
                <div className={`w-full md:w-5/12 ${item.align === 'left' ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="glass-card p-6 md:p-8 hover:border-brand-cyan/30 transition-colors">
                    <span className="text-brand-cyan text-xs font-semibold tracking-wider uppercase mb-2 inline-block">
                      {item.date}
                    </span>
                    <h3 className="text-xl font-medium text-white mb-3">{item.title}</h3>
                    <p className="text-slate-400 font-light text-sm">{item.desc}</p>
                  </div>
                </div>

                {/* Center Node */}
                <div className="hidden md:flex flex-shrink-0 w-12 h-12 rounded-full border border-white/20 bg-[#0a0f1d] items-center justify-center relative z-10 text-slate-300 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                  <IconComponent className="w-5 h-5 text-brand-cyan" />
                </div>

                {/* Empty Space for balancing */}
                <div className="w-full md:w-5/12 hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
