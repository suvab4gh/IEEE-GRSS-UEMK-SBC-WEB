import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { LogOut, Trash2, Plus, Database } from 'lucide-react';

type Tab = 'timeline' | 'events' | 'gallery' | 'team' | 'messages' | 'setup';

export default function Admin() {
  const [session, setSession] = useState<any>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [activeTab, setActiveTab] = useState<Tab>('timeline');
  const [items, setItems] = useState<any[]>([]);
  const [fetching, setFetching] = useState(false);

  // Form State
  const [formData, setFormData] = useState<any>({});

  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

  // Check auth state
  useEffect(() => {
    if (!supabase) return;
    
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Clear message after 5 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    
    setLoading(true);
    setError('');
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const fetchData = async () => {
    if (!supabase) return;
    setFetching(true);
    let table = '';
    if (activeTab === 'timeline') table = 'timeline_events';
    if (activeTab === 'events') table = 'app_events';
    if (activeTab === 'gallery') table = 'gallery_events';
    if (activeTab === 'team') table = 'team_members';
    if (activeTab === 'messages') table = 'contact_messages';
    
    try {
      if (table) {
        const { data, error } = await supabase.from(table).select('*').order('created_at', { ascending: false });
        if (error) {
          console.error("Supabase error fetching data:", error);
        }
        setItems(data || []);
      }
    } catch (err) {
      console.error("Exception fetching data:", err);
      setItems([]);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (session && ['timeline', 'events', 'gallery', 'team', 'messages'].includes(activeTab)) {
      fetchData();
      setFormData({});
    }
  }, [activeTab, session]);

  const handleDelete = async (id: string) => {
    if (!supabase) return;
    let table = '';
    if (activeTab === 'timeline') table = 'timeline_events';
    if (activeTab === 'events') table = 'app_events';
    if (activeTab === 'gallery') table = 'gallery_events';
    if (activeTab === 'team') table = 'team_members';
    if (activeTab === 'messages') table = 'contact_messages';
    
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) {
      setMessage({ type: 'error', text: 'Error deleting item: ' + error.message });
    } else {
      setMessage({ type: 'success', text: 'Item deleted successfully.' });
      fetchData();
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    let table = '';
    if (activeTab === 'timeline') table = 'timeline_events';
    if (activeTab === 'events') table = 'app_events';
    if (activeTab === 'gallery') table = 'gallery_events';
    if (activeTab === 'team') table = 'team_members';
    if (!table) { setLoading(false); return; }

    const { error } = await supabase.from(table).insert([formData]);
    setLoading(false);
    if (error) {
      setMessage({ type: 'error', text: 'Error adding item: ' + error.message });
      return; // keep the form filled so nothing typed is lost
    }
    setMessage({ type: 'success', text: 'Item added successfully.' });
    setFormData({});
    fetchData();
  };

  const handleSeedData = async () => {
    if (!supabase) return;
    setLoading(true);

    const defaultTimelineEvents = [
      { title: "UEMGREEN Symposium 2024", date: "March 2024", desc: "Our flagship event focusing on green tech. Over 500 attendees from across the region.", icon: "Award", align: "left" },
      { title: "GIS Mapping Masterclass", date: "February 2024", desc: "A rigorous 2-day hands-on workshop led by industry experts from leading spatial data firms.", icon: "MapPin", align: "right" },
      { title: "Chapter Orientation", date: "January 2024", desc: "Welcoming the new batch of enthusiasts to the IEEE GRSS UEMK family.", icon: "Calendar", align: "left" },
      { title: "HackEarth - Climate Hackathon", date: "November 2023", desc: "Students built innovative software utilizing real-time satellite APIs.", icon: "Award", align: "right" }
    ];

    const defaultAppEvents = [
      { title: "Annual IEEE GRSS Conference 2025", date: "August 15, 2025", status: "upcoming", desc: "Join us for our biggest event of the year, bringing together industry experts and student chapters.", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop" },
      { title: "Satellite Data Processing Workshop", date: "May 10, 2025", status: "upcoming", desc: "A hands-on workshop covering data analysis techniques using the latest satellite imagery tools.", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop" },
      { title: "UEMGREEN Symposium 2024", date: "March 2024", status: "past", desc: "Our flagship event focusing on green tech. Over 500 attendees from across the region.", image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" }
    ];

    const defaultGalleryEvents = [
      { title: "UEMGREEN Symposium 2024", date: "March 15, 2024", desc: "Annual symposium on green technology and remote sensing applications.", image: "https://images.unsplash.com/photo-1541888048-97171ea7ceab?q=80&w=2070&auto=format&fit=crop" },
      { title: "GIS Mapping Workshop", date: "Feb 20, 2024", desc: "Hands-on workshop covering fundamental concepts of Geographic Information Systems (GIS) mapping.", image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" },
      { title: "Satellite Imagery Analysis", date: "Jan 10, 2024", desc: "Expert talk by prominent researchers on interpreting modern satellite multispectral data.", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2072&auto=format&fit=crop" }
    ];

    const defaultTeamMembers = [
      { name: "Dr. Jane Doe", role: "Branch Counselor", category: "Faculty Coordinators", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop", email: "jane.doe@example.com", linkedin: "https://linkedin.com/in/janedoe" },
      { name: "Prof. John Smith", role: "Chapter Advisor", category: "Faculty Coordinators", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop", email: "john.smith@example.com", linkedin: "https://linkedin.com/in/johnsmith" },
      { name: "Alex Johnson", role: "Chairperson", category: "Core Team", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop", email: "alex@example.com", linkedin: "https://linkedin.com/in/alexj" },
      { name: "Sarah Williams", role: "Vice Chairperson", category: "Core Team", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop", email: "sarah@example.com", linkedin: "https://linkedin.com/in/sarahw" },
      { name: "Michael Chen", role: "Secretary", category: "Core Team", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop", email: "michael@example.com", linkedin: "https://linkedin.com/in/michaelc" },
      { name: "Emily Davis", role: "Webmaster", category: "Core Team", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop", email: "emily@example.com", linkedin: "https://linkedin.com/in/emilyd" }
    ];

    try {
      const { error: error1 } = await supabase.from('timeline_events').insert(defaultTimelineEvents);
      if (error1) throw error1;
      const { error: error_events } = await supabase.from('app_events').insert(defaultAppEvents);
      if (error_events) throw error_events;
      const { error: error2 } = await supabase.from('gallery_events').insert(defaultGalleryEvents);
      if (error2) throw error2;
      const { error: error3 } = await supabase.from('team_members').insert(defaultTeamMembers);
      if (error3) throw error3;
      setMessage({ type: 'success', text: 'Seed data inserted successfully! Check the other tabs.' });
    } catch (err: any) {
      setMessage({ type: 'error', text: 'Error inserting seed data. Did you run the SQL script? Error: ' + err.message });
    }
    
    setLoading(false);
  };

  if (!supabase) {
    return <div className="text-white text-center mt-20">Supabase client not initialized. Check your credentials.</div>;
  }

  if (!session) {
    return (
      <div className="pt-32 pb-24 max-w-md mx-auto px-6">
        <div className="glass p-10 rounded-3xl">
          <h1 className="text-2xl font-display font-semibold mb-2 text-white">Admin Login</h1>
          <p className="text-slate-400 text-sm font-light mb-8">
            Sign in to manage the website content. <br/>
            <span className="text-brand-cyan text-xs">Note: You must create this user in your Supabase Dashboard &gt; Authentication.</span>
          </p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            {error && <div className="p-3 text-red-400 bg-red-400/10 border border-red-400/20 rounded-xl text-sm">{error}</div>}
            
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider font-semibold text-slate-400">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider font-semibold text-slate-400">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan"
                required
              />
            </div>
            
            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-brand-cyan text-brand-blue font-semibold rounded-xl hover:bg-brand-cyan/90 transition-colors disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 max-w-6xl mx-auto px-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-semibold text-white">Dashboard</h1>
          <p className="text-slate-400 text-sm font-light mt-1">Logged in as {session.user.email}</p>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-slate-300 transition-colors"
        >
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      <div className="flex gap-4 mb-4 overflow-x-auto pb-2">
        {(['timeline', 'events', 'gallery', 'team', 'messages', 'setup'] as Tab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 rounded-full text-sm font-medium capitalize transition-all whitespace-nowrap ${
              activeTab === tab 
                ? 'bg-brand-cyan text-brand-blue' 
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {tab === 'setup' ? <span className="flex items-center gap-2"><Database className="w-4 h-4" /> SQL Setup</span> : tab}
          </button>
        ))}
      </div>

      {message && (
        <div className={`mb-6 p-4 rounded-xl text-sm ${message.type === 'error' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
          {message.text}
        </div>
      )}

      {activeTab === 'setup' && (
        <div className="glass-card p-8">
          <h2 className="text-xl font-display font-medium text-white mb-4">Database Schema</h2>
          <p className="text-slate-400 text-sm mb-6">
            Run this SQL in your Supabase SQL Editor to create the required tables and security policies. 
            <strong>You only need to do this once.</strong>
          </p>
          <div className="bg-black/50 p-6 rounded-xl border border-white/10 overflow-x-auto relative group">
              <pre className="text-sm text-brand-cyan font-mono whitespace-pre-wrap">{`-- Create Timeline table
create table public.timeline_events (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  date text not null,
  "desc" text not null,
  icon text not null default 'MapPin',
  align text not null default 'left',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Gallery table
create table public.gallery_events (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  date text not null,
  "desc" text not null,
  image text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Team table
create table public.team_members (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  role text not null,
  image text not null,
  category text not null,
  email text,
  linkedin text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Note: Run the following in SQL Editor if table already exists:
-- alter table public.team_members add column if not exists email text;
-- alter table public.team_members add column if not exists linkedin text;

-- Create Contact Messages table
create table public.contact_messages (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table public.app_events (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  date text not null,
  status text not null default 'upcoming',
  image text not null,
  "desc" text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.timeline_events enable row level security;
alter table public.app_events enable row level security;
alter table public.gallery_events enable row level security;
alter table public.team_members enable row level security;
alter table public.contact_messages enable row level security;

-- Create policies (Allow everyone to read, but only authenticated users to insert/update/delete)
create policy "Allow public read-only access" on public.timeline_events for select using (true);
create policy "Allow auth users all access" on public.timeline_events for all using (auth.role() = 'authenticated');

create policy "Allow public read-only access" on public.app_events for select using (true);
create policy "Allow auth users all access" on public.app_events for all using (auth.role() = 'authenticated');

create policy "Allow public read-only access" on public.gallery_events for select using (true);
create policy "Allow auth users all access" on public.gallery_events for all using (auth.role() = 'authenticated');

create policy "Allow public read-only access" on public.team_members for select using (true);
create policy "Allow auth users all access" on public.team_members for all using (auth.role() = 'authenticated');

create policy "Allow public to insert messages" on public.contact_messages for insert with check (true);
create policy "Allow auth users to read messages" on public.contact_messages for select using (auth.role() = 'authenticated');
create policy "Allow auth users to delete messages" on public.contact_messages for delete using (auth.role() = 'authenticated');

-- Create storage bucket for images
insert into storage.buckets (id, name, public) 
values ('images', 'images', true)
on conflict (id) do nothing;

create policy "Allow public read access to images" on storage.objects for select using ( bucket_id = 'images' );
create policy "Allow auth users to insert images" on storage.objects for insert with check ( bucket_id = 'images' and auth.role() = 'authenticated' );
create policy "Allow auth users to update images" on storage.objects for update using ( bucket_id = 'images' and auth.role() = 'authenticated' );
create policy "Allow auth users to delete images" on storage.objects for delete using ( bucket_id = 'images' and auth.role() = 'authenticated' );
`}</pre>
          </div>
          
          <div className="mt-8 pt-8 border-t border-white/10">
            <h3 className="text-lg font-medium text-white mb-2">Seed Initial Data</h3>
            <p className="text-slate-400 text-sm mb-4">
              If your database tables are empty, you can populate them with the default website placeholders (faculty, core, gallery, and timeline events) by clicking this button. <strong>Make sure you run the SQL above first!</strong>
            </p>
            <button 
              onClick={handleSeedData}
              disabled={loading}
              className="px-6 py-3 bg-brand-green/20 text-brand-green border border-brand-green border-opacity-50 font-medium rounded-lg hover:bg-brand-green/30 transition-colors disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Seed Database'}
            </button>
          </div>
        </div>
      )}

      {['timeline', 'events', 'gallery', 'team', 'messages'].includes(activeTab) && (
        <div className={`grid grid-cols-1 ${activeTab === 'messages' ? '' : 'lg:grid-cols-3'} gap-8`}>
          <div className={activeTab === 'messages' ? 'col-span-1 space-y-4' : 'lg:col-span-2 space-y-4'}>
            <h2 className="text-xl font-display font-medium text-white mb-4 capitalize">Current {activeTab} Records</h2>
            
            {fetching ? (
              <div className="text-slate-400 p-8 glass-card text-center animate-pulse">Loading items...</div>
            ) : items.length === 0 ? (
              <div className="text-slate-400 p-8 glass-card text-center">No items found.</div>
            ) : (
              <div className="space-y-4">
                {items.map(item => (
                  <div key={item.id} className="glass-card p-6 flex justify-between items-start group hover:border-white/20">
                    <div>
                      <h3 className="text-lg font-medium text-white">
                        {item.title || item.name}
                        {item.status && (
                          <span className="ml-3 px-2 py-0.5 bg-brand-cyan/20 text-brand-cyan text-xs rounded-full uppercase tracking-wider font-bold">
                            {item.status}
                          </span>
                        )}
                      </h3>
                      {activeTab === 'messages' && (
                        <p className="text-sm font-semibold text-emerald-400 mt-1">{item.subject}</p>
                      )}
                      <p className="text-brand-cyan text-sm mt-1">{item.email || item.date || item.role || item.category || `ID: ${item.id}`}</p>
                      {item.desc && <p className="text-slate-400 text-sm mt-3 font-light leading-relaxed max-w-lg">{item.desc}</p>}
                      {item.message && <p className="text-slate-400 text-sm mt-3 font-light leading-relaxed max-w-3xl whitespace-pre-wrap">{item.message}</p>}
                      {item.url && <p className="text-slate-400 text-xs mt-3 font-mono break-all max-w-lg">{item.url}</p>}
                      {(item.image || item.url) && !item.message && (
                         <div className="mt-4 bg-white/10 rounded-lg p-2 inline-block">
                           <img src={item.image || item.url} alt={item.title || item.name} className="h-12 w-auto object-contain" />
                         </div>
                      )}
                    </div>
                    <button 
                      onClick={() => {
                          handleDelete(item.id);
                      }}
                      className={"text-red-400/50 hover:text-red-400 p-2 hover:bg-red-400/10 rounded-lg transition-colors"}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {activeTab !== 'messages' && (
          <div>
            <div className="glass-card p-8 sticky top-24">
              <h2 className="text-xl font-display font-medium text-white mb-6 capitalize">{`Add New ${activeTab === 'team' ? 'Member' : 'Event'}`}</h2>
              <form onSubmit={handleCreate} className="space-y-4">
                
                {activeTab === 'timeline' && (
                  <>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Title</label>
                      <input required type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Date (e.g. March 2024)</label>
                      <input required type="text" value={formData.date || ''} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Description</label>
                      <textarea required value={formData.desc || ''} onChange={e => setFormData({...formData, desc: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm min-h-[80px]" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Icon</label>
                      <select value={formData.icon || 'MapPin'} onChange={e => setFormData({...formData, icon: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm">
                        <option value="MapPin">MapPin</option>
                        <option value="Award">Award</option>
                        <option value="Calendar">Calendar</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Alignment</label>
                      <select value={formData.align || 'left'} onChange={e => setFormData({...formData, align: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm">
                        <option value="left">Left</option>
                        <option value="right">Right</option>
                      </select>
                    </div>
                  </>
                )}

                {activeTab === 'events' && (
                  <>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Event Title</label>
                      <input required type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Date</label>
                      <input required type="text" value={formData.date || ''} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Status</label>
                      <select value={formData.status || 'upcoming'} onChange={e => setFormData({...formData, status: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm">
                        <option value="upcoming">Upcoming</option>
                        <option value="past">Past</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Image URL / Poster</label>
                      <div className="flex gap-2">
                        <input required type="url" value={formData.image || ''} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" placeholder="https://..." />
                        <label className="bg-brand-cyan/20 text-brand-cyan px-4 py-2 rounded-lg text-sm cursor-pointer hover:bg-brand-cyan/30 whitespace-nowrap transition-colors flex items-center justify-center">
                          Upload File
                          <input type="file" className="hidden" accept="image/*" onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file || !supabase) return;
                            try {
                              const fileExt = file.name.split('.').pop();
                              const fileName = `${Math.random()}.${fileExt}`;
                              const { error: uploadError } = await supabase.storage.from('images').upload(fileName, file);
                              if (uploadError) throw uploadError;
                              const { data } = supabase.storage.from('images').getPublicUrl(fileName);
                              setFormData({...formData, image: data.publicUrl});
                              setMessage({ type: 'success', text: 'Image uploaded successfully.' });
                            } catch (err: any) {
                              setMessage({ type: 'error', text: 'Error uploading file: ' + err.message });
                            }
                          }}/>
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Description</label>
                      <textarea required value={formData.desc || ''} onChange={e => setFormData({...formData, desc: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm min-h-[80px]" />
                    </div>
                  </>
                )}

                {activeTab === 'gallery' && (
                  <>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Event Title</label>
                      <input required type="text" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Date</label>
                      <input required type="text" value={formData.date || ''} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Image URL</label>
                      <div className="flex gap-2">
                        <input required type="url" value={formData.image || ''} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" placeholder="https://..." />
                        <label className="bg-brand-cyan/20 text-brand-cyan px-4 py-2 rounded-lg text-sm cursor-pointer hover:bg-brand-cyan/30 whitespace-nowrap transition-colors flex items-center justify-center">
                          Upload File
                          <input type="file" className="hidden" accept="image/*" onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file || !supabase) return;
                            try {
                              const fileExt = file.name.split('.').pop();
                              const fileName = `${Math.random()}.${fileExt}`;
                              const { error: uploadError } = await supabase.storage.from('images').upload(fileName, file);
                              if (uploadError) throw uploadError;
                              const { data } = supabase.storage.from('images').getPublicUrl(fileName);
                              setFormData({...formData, image: data.publicUrl});
                              setMessage({ type: 'success', text: 'Image uploaded successfully.' });
                            } catch (err: any) {
                              setMessage({ type: 'error', text: 'Error uploading file: ' + err.message });
                            }
                          }}/>
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Description</label>
                      <textarea required value={formData.desc || ''} onChange={e => setFormData({...formData, desc: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm min-h-[80px]" />
                    </div>
                  </>
                )}

                {activeTab === 'team' && (
                  <>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Name</label>
                      <input required type="text" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Role</label>
                      <input required type="text" value={formData.role || ''} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Category</label>
                      <select value={formData.category || 'Faculty Coordinators'} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm">
                        <option value="Faculty Coordinators">Faculty Coordinators</option>
                        <option value="Core Team">Core Team</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Email (Optional)</label>
                      <input type="email" value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">LinkedIn URL (Optional)</label>
                      <input type="url" value={formData.linkedin || ''} onChange={e => setFormData({...formData, linkedin: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" placeholder="https://linkedin.com/in/..." />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Image URL</label>
                      <div className="flex gap-2">
                        <input required type="url" value={formData.image || ''} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-white text-sm" placeholder="https://..." />
                        <label className="bg-brand-cyan/20 text-brand-cyan px-4 py-2 rounded-lg text-sm cursor-pointer hover:bg-brand-cyan/30 whitespace-nowrap transition-colors flex items-center justify-center">
                          Upload File
                          <input type="file" className="hidden" accept="image/*" onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file || !supabase) return;
                            try {
                              const fileExt = file.name.split('.').pop();
                              const fileName = `${Math.random()}.${fileExt}`;
                              const { error: uploadError } = await supabase.storage.from('images').upload(fileName, file);
                              if (uploadError) throw uploadError;
                              const { data } = supabase.storage.from('images').getPublicUrl(fileName);
                              setFormData({...formData, image: data.publicUrl});
                              setMessage({ type: 'success', text: 'Image uploaded successfully.' });
                            } catch (err: any) {
                              setMessage({ type: 'error', text: 'Error uploading file: ' + err.message });
                            }
                          }}/>
                        </label>
                      </div>
                    </div>
                  </>
                )}

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-3 mt-4 bg-brand-cyan text-brand-blue font-semibold rounded-lg hover:bg-brand-cyan/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? 'Saving...' : <><Plus className="w-4 h-4" /> Save Item</>}
                </button>
              </form>
            </div>
          </div>
          )}
        </div>
      )}
    </div>
  );
}
