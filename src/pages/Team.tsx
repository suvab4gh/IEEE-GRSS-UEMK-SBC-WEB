import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Linkedin, Mail } from 'lucide-react';
import { supabase } from '../lib/supabase';

const defaultTeamCategories = [
  {
    title: "Faculty Coordinators",
    members: [
      {
        name: "Dr. Jane Doe",
        role: "Branch Counselor",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop"
      },
      {
        name: "Prof. John Smith",
        role: "Chapter Advisor",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop"
      }
    ]
  },
  {
    title: "Core Team",
    members: [
      {
        name: "Alex Johnson",
        role: "Chairperson",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop"
      },
      {
        name: "Sarah Williams",
        role: "Vice Chairperson",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
      },
      {
        name: "Michael Chen",
        role: "Secretary",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
      },
      {
        name: "Emily Davis",
        role: "Webmaster",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
      }
    ]
  }
];

export default function Team() {
  const [teamCategories, setTeamCategories] = useState(defaultTeamCategories);

  useEffect(() => {
    if (supabase) {
      const fetchTeam = async () => {
        const { data } = await supabase.from('team_members').select('*').order('created_at', { ascending: true });
        if (data && data.length > 0) {
          // Group by category
          const grouped = data.reduce((acc: any, member: any) => {
            if (!acc[member.category]) acc[member.category] = [];
            acc[member.category].push({
              name: member.name,
              role: member.role,
              image: member.image
            });
            return acc;
          }, {});

          const newCategories = Object.keys(grouped).map(title => ({
            title,
            members: grouped[title]
          }));
          
          // Only overwrite if we actually got rows parsed
          if (newCategories.length > 0) {
            setTeamCategories(newCategories);
          }
        }
      };
      fetchTeam();
    }
  }, []);
  return (
    <div className="pt-20 pb-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-semibold mb-4 text-white">Meet the Team</h1>
        <p className="text-slate-400 font-light max-w-2xl mx-auto">
          The passionate individuals driving the IEEE GRSS UEMK chapter forward.
        </p>
      </div>

      <div className="space-y-24">
        {teamCategories.map((category, catIndex) => (
          <div key={category.title}>
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-2xl font-display font-medium text-white">{category.title}</h2>
              <div className="h-px bg-white/10 flex-1" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {category.members.map((member, idx) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card overflow-hidden group"
                >
                  <div className="aspect-[4/5] overflow-hidden relative">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-3">
                      <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-cyan hover:text-black text-white flex items-center justify-center backdrop-blur-md transition-colors">
                        <Linkedin className="w-4 h-4" />
                      </a>
                      <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-cyan hover:text-black text-white flex items-center justify-center backdrop-blur-md transition-colors">
                        <Mail className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="text-lg font-medium text-white">{member.name}</h3>
                    <p className="text-brand-cyan text-sm font-light mt-1">{member.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
