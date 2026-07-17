'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Palette, Camera, PenTool, 
  MonitorPlay, Video, Box, Brush, Layout, 
  BadgeCheck, ShieldCheck, User, 
  Users, Eye, Fingerprint, Bookmark, Heart, Star, Check, Search, LayoutGrid, ChevronLeft, ChevronRight, Play
} from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const creativeFields = [
  { name: 'Branding & Identity', icon: Box, creators: '840' },
  { name: 'Graphic Design', icon: Palette, creators: '1,210' },
  { name: 'Photography', icon: Camera, creators: '1,520' },
  { name: 'Illustration', icon: Brush, creators: '864' },
  { name: 'Traditional Art', icon: PenTool, creators: '412' },
  { name: 'Digital Art', icon: MonitorPlay, creators: '920' },
  { name: 'UI/UX Design', icon: Layout, creators: '750' },
  { name: 'Motion & Video', icon: Video, creators: '510' },
  { name: '3D Design', icon: Box, creators: '384' }
];

const featuredWorks = [
  { title: "Mother's Love", author: "RedScarf", category: "Traditional Art", likes: 256, image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=600", certified: true },
  { title: "Gesit Corporate Identity", author: "Studio Awan", category: "Branding", likes: 185, image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600", certified: false },
  { title: "Urban Lines", author: "Ario Pratama", category: "Photography", likes: 312, image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=600", certified: false },
  { title: "Bale Nusantara Festival", author: "Dananj Creative", category: "Graphic Design", likes: 165, image: "https://images.unsplash.com/photo-1533174000220-9a29d494bbfa?auto=format&fit=crop&q=80&w=600", certified: false },
  { title: "Finance Dashboard", author: "PixelCraft Studio", category: "UI/UX Design", likes: 231, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600", certified: false },
];

const featuredCreators = [
  { name: "RedScarf", role: "Traditional & Digital Artist", location: "Jakarta, Indonesia", tags: ["Drawing", "Illustration", "Portrait"], works: 12, available: true, image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200", certified: true },
  { name: "Ario Pratama", role: "Photographer", location: "Bandung, Indonesia", tags: ["Portrait", "Landscape", "Cityscape"], works: 18, available: true, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200", certified: true },
  { name: "Studio Awan", role: "Brand Identity Studio", location: "Yogyakarta, Indonesia", tags: ["Branding", "Logo", "Visual System"], works: 24, available: true, image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200", certified: true },
  { name: "Nara Illstd", role: "Illustrator", location: "Bali, Indonesia", tags: ["Character", "Digital", "Concept Art"], works: 16, available: false, commission: true, image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200", certified: true },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background selection:bg-accent selection:text-white">
      
      {/* 1. HERO SECTION - Dark */}
      <section className="relative pt-12 pb-24 md:pt-20 md:pb-32 overflow-hidden bg-[#111111]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
            
            {/* Left side Typography */}
            <motion.div 
              className="lg:col-span-5 relative z-10 flex flex-col justify-center"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.span variants={fadeIn} className="text-xs md:text-sm font-bold tracking-[0.2em] text-accent uppercase mb-4 md:mb-6">
                CREATE. CONNECT. BE RECOGNIZED.
              </motion.span>
              
              <motion.h1 variants={fadeIn} className="font-serif text-5xl md:text-6xl lg:text-[4.5rem] font-bold leading-[1.1] tracking-tight mb-6 text-white">
                A Home for <br /> Creators and <br />
                <span className="italic text-accent font-light">Original</span> Works.
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-base md:text-lg text-white/80 mb-10 leading-relaxed max-w-lg font-light">
                G-Project is a creative platform where talented people showcase their expertise, meaningful works are discovered, and original creations are preserved through trusted digital verification.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-wrap items-center gap-4 md:gap-6 mb-6">
                <Link href="/explore" className="inline-flex justify-center items-center rounded-full bg-accent px-8 py-3.5 text-sm font-bold text-[#111111] hover:bg-white transition-all duration-300">
                  Explore Creative Works <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link href="/creators" className="inline-flex justify-center items-center rounded-full bg-transparent border border-white/20 px-8 py-3.5 text-sm font-bold text-white hover:bg-white hover:text-[#111111] transition-all duration-300">
                  Discover Creators <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </motion.div>
              <motion.div variants={fadeIn} className="mb-12">
                <Link href="/join" className="text-sm font-bold text-white hover:text-accent transition-colors flex items-center w-fit">
                  Join the Community <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </motion.div>

              {/* Avatar group & Stats */}
              <motion.div variants={fadeIn} className="mt-auto">
                <div className="flex items-center gap-8 md:gap-12 text-white mb-8">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <User className="w-5 h-5 text-accent" strokeWidth={1.5} />
                      <div className="text-2xl font-serif font-bold">2,500+</div>
                    </div>
                    <div className="text-[10px] text-white/60 font-bold uppercase tracking-widest">Creative Contributors</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <LayoutGrid className="w-5 h-5 text-accent" strokeWidth={1.5} />
                      <div className="text-2xl font-serif font-bold">8,700+</div>
                    </div>
                    <div className="text-[10px] text-white/60 font-bold uppercase tracking-widest">Published Works</div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <ShieldCheck className="w-5 h-5 text-accent" strokeWidth={1.5} />
                      <div className="text-2xl font-serif font-bold">1,200+</div>
                    </div>
                    <div className="text-[10px] text-white/60 font-bold uppercase tracking-widest">Certified Originals</div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {[
                      '1534528741775-53994a69daeb', 
                      '1506794778202-cad84cf45f1d', 
                      '1494790108377-be9c29b29330', 
                      '1507003211169-0a1dd7228f2d', 
                      '1438761681033-6461ffad8d80', 
                      '1544005313-94ddf0286df2'
                    ].map((id, i) => (
                      <div key={i} className={`w-10 h-10 rounded-full border-2 border-[#111111] overflow-hidden relative z-[${10-i}]`}>
                        <Image src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=100&q=80`} alt="Avatar" fill className="object-cover" />
                      </div>
                    ))}
                  </div>
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white text-xs font-bold -ml-2 z-0 border-2 border-[#111111]">
                    +2K
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right side - Complex Image Grid */}
            <motion.div 
              className="lg:col-span-7 hidden lg:block relative h-[600px] w-full"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
               <div className="h-[550px] flex flex-col">
                 <div className="grid grid-cols-4 grid-rows-3 gap-3 h-full">
                   {/* Row 1 */}
                   <div className="col-span-2 row-span-1 relative rounded-2xl overflow-hidden group bg-light-gray">
                     <Image src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600" alt="Branding & Identity" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                     <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg">Branding & Identity</div>
                   </div>
                   <div className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden group bg-light-gray">
                     <Image src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=400" alt="Photography" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                     <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg">Photography</div>
                   </div>
                   <div className="col-span-1 row-span-2 relative rounded-2xl overflow-hidden group bg-light-gray">
                     <Image src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=400" alt="Graphic Design" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                     <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg">Graphic Design</div>
                     <div className="absolute top-4 left-4 right-4">
                       <h3 className="font-serif text-lg font-bold text-accent leading-tight">BALE<br/>NUSANTARA<br/>FESTIVAL</h3>
                     </div>
                   </div>

                   {/* Row 2 */}
                   <div className="col-span-2 row-span-1 relative rounded-2xl overflow-hidden group bg-light-gray">
                     <Image src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=600" alt="Illustration" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                     <div className="absolute top-3 right-3 bg-accent/90 text-[#111111] text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 z-10">
                       <ShieldCheck className="w-3 h-3" /> Certified Original
                     </div>
                     <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg z-10">Illustration</div>
                   </div>
                   <div className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden group bg-light-gray">
                     <Image src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400" alt="UI UX Design" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                     <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg">UI/UX Design</div>
                   </div>

                   {/* Row 3 */}
                   <div className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden group bg-light-gray">
                     <Image src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=400" alt="Traditional Art" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                     <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg">Traditional Art</div>
                   </div>
                   <div className="col-span-2 row-span-1 relative rounded-2xl overflow-hidden group bg-light-gray">
                     <Image src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600" alt="3D Design" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                     <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg">3D Design</div>
                   </div>
                   <div className="col-span-1 row-span-1 relative rounded-2xl overflow-hidden group bg-light-gray">
                     <Image src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=400" alt="Motion & Video" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                     <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                       <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white">
                         <Play className="w-4 h-4 fill-white" />
                       </div>
                     </div>
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                     <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg z-10">Motion & Video</div>
                   </div>
                 </div>

                 {/* Slider Indicator */}
                 <div className="flex items-center justify-center gap-3 mt-6">
                   <button className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white/50 hover:bg-white/20 hover:text-white transition-colors">
                     <ChevronLeft className="w-3 h-3" />
                   </button>
                   <div className="w-10 h-1 bg-accent rounded-full"></div>
                   <div className="w-10 h-1 bg-white/20 rounded-full"></div>
                   <div className="w-10 h-1 bg-white/20 rounded-full"></div>
                   <button className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white/50 hover:bg-white/20 hover:text-white transition-colors">
                     <ChevronRight className="w-3 h-3" />
                   </button>
                 </div>
               </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. EXPLORE DISCIPLINES */}
      <section className="py-20 bg-white relative">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeIn}>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-3">Explore Creative Fields</h2>
              <p className="text-dark-gray/70 text-base font-light">
                Discover talented creators and inspiring works<br className="hidden md:block" />from various creative disciplines.
              </p>
            </motion.div>
            <motion.div variants={fadeIn}>
              <Link href="/categories" className="flex items-center text-sm font-bold text-primary hover:text-accent transition-colors mt-4 md:mt-0">
                View All Fields <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </motion.div>
          </motion.div>
          
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-9 gap-4"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            {creativeFields.map((cat) => (
              <motion.div key={cat.name} variants={fadeIn}>
                <Link href={`/explore?category=${cat.name}`} className="group flex flex-col items-center justify-center text-center p-6 rounded-2xl border border-light-gray hover:border-accent hover:shadow-lg hover:shadow-accent/5 transition-all duration-300">
                  <cat.icon className="w-8 h-8 text-accent mb-3 group-hover:scale-110 transition-transform duration-300 stroke-[1.5]" />
                  <h3 className="font-bold text-primary text-xs mb-1 line-clamp-1">{cat.name}</h3>
                  <p className="text-[10px] font-medium text-muted">{cat.creators} Creators</p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. FEATURED WORKS */}
      <section className="py-20 bg-[#F9FAFB]">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeIn} className="font-serif text-3xl md:text-4xl font-bold text-primary">Featured Creative Works</motion.h2>
            
            {/* Filter Pills */}
            <motion.div variants={fadeIn} className="flex flex-wrap gap-2 md:flex-1 md:justify-center overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
              {['All', 'Branding', 'Graphic Design', 'Photography', 'Illustration', 'UI/UX', 'Digital Art', 'Certified Originals'].map((filter, i) => (
                <button key={filter} className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${i === 0 ? 'bg-primary text-white' : 'bg-transparent border border-light-gray text-dark-gray hover:border-primary hover:text-primary'}`}>
                  {filter}
                </button>
              ))}
            </motion.div>

            <motion.div variants={fadeIn}>
              <Link href="/explore" className="hidden md:flex items-center text-sm font-bold text-primary hover:text-accent transition-colors shrink-0">
                Explore All Works <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            {featuredWorks.map((work, i) => (
              <motion.div key={i} variants={fadeIn} className="group bg-white rounded-2xl overflow-hidden border border-light-gray hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image src={work.image} alt={work.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  {work.certified && (
                    <div className="absolute top-3 left-3 bg-accent text-[#111111] text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 shadow-md">
                      <ShieldCheck className="w-3 h-3" /> Certified Original
                    </div>
                  )}
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-bold text-primary text-sm mb-1 line-clamp-1">{work.title}</h3>
                  <p className="text-xs text-dark-gray/70 mb-2 font-medium">by {work.author}</p>
                  <p className="text-[10px] text-muted mb-4">{work.category}</p>
                  <div className="mt-auto flex items-center justify-between border-t border-light-gray pt-3">
                    <div className="flex items-center text-xs text-dark-gray/80 font-medium">
                      <Heart className="w-3.5 h-3.5 mr-1 text-muted" /> {work.likes}
                    </div>
                    <button className="text-muted hover:text-primary transition-colors">
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. MEET FEATURED CREATORS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="flex justify-between items-end mb-10"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeIn} className="font-serif text-3xl md:text-4xl font-bold text-primary">Meet Featured Creators</motion.h2>
            <motion.div variants={fadeIn}>
              <Link href="/creators" className="flex items-center text-sm font-bold text-primary hover:text-accent transition-colors">
                View All Creators <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            {featuredCreators.map((creator, i) => (
              <motion.div key={i} variants={fadeIn} className="bg-white rounded-3xl border border-light-gray p-6 flex flex-col items-center text-center hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 relative group">
                {creator.certified && (
                  <div className="absolute top-4 right-4 text-accent">
                    <BadgeCheck className="w-5 h-5" />
                  </div>
                )}
                <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-transparent group-hover:border-accent transition-colors duration-300">
                  <Image src={creator.image} alt={creator.name} width={96} height={96} className="object-cover w-full h-full" />
                </div>
                <h3 className="font-bold text-primary text-lg mb-1 flex items-center justify-center gap-1">
                  {creator.name}
                </h3>
                <p className="text-xs font-medium text-dark-gray mb-1">{creator.role}</p>
                <p className="text-[10px] text-muted mb-4">{creator.location}</p>
                
                <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                  {creator.tags.map(tag => (
                    <span key={tag} className="text-[9px] bg-[#F9FAFB] border border-light-gray px-2 py-0.5 rounded-full text-dark-gray">{tag}</span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-xs font-bold text-primary mb-5">
                  <div className="flex flex-col items-center">
                    <span>{creator.works}</span>
                    <span className="text-[9px] text-muted font-normal">Works</span>
                  </div>
                  <div className="w-px h-6 bg-light-gray"></div>
                  <div className="flex flex-col items-center">
                    <Star className="w-3.5 h-3.5 text-accent" />
                    <span className="text-[9px] text-muted font-normal mt-0.5">Top Rated</span>
                  </div>
                </div>

                {creator.available ? (
                  <div className="text-[10px] font-bold text-success bg-success/10 px-3 py-1 rounded-full mb-4">
                    Available for Projects
                  </div>
                ) : creator.commission ? (
                  <div className="text-[10px] font-bold text-accent bg-accent/10 px-3 py-1 rounded-full mb-4">
                    Open for Commission
                  </div>
                ) : (
                  <div className="text-[10px] font-bold text-muted bg-light-gray px-3 py-1 rounded-full mb-4">
                    Unavailable
                  </div>
                )}

                <Link href="/creators/profile" className="mt-auto w-full py-2.5 rounded-full border border-light-gray text-xs font-bold text-primary hover:border-primary transition-colors">
                  View Profile
                </Link>
              </motion.div>
            ))}

            {/* Become a Contributor Card */}
            <motion.div variants={fadeIn} className="bg-[#FAF9F6] rounded-3xl border border-accent/20 p-8 flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl"></div>
              <Users className="w-10 h-10 text-accent mb-4" strokeWidth={1.5} />
              <h3 className="font-serif text-2xl font-bold text-primary mb-2">Become a<br/>G-Project Contributor</h3>
              <p className="text-xs text-dark-gray/80 mb-6 max-w-[200px] leading-relaxed">
                Build your creative profile, showcase your work, and get discovered.
              </p>
              
              <div className="relative w-32 h-48 mb-6 mx-auto perspective-1000">
                <div className="absolute inset-0 bg-white rounded-2xl shadow-xl border border-light-gray overflow-hidden transform rotate-y-[-10deg] rotate-x-[5deg]">
                  <div className="h-6 bg-light-gray border-b border-white/20 flex items-center justify-center">
                    <div className="w-8 h-1 bg-dark-gray/20 rounded-full"></div>
                  </div>
                  <div className="p-3">
                    <div className="w-10 h-10 bg-accent/20 rounded-full mb-2 mx-auto"></div>
                    <div className="h-2 w-16 bg-light-gray rounded-full mx-auto mb-1"></div>
                    <div className="h-1.5 w-12 bg-light-gray rounded-full mx-auto mb-4"></div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="h-12 bg-light-gray rounded-lg"></div>
                      <div className="h-12 bg-light-gray rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </div>

              <Link href="/join" className="w-full py-3 rounded-full bg-accent text-primary text-sm font-bold hover:bg-primary hover:text-white transition-colors mt-auto relative z-10">
                Join as Creator
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 5. DARK BANNER */}
      <motion.section
        className="py-12 bg-[#161616] border-y border-white/10"
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
        variants={fadeIn}
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left divide-x divide-white/10"
            variants={staggerContainer}
          >
            <motion.div variants={fadeIn} className="flex flex-col items-center md:items-start md:pl-4 first:pl-0 border-l-0">
              <User className="w-8 h-8 text-accent mb-4" strokeWidth={1.5} />
              <h3 className="text-white font-bold text-sm mb-2 uppercase tracking-wide">SHOWCASE YOUR EXPERTISE</h3>
              <p className="text-xs text-white/60 font-light leading-relaxed">Build a professional profile and present your strongest creative projects to the world.</p>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col items-center md:items-start pl-0 md:pl-8">
              <Users className="w-8 h-8 text-accent mb-4" strokeWidth={1.5} />
              <h3 className="text-white font-bold text-sm mb-2 uppercase tracking-wide">CONNECT AND COLLABORATE</h3>
              <p className="text-xs text-white/60 font-light leading-relaxed">Meet creators, clients, studios, and collaborators from various creative disciplines.</p>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col items-center md:items-start pl-0 md:pl-8">
              <Eye className="w-8 h-8 text-accent mb-4" strokeWidth={1.5} />
              <h3 className="text-white font-bold text-sm mb-2 uppercase tracking-wide">GET DISCOVERED</h3>
              <p className="text-xs text-white/60 font-light leading-relaxed">Increase your visibility and open opportunities for commissions and professional projects.</p>
            </motion.div>
            <motion.div variants={fadeIn} className="flex flex-col items-center md:items-start pl-0 md:pl-8">
              <Fingerprint className="w-8 h-8 text-accent mb-4" strokeWidth={1.5} />
              <h3 className="text-white font-bold text-sm mb-2 uppercase tracking-wide">PRESERVE ORIGINALITY</h3>
              <p className="text-xs text-white/60 font-light leading-relaxed">Register eligible original works and preserve their identity with digital certification.</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* 6. HOW IT WORKS & CERTIFICATION */}
      <section className="py-24 bg-[#FAF9F6]">
        <div className="container mx-auto px-4 md:px-8">

          {/* Section Header */}
          <motion.div
            className="text-center mb-16"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            variants={fadeIn}
          >
            <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase mb-4">THE PLATFORM</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary leading-tight">
              Built for Creators.<br />
              <span className="text-primary/30 italic font-light">Trusted by Everyone.</span>
            </h2>
          </motion.div>

          <motion.div
            className="grid lg:grid-cols-2 gap-6"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
          >
            
            {/* Left: How it works */}
            <motion.div variants={fadeIn} className="bg-white p-8 md:p-10 rounded-[2rem] border border-light-gray flex flex-col shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-primary mb-2">How G-Project Works</h2>
              <p className="text-sm text-dark-gray/60 mb-10 font-light">From profile to certified original — four steps to grow your creative presence.</p>
              
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-6">For Creators</p>
              <div className="grid grid-cols-2 gap-6 mb-10 flex-1">
                {[
                  { step: '01', title: 'Create Your Profile', desc: 'Build your identity and highlight your creative skills.' },
                  { step: '02', title: 'Publish Your Best Work', desc: 'Upload projects, share your process, and tell your story.' },
                  { step: '03', title: 'Connect and Collaborate', desc: 'Find opportunities, work together, and grow your network.' },
                  { step: '04', title: 'Certify Eligible Originals', desc: 'Register your original works and get verified authenticity.' }
                ].map((item) => (
                  <div key={item.step} className="relative group">
                    <div className="font-serif text-4xl font-bold text-primary/10 group-hover:text-accent/30 transition-colors leading-none mb-3">{item.step}</div>
                    <h4 className="font-bold text-primary text-sm mb-2 leading-tight">{item.title}</h4>
                    <p className="text-xs text-dark-gray/60 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-light-gray pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted mb-2">For Clients</p>
                  <p className="text-sm font-bold text-primary mb-1">Looking for creative talent?</p>
                  <p className="text-xs text-dark-gray/60 leading-relaxed">Explore portfolios, discover suitable creators, and start a conversation directly.</p>
                </div>
                <Link href="/creators" className="shrink-0 px-6 py-3 bg-primary text-white text-xs font-bold rounded-full hover:bg-accent hover:text-primary transition-colors">
                  Find a Creator
                </Link>
              </div>
            </motion.div>

            {/* Right: Certification */}
            <motion.div variants={fadeIn} className="bg-white p-8 md:p-10 rounded-[2rem] border border-light-gray relative overflow-hidden flex flex-col justify-between shadow-sm">
              {/* Decorative glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-accent bg-accent/10 border border-accent/20 px-3 py-1.5 rounded-full mb-6">
                  <ShieldCheck className="w-3.5 h-3.5" /> Artwork Certification
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4 leading-tight">
                  Every Original Deserves<br/>a Verifiable Identity.
                </h2>
                <p className="text-sm text-dark-gray/70 mb-8 font-light leading-relaxed">
                  Eligible original works can be registered in the G-Project archive and issued a unique artwork ID, Certificate of Authenticity, and permanent public record.
                </p>
                
                <div className="grid grid-cols-2 gap-3 mb-10">
                  {[
                    'Unique artwork ID', 'Digital certificate',
                    'QR-based verification', 'Medium & dimensions',
                    'Creator attribution', 'Public record',
                  ].map((feat, i) => (
                    <div key={i} className="flex items-center gap-2.5 bg-[#FAF9F6] border border-light-gray rounded-xl px-3 py-2.5">
                      <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span className="text-xs font-medium text-primary">{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  <Link href="/certification" className="px-6 py-3 bg-accent text-primary text-xs font-bold rounded-full hover:bg-primary hover:text-white transition-colors">
                    Learn About Certification
                  </Link>
                  <Link href="/verify" className="px-6 py-3 bg-white border border-light-gray text-primary text-xs font-bold rounded-full hover:border-primary transition-colors">
                    Verify Artwork
                  </Link>
                </div>
              </div>

              {/* Certificate Mockup */}
              <div className="hidden lg:block absolute -right-6 -bottom-8 w-52 h-64 pointer-events-none">
                <div className="w-full h-full bg-[#f5f0e8] border border-[#d5cbb8] shadow-2xl shadow-primary/20 rounded-lg transform rotate-[4deg] p-5 flex flex-col items-center">
                  <div className="w-8 h-8 border border-accent/40 rounded-full mb-3 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4 text-accent/60" />
                  </div>
                  <div className="font-serif text-sm text-[#2a2a2a] text-center mb-0.5 font-bold tracking-wider">CERTIFICATE</div>
                  <div className="text-[7px] tracking-widest uppercase text-[#888] mb-4">of Authenticity</div>
                  <div className="w-full h-16 bg-[#e8e2d6] rounded mb-3"></div>
                  <div className="w-full space-y-1.5">
                    <div className="h-1 bg-[#d5cbb8] rounded-full w-2/3 mx-auto"></div>
                    <div className="h-1 bg-[#d5cbb8] rounded-full w-1/2 mx-auto"></div>
                    <div className="h-1 bg-[#d5cbb8] rounded-full w-3/4 mx-auto"></div>
                  </div>
                  <div className="mt-3 w-10 h-10 bg-[#e8e2d6] rounded flex items-center justify-center mx-auto">
                    <div className="w-6 h-6 grid grid-cols-3 gap-px">
                      {Array.from({length: 9}).map((_,i) => <div key={i} className="bg-[#2a2a2a] rounded-[1px]"></div>)}
                    </div>
                  </div>
                </div>
              </div>

            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 7. QUICK VERIFICATION */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="bg-[#161616] rounded-3xl p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center shrink-0 border border-accent/20">
                <ShieldCheck className="w-8 h-8 text-accent" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-white mb-1">Quick Verification</h2>
                <p className="text-sm text-white/60 font-light">Verify the authenticity of any artwork instantly.</p>
              </div>
            </div>
            
            <div className="flex-1 w-full max-w-xl">
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="text" 
                  placeholder="Enter artwork ID or certificate code" 
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white text-sm focus:outline-none focus:border-accent"
                />
                <button className="px-8 py-4 bg-accent text-primary font-bold text-sm rounded-full hover:bg-white transition-colors whitespace-nowrap">
                  Verify Now
                </button>
              </div>
              <p className="text-[10px] text-white/40 mt-3 ml-4">Example: GP-2026-0001</p>
            </div>

            <div className="hidden lg:flex items-center gap-4 border-l border-white/10 pl-8">
               <ShieldCheck className="w-6 h-6 text-white/40" />
               <p className="text-xs text-white/60 font-light">Secure. Fast. Trusted.<br/>Every verification is recorded<br/>in our secure archive.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. STORIES / TESTIMONIALS */}
      <section className="py-24 bg-[#F9FAFB]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary">Stories from the Creative Community</h2>
            <Link href="/blog" className="hidden md:flex items-center text-sm font-bold text-primary hover:text-accent transition-colors">
              View All Stories <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                text: "G-Project helped my works reach the right audience. I've received amazing opportunities and met incredible collaborators.",
                name: "RedScarf", role: "Traditional Artist", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100"
              },
              {
                text: "The community is supportive and the certification system gives my original works the recognition they truly deserve.",
                name: "Ario Pratama", role: "Photographer", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100"
              },
              {
                text: "I found the perfect designer for our brand project through G-Project. The process was smooth, professional, and inspiring.",
                name: "Amelia W.", role: "Brand Manager", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100"
              }
            ].map((story, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-light-gray shadow-sm hover:shadow-md transition-shadow relative">
                <div className="text-6xl font-serif text-accent/20 absolute top-4 left-6 leading-none">"</div>
                <p className="text-sm text-dark-gray/90 leading-relaxed relative z-10 mb-8 pt-4 font-medium">
                  {story.text}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Image src={story.img} alt={story.name} width={40} height={40} className="rounded-full object-cover w-10 h-10" />
                    <div>
                      <h4 className="font-bold text-primary text-xs">{story.name}</h4>
                      <p className="text-[10px] text-muted">{story.role}</p>
                    </div>
                  </div>
                  <div className="flex text-accent">
                    {[1,2,3,4,5].map(star => <Star key={star} className="w-3 h-3 fill-accent" />)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
