'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { 
  Search, ChevronDown, ChevronUp, LayoutGrid, List, Heart, Eye, Bookmark, 
  BadgeCheck, Play, Send, Check, ShieldCheck, MapPin, Briefcase, Star, Users,
  Filter, ArrowRight, ChevronLeft, ChevronRight
} from 'lucide-react';

const DUMMY_CREATORS = [
  {
    id: '1',
    name: 'RedScarf',
    title: 'Traditional & Digital Artist',
    location: 'Jakarta, ID',
    tags: ['Drawing', 'Illustration', 'Portrait'],
    verified: true,
    worksCount: 42,
    available: true,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    topCreator: true
  },
  {
    id: '2',
    name: 'Studio Awan',
    title: 'Brand Identity Studio',
    location: 'Bandung, ID',
    tags: ['Branding', 'Logo', 'Visual System'],
    verified: true,
    worksCount: 128,
    available: false,
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
    topCreator: true
  },
  {
    id: '3',
    name: 'Ario Pratama',
    title: 'Photographer',
    location: 'Bali, ID',
    tags: ['Portrait', 'Landscape', 'Cityscape'],
    verified: true,
    worksCount: 86,
    available: true,
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
    topCreator: false
  },
  {
    id: '4',
    name: 'Damar Creative',
    title: 'Senior Product Designer',
    location: 'Singapore, SG',
    tags: ['UI/UX', 'Web', 'Mobile'],
    verified: true,
    worksCount: 34,
    available: true,
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    topCreator: false
  },
  {
    id: '5',
    name: 'Nara Illustr',
    title: 'Children\'s Book Illustrator',
    location: 'Surabaya, ID',
    tags: ['Character', 'Concept Art', 'Books'],
    verified: false,
    worksCount: 112,
    available: false,
    commission: true,
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    topCreator: false
  },
  {
    id: '6',
    name: 'Motion Haus',
    title: 'Motion & 3D Studio',
    location: 'Remote',
    tags: ['Motion Graphics', '3D Animation', 'VFX'],
    verified: true,
    worksCount: 56,
    available: true,
    avatarUrl: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&q=80&w=200',
    topCreator: true
  },
  {
    id: '7',
    name: 'Bima Art',
    title: 'Concept Artist',
    location: 'Yogyakarta, ID',
    tags: ['Environment', 'Character', 'Fantasy'],
    verified: true,
    worksCount: 22,
    available: true,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    topCreator: false
  },
  {
    id: '8',
    name: 'Elena Design',
    title: 'Typography & Lettering',
    location: 'London, UK',
    tags: ['Typography', 'Calligraphy', 'Print'],
    verified: false,
    worksCount: 45,
    available: false,
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
    topCreator: false
  },
  {
    id: '9',
    name: 'Pixel Perfect',
    title: 'Web Design Agency',
    location: 'Jakarta, ID',
    tags: ['Web Design', 'Development', 'E-commerce'],
    verified: true,
    worksCount: 89,
    available: true,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    topCreator: true
  }
];

