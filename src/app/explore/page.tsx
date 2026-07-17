'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { 
  Search, ChevronDown, ChevronUp, LayoutGrid, List, Heart, Eye, Bookmark, 
  BadgeCheck, Play, Send, Check, ShieldCheck
} from 'lucide-react';

const DUMMY_WORKS = [
  {
    id: '1',
    title: 'Gesit Corporate Identity',
    creator: 'Studio Awan',
    category: 'BRANDING',
    likes: 256,
    views: '4.2K',
    certified: false,
    limitedEdition: false,
    video: false,
    coverUrl: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '2',
    title: 'Urban Lines',
    creator: 'Ario Pratama',
    category: 'PHOTOGRAPHY',
    likes: 312,
    views: '5.8K',
    certified: false,
    limitedEdition: false,
    video: true,
    coverUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '3',
    title: 'Bale Nusantara Festival',
    creator: 'Damar Creative',
    category: 'GRAPHIC DESIGN',
    likes: 165,
    views: '3.1K',
    certified: false,
    limitedEdition: false,
    video: false,
    coverUrl: 'https://images.unsplash.com/photo-1533174000220-9a29d494bbfa?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '4',
    title: 'Ethereal',
    creator: 'Nara Illust',
    category: 'ILLUSTRATION',
    likes: 278,
    views: '4.6K',
    certified: true,
    limitedEdition: false,
    video: false,
    coverUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '5',
    title: 'Finance Dashboard',
    creator: 'PixelCraft Studio',
    category: 'UI/UX DESIGN',
    likes: 201,
    views: '6.3K',
    certified: false,
    limitedEdition: false,
    video: false,
    coverUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '6',
    title: "Mother's Love",
    creator: 'RedScarf',
    category: 'TRADITIONAL ART',
    likes: 356,
    views: '7.2K',
    certified: true,
    limitedEdition: false,
    video: false,
    coverUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '7',
    title: 'Cyber Samurai',
    creator: 'Wira Digital',
    category: 'DIGITAL ART',
    likes: 189,
    views: '3.7K',
    certified: false,
    limitedEdition: false,
    video: false,
    coverUrl: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '8',
    title: 'Waves of Motion',
    creator: 'Claudia Laurent',
    category: 'PHOTOGRAPHY',
    likes: 142,
    views: '2.9K',
    certified: false,
    limitedEdition: false,
    video: false,
    coverUrl: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '9',
    title: 'Geometric Harmony',
    creator: 'ShapeVision',
    category: '3D DESIGN',
    likes: 198,
    views: '3.4K',
    certified: false,
    limitedEdition: false,
    video: false,
    coverUrl: 'https://images.unsplash.com/photo-1618005192384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '10',
    title: 'Momentum',
    creator: 'Motion Haus',
    category: 'MOTION & VIDEO',
    likes: 129,
    views: '2.7K',
    certified: false,
    limitedEdition: false,
    video: true,
    coverUrl: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '11',
    title: 'Natura Skincare',
    creator: 'Studio Tropis',
    category: 'BRANDING',
    likes: 234,
    views: '4.1K',
    certified: false,
    limitedEdition: false,
    video: false,
    coverUrl: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '12',
    title: 'Mountain Serenity',
    creator: 'Lukas Andreo',
    category: 'PHOTOGRAPHY',
    likes: 176,
    views: '3.0K',
    certified: false,
    limitedEdition: false,
    video: false,
    coverUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '13',
    title: 'Whispers of the Forest',
    creator: 'Lumina Art',
    category: 'ILLUSTRATION',
    likes: 173,
    views: '2.6K',
    certified: false,
    limitedEdition: true,
    video: false,
    coverUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '14',
    title: 'Travel Mobile App',
    creator: 'ux.studio',
    category: 'UI/UX DESIGN',
    likes: 145,
    views: '3.2K',
    certified: false,
    limitedEdition: false,
    video: false,
    coverUrl: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '15',
    title: 'Typographic Poster Series',
    creator: 'Sura Studio',
    category: 'GRAPHIC DESIGN',
    likes: 133,
    views: '2.2K',
    certified: false,
    limitedEdition: false,
    video: false,
    coverUrl: 'https://images.unsplash.com/photo-1626014903706-5a5fbc40b3c2?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '16',
    title: 'Astral Dream',
    creator: 'Pixel Nomad',
    category: 'DIGITAL ART',
    likes: 208,
    views: '3.9K',
    certified: true,
    limitedEdition: false,
    video: false,
    coverUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600'
  }
];

