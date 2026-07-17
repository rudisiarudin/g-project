import Link from 'next/link';
import Image from 'next/image';
import { User, Image as ImageIcon, ShieldCheck, Users, Globe } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="text-secondary bg-[#0a0a0a]">
      {/* Stats Banner */}
      <div className="border-b border-white/10 bg-[#161616]">
        <div className="container mx-auto px-4 md:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 justify-between items-center text-center">
            <div className="flex flex-col items-center gap-3">
              <User className="w-8 h-8 text-accent" strokeWidth={1.5} />
              <div>
                <div className="text-3xl font-serif font-bold text-white mb-1">2,500+</div>
                <div className="text-xs text-white/60 uppercase tracking-widest font-medium">Active Creators</div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <ImageIcon className="w-8 h-8 text-accent" strokeWidth={1.5} />
              <div>
                <div className="text-3xl font-serif font-bold text-white mb-1">8,700+</div>
                <div className="text-xs text-white/60 uppercase tracking-widest font-medium">Published Works</div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-accent" strokeWidth={1.5} />
              <div>
                <div className="text-3xl font-serif font-bold text-white mb-1">1,200+</div>
                <div className="text-xs text-white/60 uppercase tracking-widest font-medium">Certified Originals</div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Users className="w-8 h-8 text-accent" strokeWidth={1.5} />
              <div>
                <div className="text-3xl font-serif font-bold text-white mb-1">18,000+</div>
                <div className="text-xs text-white/60 uppercase tracking-widest font-medium">Collaborations</div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3 col-span-2 md:col-span-1 lg:col-span-1">
              <Globe className="w-8 h-8 text-accent" strokeWidth={1.5} />
              <div>
                <div className="text-3xl font-serif font-bold text-white mb-1">120+</div>
                <div className="text-xs text-white/60 uppercase tracking-widest font-medium">Creative Fields & Locations</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-white py-32 border-b border-light-gray relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="text-center container mx-auto px-4 md:px-8 relative z-10">
          <p className="text-xs font-bold tracking-[0.2em] text-accent uppercase mb-6">READY TO START?</p>
          
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-primary mb-6 leading-[1.1]">
            Your Creativity <br />
            <span className="text-accent italic font-light">Deserves To Be Seen.</span>
          </h2>
          
          <p className="text-base text-dark-gray/60 max-w-lg mx-auto mb-12 font-light leading-relaxed">
            Join a growing community of creators. Showcase your expertise, build meaningful connections, and preserve your original works in a trusted archive.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link href="/join" className="rounded-full bg-accent px-10 py-4 text-sm font-bold text-primary shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5 transition-all duration-300">
              Join as Creator
            </Link>
            <Link href="/explore" className="rounded-full border border-dark-gray/20 bg-transparent px-10 py-4 text-sm font-bold text-primary hover:border-primary hover:bg-primary hover:text-white transition-all duration-300">
              Explore the Community
            </Link>
          </div>
        </div>
      </div>
      {/* End CTA */}

      <div className="pt-16 pb-16">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Brand & Description */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group w-fit">
              <Image 
                src="/logo.png" 
                alt="G-Project Logo" 
                width={36} 
                height={36} 
                className="object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity" 
              />
              <div className="flex flex-col items-center justify-center pt-0.5">
                <span className="font-logo text-xl font-bold tracking-[0.15em] text-white leading-none">
                  G-PROJECT
                </span>
                <div className="flex items-center justify-center gap-1.5 mt-1 w-full">
                  <div className="h-[1px] bg-white flex-1"></div>
                  <span className="font-logo text-[0.55rem] font-bold tracking-[0.2em] text-white leading-none">
                    EST. 2026
                  </span>
                  <div className="h-[1px] bg-white flex-1"></div>
                </div>
              </div>
            </Link>
            <p className="text-light-gray/80 max-w-sm mb-8 leading-relaxed">
              A creative network dedicated to empowering creators, celebrating original works, and preserving authenticity for the future.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-dark-gray flex items-center justify-center hover:bg-accent transition-colors text-white" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-dark-gray flex items-center justify-center hover:bg-accent transition-colors text-white" aria-label="TikTok">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-dark-gray flex items-center justify-center hover:bg-accent transition-colors text-white" aria-label="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-dark-gray flex items-center justify-center hover:bg-accent transition-colors text-white" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </Link>
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h4 className="font-sans font-semibold text-white mb-6 uppercase tracking-wider text-sm">Explore</h4>
            <ul className="space-y-4">
              <li><Link href="/explore" className="text-light-gray/70 hover:text-white transition-colors">Works</Link></li>
              <li><Link href="/creators" className="text-light-gray/70 hover:text-white transition-colors">Creators</Link></li>
              <li><Link href="/projects" className="text-light-gray/70 hover:text-white transition-colors">Projects</Link></li>
              <li><Link href="/certified" className="text-light-gray/70 hover:text-white transition-colors">Certified Originals</Link></li>
              <li><Link href="/categories" className="text-light-gray/70 hover:text-white transition-colors">Categories</Link></li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-sans font-semibold text-white mb-6 uppercase tracking-wider text-sm">Resources</h4>
            <ul className="space-y-4">
              <li><Link href="/how-it-works" className="text-light-gray/70 hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href="/help" className="text-light-gray/70 hover:text-white transition-colors">Help Center</Link></li>
              <li><Link href="/certification-guide" className="text-light-gray/70 hover:text-white transition-colors">Certification Guide</Link></li>
              <li><Link href="/guidelines" className="text-light-gray/70 hover:text-white transition-colors">Community Guidelines</Link></li>
              <li><Link href="/pricing" className="text-light-gray/70 hover:text-white transition-colors">Pricing</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-sans font-semibold text-white mb-6 uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-light-gray/70 hover:text-white transition-colors">About</Link></li>
              <li><Link href="/blog" className="text-light-gray/70 hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/careers" className="text-light-gray/70 hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="/partners" className="text-light-gray/70 hover:text-white transition-colors">Partners</Link></li>
              <li><Link href="/contact" className="text-light-gray/70 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-dark-gray/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-light-gray/50 text-sm">
            &copy; {currentYear} G-Project. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/terms" className="text-light-gray/50 hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="text-light-gray/50 hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/copyright" className="text-light-gray/50 hover:text-white transition-colors">Copyright Policy</Link>
            <Link href="/certification-policy" className="text-light-gray/50 hover:text-white transition-colors">Certification Policy</Link>
          </div>
        </div>
      </div>
    </div>
    </footer>
  );
}