export default function CreatorsPage() {
  const [activeAccordion, setActiveAccordion] = useState<string | null>('field');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const toggleAccordion = (id: string) => {
    setActiveAccordion(activeAccordion === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      
      {/* 1. TOP HEADER AREA */}
      <section className="bg-white border-b border-light-gray relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-8 py-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 relative z-10">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted mb-6">
                <Link href="/" className="hover:text-primary transition-colors">HOME</Link>
                <span>/</span>
                <span className="text-primary">CREATORS</span>
              </div>
              
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-[1.1] mb-6">
                Discover <span className="italic text-accent font-light">Creative</span> Talent
              </h1>
              
              <p className="text-base text-dark-gray/70 mb-10 max-w-lg leading-relaxed font-light">
                Explore a diverse community of verified professionals. Connect, collaborate, and bring your ideas to life with top creators from around the world.
              </p>

              <div className="flex flex-wrap items-center gap-6 md:gap-10">
                <div>
                  <div className="text-2xl font-serif font-bold text-primary mb-1">2,548+</div>
                  <div className="text-[10px] text-muted font-bold uppercase tracking-widest">Active Creators</div>
                </div>
                <div>
                  <div className="text-2xl font-serif font-bold text-primary mb-1">120+</div>
                  <div className="text-[10px] text-muted font-bold uppercase tracking-widest">Countries</div>
                </div>
                <div>
                  <div className="text-2xl font-serif font-bold text-primary mb-1">18+</div>
                  <div className="text-[10px] text-muted font-bold uppercase tracking-widest">Creative Fields</div>
                </div>
              </div>
            </div>

            {/* Right Masonry Grid Placeholder */}
            <div className="lg:col-span-6 hidden lg:block h-[400px]">
              <div className="grid grid-cols-3 gap-4 h-full">
                <div className="col-span-1 flex flex-col gap-4 mt-8">
                  <div className="relative w-full h-40 rounded-2xl overflow-hidden shadow-md">
                    <Image src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=400" alt="Work" fill className="object-cover" />
                  </div>
                  <div className="relative w-full h-32 rounded-2xl overflow-hidden shadow-md">
                    <Image src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400" alt="Work" fill className="object-cover" />
                  </div>
                </div>
                <div className="col-span-1 flex flex-col gap-4 -mt-4">
                  <div className="relative w-full h-48 rounded-2xl overflow-hidden shadow-md">
                    <Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400" alt="Work" fill className="object-cover" />
                  </div>
                  <div className="relative w-full h-48 rounded-2xl overflow-hidden shadow-md">
                    <Image src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400" alt="Work" fill className="object-cover" />
                  </div>
                </div>
                <div className="col-span-1 flex flex-col gap-4 mt-12">
                  <div className="relative w-full h-32 rounded-2xl overflow-hidden shadow-md">
                    <Image src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400" alt="Work" fill className="object-cover" />
                  </div>
                  <div className="relative w-full h-40 rounded-2xl overflow-hidden shadow-md">
                    <Image src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400" alt="Work" fill className="object-cover" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. MAIN LAYOUT */}
      <section className="py-12">
        <div className="container mx-auto px-4 md:px-8">
          
          {/* Top Search & Sort Bar */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 bg-white p-4 rounded-2xl border border-light-gray shadow-sm">
            
            <div className="w-full md:w-[400px] lg:w-[500px]">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                <input 
                  type="text" 
                  placeholder="Search creators by name, skill, or location..." 
                  className="w-full bg-[#F9FAFB] border border-light-gray text-primary placeholder:text-muted rounded-full pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                />
              </div>
              <div className="flex items-center gap-2 mt-3 ml-4">
                <span className="text-[10px] text-muted font-bold uppercase tracking-wider">Popular:</span>
                <span className="text-[11px] text-dark-gray hover:text-primary cursor-pointer">Illustrator,</span>
                <span className="text-[11px] text-dark-gray hover:text-primary cursor-pointer">Photographer,</span>
                <span className="text-[11px] text-dark-gray hover:text-primary cursor-pointer hidden sm:inline">UI/UX Designer,</span>
                <span className="text-[11px] text-accent hover:text-primary cursor-pointer font-medium">More <ChevronDown className="w-3 h-3 inline" /></span>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-muted font-bold uppercase tracking-wider">Sort By</span>
                <button className="flex items-center justify-between gap-3 w-40 px-4 py-2.5 bg-[#F9FAFB] border border-light-gray rounded-full text-sm font-semibold text-primary hover:border-dark-gray/20 transition-colors">
                  Most Popular <ChevronDown className="w-4 h-4 text-muted" />
                </button>
              </div>
              
              <div className="h-8 w-px bg-light-gray shrink-0 hidden md:block"></div>
              
              <div className="flex items-center bg-[#F9FAFB] border border-light-gray rounded-full p-1 shrink-0">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-full transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-primary' : 'text-muted hover:text-primary'}`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-full transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-primary' : 'text-muted hover:text-primary'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
            
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left Sidebar (Filters) */}
            <div className="w-full lg:w-64 shrink-0">
              <div className="bg-white rounded-2xl border border-light-gray p-6 sticky top-24">
                
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-primary flex items-center gap-2">
                    <Filter className="w-4 h-4" /> Filter Creators
                  </h3>
                  <button className="text-[11px] font-bold text-muted hover:text-primary uppercase tracking-wider">Reset All</button>
                </div>

                <div className="space-y-6">
                  {/* Creative Field */}
                  <div className="border-b border-light-gray pb-6">
                    <button 
                      onClick={() => toggleAccordion('field')}
                      className="flex items-center justify-between w-full text-left"
                    >
                      <h4 className="font-bold text-sm text-primary">Creative Field</h4>
                      {activeAccordion === 'field' ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
                    </button>
                    
                    {activeAccordion === 'field' && (
                      <div className="mt-4 space-y-3">
                        <label className="flex items-center justify-between group cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-sm border border-accent bg-accent flex items-center justify-center">
                              <Check className="w-3 h-3 text-white" strokeWidth={3} />
                            </div>
                            <span className="text-sm font-semibold text-accent">All Fields</span>
                          </div>
                        </label>
                        {[
                          { label: 'Branding & Identity', count: '342' },
                          { label: 'Graphic Design', count: '891' },
                          { label: 'Photography', count: '564' },
                          { label: 'Illustration', count: '412' },
                          { label: 'UI/UX Design', count: '328' },
                          { label: 'Motion & Video', count: '185' },
                        ].map((cat, i) => (
                          <label key={i} className="flex items-center justify-between group cursor-pointer">
                            <div className="flex items-center gap-3">
                              <div className="w-4 h-4 rounded-sm border border-dark-gray/20 group-hover:border-accent transition-colors"></div>
                              <span className="text-sm text-dark-gray group-hover:text-primary transition-colors">{cat.label}</span>
                            </div>
                            <span className="text-[10px] text-muted font-medium">{cat.count}</span>
                          </label>
                        ))}
                        <button className="text-[11px] font-bold text-accent hover:text-primary mt-2 flex items-center gap-1">
                          Show More <ChevronDown className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Availability */}
                  <div className="border-b border-light-gray pb-6">
                    <button 
                      onClick={() => toggleAccordion('availability')}
                      className="flex items-center justify-between w-full text-left"
                    >
                      <h4 className="font-bold text-sm text-primary">Availability</h4>
                      {activeAccordion === 'availability' ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
                    </button>
                    
                    {activeAccordion === 'availability' && (
                      <div className="mt-4 space-y-3">
                        <label className="flex items-center justify-between group cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-sm border border-accent bg-accent flex items-center justify-center">
                              <Check className="w-3 h-3 text-white" strokeWidth={3} />
                            </div>
                            <span className="text-sm font-semibold text-accent">Any Availability</span>
                          </div>
                        </label>
                        <label className="flex items-center justify-between group cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-sm border border-dark-gray/20 group-hover:border-accent transition-colors"></div>
                            <span className="text-sm text-dark-gray group-hover:text-primary transition-colors">Available for Projects</span>
                          </div>
                        </label>
                        <label className="flex items-center justify-between group cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-sm border border-dark-gray/20 group-hover:border-accent transition-colors"></div>
                            <span className="text-sm text-dark-gray group-hover:text-primary transition-colors">Open to Collaboration</span>
                          </div>
                        </label>
                        <label className="flex items-center justify-between group cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-sm border border-dark-gray/20 group-hover:border-accent transition-colors"></div>
                            <span className="text-sm text-dark-gray group-hover:text-primary transition-colors">Currently Unavailable</span>
                          </div>
                        </label>
                      </div>
                    )}
                  </div>

                  {/* Location */}
                  <div className="border-b border-light-gray pb-6">
                     <h4 className="font-bold text-sm text-primary mb-4">Location</h4>
                     <button className="flex items-center justify-between w-full px-4 py-2.5 bg-[#F9FAFB] border border-light-gray rounded-lg text-sm text-dark-gray hover:border-dark-gray/20 transition-colors">
                        All Locations <ChevronDown className="w-4 h-4 text-muted" />
                     </button>
                  </div>

                  {/* Experience Level */}
                  <div>
                    <button 
                      onClick={() => toggleAccordion('experience')}
                      className="flex items-center justify-between w-full text-left"
                    >
                      <h4 className="font-bold text-sm text-primary">Experience Level</h4>
                      {activeAccordion === 'experience' ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
                    </button>
                    
                    {activeAccordion === 'experience' && (
                      <div className="mt-4 space-y-3">
                        <label className="flex items-center justify-between group cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-sm border border-accent bg-accent flex items-center justify-center">
                              <Check className="w-3 h-3 text-white" strokeWidth={3} />
                            </div>
                            <span className="text-sm font-semibold text-accent">All Levels</span>
                          </div>
                        </label>
                        <label className="flex items-center justify-between group cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-sm border border-dark-gray/20 group-hover:border-accent transition-colors"></div>
                            <span className="text-sm text-dark-gray group-hover:text-primary transition-colors">Beginner</span>
                          </div>
                        </label>
                        <label className="flex items-center justify-between group cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-sm border border-dark-gray/20 group-hover:border-accent transition-colors"></div>
                            <span className="text-sm text-dark-gray group-hover:text-primary transition-colors">Intermediate</span>
                          </div>
                        </label>
                        <label className="flex items-center justify-between group cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-sm border border-dark-gray/20 group-hover:border-accent transition-colors"></div>
                            <span className="text-sm text-dark-gray group-hover:text-primary transition-colors">Professional</span>
                          </div>
                        </label>
                      </div>
                    )}
                  </div>

                </div>
              </div>
            </div>

            {/* Right Content Area (Grid) */}
            <div className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
                
                {/* 1. Join as Creator Promotional Card */}
                <div className="bg-[#FAF9F6] rounded-3xl border border-accent/20 p-6 flex flex-col items-center text-center relative overflow-hidden group hover:shadow-lg transition-shadow">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 rounded-full blur-2xl"></div>
                  <Users className="w-8 h-8 text-accent mb-3 mt-4" strokeWidth={1.5} />
                  <h3 className="font-serif text-xl font-bold text-primary mb-2 leading-tight">Join the<br/>Community</h3>
                  <p className="text-xs text-dark-gray/80 mb-6 max-w-[150px] leading-relaxed">
                    Showcase your work and get discovered.
                  </p>
                  
                  <div className="relative w-24 h-32 mb-6 mx-auto perspective-1000">
                    <div className="absolute inset-0 bg-white rounded-xl shadow-lg border border-light-gray overflow-hidden transform group-hover:rotate-y-[0deg] rotate-y-[-10deg] rotate-x-[5deg] transition-transform duration-500">
                      <div className="h-4 bg-light-gray flex items-center justify-center">
                        <div className="w-6 h-1 bg-dark-gray/20 rounded-full"></div>
                      </div>
                      <div className="p-2">
                        <div className="w-8 h-8 bg-accent/20 rounded-full mb-1.5 mx-auto"></div>
                        <div className="h-1.5 w-12 bg-light-gray rounded-full mx-auto mb-1"></div>
                        <div className="h-1 w-8 bg-light-gray rounded-full mx-auto mb-3"></div>
                        <div className="grid grid-cols-2 gap-1.5">
                          <div className="h-8 bg-light-gray rounded-md"></div>
                          <div className="h-8 bg-light-gray rounded-md"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Link href="/join" className="w-full py-2.5 rounded-full bg-accent text-primary text-xs font-bold hover:bg-primary hover:text-white transition-colors mt-auto relative z-10 flex justify-center items-center gap-1">
                    Join as Creator <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                {/* Creator Cards */}
                {DUMMY_CREATORS.map((creator) => (
                  <div key={creator.id} className="bg-white rounded-3xl border border-light-gray p-5 flex flex-col items-center text-center hover:shadow-xl hover:shadow-primary/5 hover:border-accent/30 transition-all duration-300 relative group">
                    
                    {creator.verified && (
                      <div className="absolute top-4 right-4 text-accent z-10" title="Verified Creator">
                        <BadgeCheck className="w-5 h-5" />
                      </div>
                    )}
                    <button className="absolute top-4 left-4 text-muted hover:text-primary z-10 transition-colors">
                       <Bookmark className="w-4 h-4" />
                    </button>

                    <div className="relative w-20 h-20 mb-3 mt-2">
                      <div className="w-full h-full rounded-full overflow-hidden border-2 border-transparent group-hover:border-accent transition-colors duration-300 relative z-10">
                        <Image src={creator.avatarUrl} alt={creator.name} fill className="object-cover" />
                      </div>
                      {creator.topCreator && (
                        <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 z-20" title="Top Creator">
                          <div className="bg-accent text-white rounded-full p-1">
                            <Star className="w-3 h-3 fill-white" />
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <h3 className="font-bold text-primary text-base mb-0.5 line-clamp-1 w-full px-2">
                      {creator.name}
                    </h3>
                    <p className="text-xs font-medium text-dark-gray mb-1 line-clamp-1 w-full px-2">{creator.title}</p>
                    <p className="text-[10px] text-muted mb-3 flex items-center justify-center gap-1">
                       <MapPin className="w-3 h-3" /> {creator.location}
                    </p>
                    
                    <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                      {creator.tags.slice(0,2).map(tag => (
                        <span key={tag} className="text-[9px] bg-[#F9FAFB] border border-light-gray px-2 py-0.5 rounded-full text-dark-gray">{tag}</span>
                      ))}
                      {creator.tags.length > 2 && (
                        <span className="text-[9px] bg-[#F9FAFB] border border-light-gray px-2 py-0.5 rounded-full text-dark-gray">+{creator.tags.length - 2}</span>
                      )}
                    </div>

                    <div className="flex items-center gap-4 text-xs font-bold text-primary mb-4 w-full justify-center">
                      <div className="flex flex-col items-center">
                        <span>{creator.worksCount}</span>
                        <span className="text-[9px] text-muted font-normal">Works</span>
                      </div>
                      <div className="w-px h-6 bg-light-gray"></div>
                      <div className="flex flex-col items-center">
                        <span>{(Math.random() * 10 + 1).toFixed(1)}k</span>
                        <span className="text-[9px] text-muted font-normal">Views</span>
                      </div>
                    </div>

                    {creator.available ? (
                      <div className="text-[9px] font-bold text-success bg-success/10 px-3 py-1 rounded-full mb-4 w-full truncate">
                        Available for Projects
                      </div>
                    ) : creator.commission ? (
                      <div className="text-[9px] font-bold text-accent bg-accent/10 px-3 py-1 rounded-full mb-4 w-full truncate">
                        Open for Commission
                      </div>
                    ) : (
                      <div className="text-[9px] font-bold text-muted bg-light-gray px-3 py-1 rounded-full mb-4 w-full truncate">
                        Unavailable
                      </div>
                    )}

                    <Link href={`/creators/${creator.id}`} className="mt-auto w-full py-2.5 rounded-full border border-light-gray bg-white text-xs font-bold text-primary hover:border-primary hover:bg-primary hover:text-white transition-colors">
                      View Profile
                    </Link>
                  </div>
                ))}
                
              </div>

              {/* Pagination */}
              <div className="mt-12 flex flex-col items-center border-t border-light-gray pt-8">
                 <p className="text-xs text-muted mb-4">Showing 1 - 10 of 2,548 creators</p>
                 <div className="inline-flex items-center gap-1 sm:gap-2">
                    <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-light-gray flex items-center justify-center text-muted hover:border-primary hover:text-primary transition-colors">
                       <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-accent border border-accent flex items-center justify-center text-primary font-bold shadow-sm">1</button>
                    <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-transparent border border-transparent flex items-center justify-center text-dark-gray font-medium hover:bg-light-gray transition-colors">2</button>
                    <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-transparent border border-transparent flex items-center justify-center text-dark-gray font-medium hover:bg-light-gray transition-colors">3</button>
                    <span className="flex items-center justify-center w-8 sm:w-10 text-muted">...</span>
                    <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-transparent border border-transparent flex items-center justify-center text-dark-gray font-medium hover:bg-light-gray transition-colors">64</button>
                    <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white border border-light-gray flex items-center justify-center text-muted hover:border-primary hover:text-primary transition-colors">
                       <ChevronRight className="w-4 h-4" />
                    </button>
                 </div>
              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
