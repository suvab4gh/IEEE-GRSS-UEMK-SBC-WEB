import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Linkedin, Mail } from 'lucide-react';
import { supabase } from '../lib/supabase';


export default function Team() {
  const [teamCategories, setTeamCategories] = useState<any[]>([]);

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
              image: member.image,
              email: member.email,
              linkedin: member.linkedin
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
                  key={member.id ?? member.name}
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
                      {member.linkedin && (
                      <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-cyan hover:text-black text-white flex items-center justify-center backdrop-blur-md transition-colors">
                        <Linkedin className="w-4 h-4" />
                      </a>
                      )}
                      {member.email && (
                      <a href={`mailto:${member.email}`} className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-cyan hover:text-black text-white flex items-center justify-center backdrop-blur-md transition-colors">
                        <Mail className="w-4 h-4" />
                      </a>
                      )}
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