export default function ExplorePage() {
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(true);
  const [isCertificationOpen, setIsCertificationOpen] = useState(true);
  const [isAvailabilityOpen, setIsAvailabilityOpen] = useState(true);
  const [isLocationOpen, setIsLocationOpen] = useState(true);
  const [isToolsOpen, setIsToolsOpen] = useState(true);
  const [isSortOpen, setIsSortOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      
      {/* HEADER SECTION */}
      <section className="bg-white pt-8 pb-10 border-b border-light-gray">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-xs text-muted mb-6 flex items-center font-medium">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-primary">Explore Works</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-4">
                Explore <span className="italic font-light text-accent">Creative</span> Works
              </h1>
              <p className="text-dark-gray text-base leading-relaxed max-w-lg">
                Discover inspiring projects from talented creators around the world. Find work that motivates you and connect with the right creative people.
              </p>
            </div>
            
            <div className="w-full lg:w-[500px]">
              <div className="flex bg-white border border-light-gray rounded-full overflow-hidden shadow-sm hover:shadow-md transition-shadow mb-3 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
                <div className="pl-5 pr-3 flex items-center justify-center">
                  <Search className="w-5 h-5 text-muted" />
                </div>
                <input 
                  type="text" 
                  placeholder="Search works, creators, skills, tools..." 
                  className="w-full py-4 text-sm text-primary placeholder:text-muted focus:outline-none"
                />
                <button className="bg-primary text-white font-bold text-sm px-8 hover:bg-accent transition-colors">
                  Search
                </button>
              </div>
              <div className="flex items-center gap-2 flex-wrap text-xs text-muted font-medium px-2">
                <span>Popular searches:</span>
                <span className="bg-light-gray px-3 py-1 rounded-full text-dark-gray cursor-pointer hover:bg-dark-gray hover:text-white transition-colors">Branding</span>
                <span className="bg-light-gray px-3 py-1 rounded-full text-dark-gray cursor-pointer hover:bg-dark-gray hover:text-white transition-colors">Photography</span>
                <span className="bg-light-gray px-3 py-1 rounded-full text-dark-gray cursor-pointer hover:bg-dark-gray hover:text-white transition-colors">UI/UX</span>
                <span className="bg-light-gray px-3 py-1 rounded-full text-dark-gray cursor-pointer hover:bg-dark-gray hover:text-white transition-colors">Illustration</span>
                <span className="bg-light-gray px-3 py-1 rounded-full text-dark-gray cursor-pointer hover:bg-dark-gray hover:text-white transition-colors">Poster</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT SPLIT */}
      <section className="py-8">
        <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row gap-8">
          
          {/* LEFT SIDEBAR FILTERS */}
          <aside className="w-full lg:w-64 shrink-0 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-light-gray">
              <h3 className="font-bold text-primary">Filters</h3>
              <button className="text-xs font-semibold text-muted hover:text-primary transition-colors">Reset All</button>
            </div>

            {/* Categories Accordion */}
            <div>
              <button onClick={() => setIsCategoriesOpen(!isCategoriesOpen)} className="flex items-center justify-between w-full py-2 font-bold text-primary text-sm mb-2 hover:opacity-80">
                Categories
                {isCategoriesOpen ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
              </button>
              {isCategoriesOpen && (
                <div className="space-y-2.5 mt-2">
                  <label className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-sm border border-accent bg-accent flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" strokeWidth={3} />
                      </div>
                      <span className="text-sm font-semibold text-accent">All Categories</span>
                    </div>
                    <span className="text-xs text-muted">12,840</span>
                  </label>
                  {[
                    {name: 'Branding & Identity', count: '2,156'},
                    {name: 'Graphic Design', count: '3,245'},
                    {name: 'Photography', count: '2,487'},
                    {name: 'Illustration', count: '1,836'},
                    {name: 'Traditional Art', count: '892'},
                    {name: 'Digital Art', count: '1,942'},
                    {name: 'UI/UX Design', count: '1,258'},
                    {name: 'Motion & Video', count: '713'},
                    {name: '3D Design', count: '311'},
                  ].map(cat => (
                    <label key={cat.name} className="flex items-center justify-between group cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-sm border border-dark-gray/30 group-hover:border-primary transition-colors bg-white"></div>
                        <span className="text-sm text-dark-gray group-hover:text-primary transition-colors">{cat.name}</span>
                      </div>
                      <span className="text-xs text-muted">{cat.count}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
            
            <div className="w-full h-px bg-light-gray"></div>

            {/* Certification Accordion */}
            <div>
              <button onClick={() => setIsCertificationOpen(!isCertificationOpen)} className="flex items-center justify-between w-full py-2 font-bold text-primary text-sm mb-2 hover:opacity-80">
                Certification
                {isCertificationOpen ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
              </button>
              {isCertificationOpen && (
                <div className="space-y-2.5 mt-2">
                  <label className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-sm border border-accent bg-accent flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" strokeWidth={3} />
                      </div>
                      <span className="text-sm font-semibold text-accent">All Works</span>
                    </div>
                  </label>
                  <label className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-sm border border-dark-gray/30 group-hover:border-primary transition-colors bg-white"></div>
                      <span className="text-sm text-dark-gray group-hover:text-primary transition-colors">Certified Originals</span>
                    </div>
                    <span className="text-xs text-muted">1,200</span>
                  </label>
                  <label className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-sm border border-dark-gray/30 group-hover:border-primary transition-colors bg-white"></div>
                      <span className="text-sm text-dark-gray group-hover:text-primary transition-colors">Limited Editions</span>
                    </div>
                    <span className="text-xs text-muted">458</span>
                  </label>
                </div>
              )}
            </div>

            <div className="w-full h-px bg-light-gray"></div>

            {/* Availability Accordion */}
            <div>
              <button onClick={() => setIsAvailabilityOpen(!isAvailabilityOpen)} className="flex items-center justify-between w-full py-2 font-bold text-primary text-sm mb-2 hover:opacity-80">
                Availability
                {isAvailabilityOpen ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
              </button>
              {isAvailabilityOpen && (
                <div className="space-y-2.5 mt-2">
                  <label className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-sm border border-accent bg-accent flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" strokeWidth={3} />
                      </div>
                      <span className="text-sm font-semibold text-accent">All</span>
                    </div>
                  </label>
                  <label className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-sm border border-dark-gray/30 group-hover:border-primary transition-colors bg-white"></div>
                      <span className="text-sm text-dark-gray group-hover:text-primary transition-colors">Available for Projects</span>
                    </div>
                    <span className="text-xs text-muted">5,128</span>
                  </label>
                  <label className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-sm border border-dark-gray/30 group-hover:border-primary transition-colors bg-white"></div>
                      <span className="text-sm text-dark-gray group-hover:text-primary transition-colors">Open to Collaboration</span>
                    </div>
                    <span className="text-xs text-muted">3,246</span>
                  </label>
                </div>
              )}
            </div>

            <div className="w-full h-px bg-light-gray"></div>

            {/* Location */}
            <div>
              <button onClick={() => setIsLocationOpen(!isLocationOpen)} className="flex items-center justify-between w-full py-2 font-bold text-primary text-sm mb-2 hover:opacity-80">
                Location
                {isLocationOpen ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
              </button>
              {isLocationOpen && (
                <div className="relative mt-2">
                  <select className="w-full appearance-none bg-white border border-light-gray rounded-lg px-4 py-3 text-sm text-primary focus:outline-none focus:border-primary cursor-pointer">
                    <option>All Locations</option>
                    <option>Indonesia</option>
                    <option>Global</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-muted absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              )}
            </div>

            <div className="w-full h-px bg-light-gray"></div>

            {/* Tools & Software */}
            <div>
              <button onClick={() => setIsToolsOpen(!isToolsOpen)} className="flex items-center justify-between w-full py-2 font-bold text-primary text-sm mb-2 hover:opacity-80">
                Tools & Software
                {isToolsOpen ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
              </button>
              {isToolsOpen && (
                <div className="mt-2">
                  <input type="text" placeholder="Search tools or software" className="w-full bg-white border border-light-gray rounded-lg px-4 py-3 text-sm text-primary placeholder:text-muted focus:outline-none focus:border-primary" />
                </div>
              )}
            </div>

            <div className="w-full h-px bg-light-gray"></div>

            {/* Sort By */}
            <div>
              <button onClick={() => setIsSortOpen(!isSortOpen)} className="flex items-center justify-between w-full py-2 font-bold text-primary text-sm mb-2 hover:opacity-80">
                Sort By
                {isSortOpen ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
              </button>
              {isSortOpen && (
                <div className="relative mt-2">
                  <select className="w-full appearance-none bg-white border border-light-gray rounded-lg px-4 py-3 text-sm text-primary focus:outline-none focus:border-primary cursor-pointer">
                    <option>Newest First</option>
                    <option>Most Popular</option>
                    <option>Most Liked</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-muted absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              )}
            </div>

            {/* Promotional Box */}
            <div className="bg-[#FAF9F6] border border-accent/20 rounded-2xl p-6 mt-8">
              <h4 className="font-bold text-primary text-sm mb-2">Can't find what you're looking for?</h4>
              <p className="text-xs text-dark-gray/80 leading-relaxed mb-4">
                Tell us what you need and we'll help you find the right creator.
              </p>
              <button className="w-full bg-white border border-light-gray rounded-lg py-2.5 text-xs font-bold text-primary hover:border-primary transition-colors flex items-center justify-center gap-2">
                <Send className="w-3.5 h-3.5" /> Request a Creator
              </button>
            </div>

          </aside>

          {/* RIGHT CONTENT GRID */}
          <main className="flex-1">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="text-sm font-bold text-primary">12,840 works found</div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-dark-gray font-medium">
                  View: 
                  <button className="w-8 h-8 rounded-md bg-light-gray flex items-center justify-center text-primary">
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 rounded-md bg-transparent hover:bg-light-gray flex items-center justify-center text-muted transition-colors">
                    <List className="w-4 h-4" />
                  </button>
                </div>
                <div className="relative">
                  <select className="appearance-none bg-white border border-light-gray rounded-md pl-4 pr-10 py-1.5 text-sm text-primary font-medium focus:outline-none focus:border-primary cursor-pointer">
                    <option>All Time</option>
                    <option>This Month</option>
                    <option>This Week</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-muted absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Works Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
              {DUMMY_WORKS.map((work) => (
                <div key={work.id} className="group bg-white rounded-2xl overflow-hidden border border-light-gray shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col">
                  <div className="relative h-44 w-full overflow-hidden bg-light-gray">
                    <Image src={work.coverUrl} alt={work.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    
                    {/* Badges / Video Icon */}
                    {work.certified && (
                      <div className="absolute top-2 right-2 bg-accent text-[#111111] text-[9px] font-bold px-2 py-1 rounded shadow-md flex items-center gap-1 z-10">
                        <BadgeCheck className="w-3 h-3" /> Certified Original
                      </div>
                    )}
                    {work.limitedEdition && (
                      <div className="absolute top-2 right-2 bg-purple-600 text-white text-[9px] font-bold px-2 py-1 rounded shadow-md flex items-center gap-1 z-10">
                        <ShieldCheck className="w-3 h-3" /> Limited Edition
                      </div>
                    )}
                    {work.video && (
                      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                        <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white">
                          <Play className="w-4 h-4 fill-white" />
                        </div>
                      </div>
                    )}
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300 pointer-events-none"></div>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <p className="text-[9px] font-bold text-muted mb-1 tracking-wider">{work.category}</p>
                    <h3 className="font-bold text-primary text-sm mb-1 line-clamp-1">{work.title}</h3>
                    <p className="text-xs text-dark-gray/80 mb-4 font-medium">by {work.creator}</p>
                    
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center text-xs text-dark-gray/80 font-medium group/btn cursor-pointer">
                          <Heart className="w-3.5 h-3.5 mr-1 text-muted group-hover/btn:text-red-500 group-hover/btn:fill-red-500 transition-colors" /> {work.likes}
                        </div>
                        <div className="flex items-center text-xs text-dark-gray/80 font-medium">
                          <Eye className="w-3.5 h-3.5 mr-1 text-muted" /> {work.views}
                        </div>
                      </div>
                      <button className="text-muted hover:text-primary transition-colors">
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-light-gray pt-6">
              <div className="flex items-center gap-1">
                <button className="w-8 h-8 rounded-md bg-white border border-light-gray flex items-center justify-center text-muted hover:text-primary hover:border-dark-gray/30 transition-colors">
                  &lt;
                </button>
                <button className="w-8 h-8 rounded-md bg-white border border-accent text-accent font-bold text-xs flex items-center justify-center shadow-sm">
                  1
                </button>
                {[2, 3, 4, 5].map(num => (
                  <button key={num} className="w-8 h-8 rounded-md bg-white border border-transparent text-dark-gray font-medium text-xs flex items-center justify-center hover:bg-light-gray transition-colors">
                    {num}
                  </button>
                ))}
                <div className="w-8 h-8 flex items-center justify-center text-muted text-xs">...</div>
                <button className="w-8 h-8 rounded-md bg-white border border-transparent text-dark-gray font-medium text-xs flex items-center justify-center hover:bg-light-gray transition-colors">
                  107
                </button>
                <button className="w-8 h-8 rounded-md bg-white border border-light-gray flex items-center justify-center text-dark-gray hover:text-primary hover:border-dark-gray/30 transition-colors">
                  &gt;
                </button>
              </div>
              <div className="text-xs text-muted font-medium">
                Showing 1 - 12 of 12,840
              </div>
            </div>

          </main>

        </div>
      </section>

      {/* BOTTOM NEWSLETTER BANNER */}
      <section className="bg-[#111111] py-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full border border-accent/20 flex items-center justify-center shrink-0">
                <Send className="w-7 h-7 text-accent" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-white mb-2">Stay inspired, every week.</h3>
                <p className="text-sm text-white/60 font-light max-w-sm leading-relaxed">
                  Join our newsletter and get the best creative works, opportunities, and stories delivered to your inbox.
                </p>
              </div>
            </div>
            
            <div className="flex w-full md:w-auto md:min-w-[400px]">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-[#161616] border border-white/10 rounded-l-lg px-5 py-4 text-white text-sm focus:outline-none focus:border-accent"
              />
              <button className="bg-accent text-primary font-bold text-sm px-8 rounded-r-lg hover:bg-white transition-colors shrink-0">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
