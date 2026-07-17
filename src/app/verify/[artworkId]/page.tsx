import Link from 'next/link';
import { BadgeCheck, Download, Share2, AlertCircle, Info, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

export default function VerificationPage({ params }: { params: { artworkId: string } }) {
  // Mock data for the verification page based on the prompt
  const artwork = {
    id: params.artworkId,
    title: 'Ethereal Silence',
    creator: 'Sarah Jenkins',
    category: 'Digital Art',
    medium: 'Digital Illustration (Procreate)',
    dimensions: '4000 x 6000 px',
    completionDate: 'October 12, 2025',
    edition: 'Original (1 of 1)',
    registrationDate: 'October 15, 2025',
    status: 'Verified Original',
    certificateCode: 'CERT-GP-2026-0482',
    owner: 'Private Collector',
    history: [
      { date: 'Oct 15, 2025', action: 'Registered by Sarah Jenkins' },
      { date: 'Oct 16, 2025', action: 'Certificate Issued' },
      { date: 'Nov 02, 2025', action: 'Ownership Transferred to Private Collector' }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800'
  };

  return (
    <div className="min-h-screen bg-background">
      
      {/* Verification Status Header */}
      <div className="bg-success text-white py-12">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
            <ShieldCheck className="w-10 h-10 text-white" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">{artwork.status}</h1>
          <p className="text-white/80 max-w-lg mx-auto text-lg">
            This artwork is registered as an authentic original work in the G-Project archive.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Left Column - Artwork Preview */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-2xl p-4 border border-light-gray shadow-sm">
              <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-light-gray mb-4">
                <Image 
                  src={artwork.imageUrl} 
                  alt={artwork.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-center pb-2">
                <h3 className="font-serif text-xl font-bold text-primary mb-1">{artwork.title}</h3>
                <p className="text-dark-gray text-sm">By {artwork.creator}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-dark-gray/20 bg-white px-4 py-3 text-sm font-semibold text-primary hover:border-accent hover:text-accent transition-all">
                <Download className="w-4 h-4" /> Certificate
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-dark-gray/20 bg-white px-4 py-3 text-sm font-semibold text-primary hover:border-accent hover:text-accent transition-all">
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>
          </div>

          {/* Right Column - Details & Provenance */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Artwork Identity */}
            <div className="bg-white rounded-2xl border border-light-gray p-8 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-primary mb-6 flex items-center">
                <BadgeCheck className="w-6 h-6 text-accent mr-3" />
                Artwork Identity
              </h2>
              
              <div className="grid sm:grid-cols-2 gap-y-6 gap-x-12">
                <div>
                  <div className="text-xs text-muted uppercase tracking-wider mb-1">Archive Code (ID)</div>
                  <div className="font-mono font-medium text-primary bg-light-gray/50 px-3 py-1.5 rounded inline-block">{artwork.id}</div>
                </div>
                <div>
                  <div className="text-xs text-muted uppercase tracking-wider mb-1">Certificate Code</div>
                  <div className="font-mono font-medium text-primary bg-light-gray/50 px-3 py-1.5 rounded inline-block">{artwork.certificateCode}</div>
                </div>
                <div>
                  <div className="text-xs text-muted uppercase tracking-wider mb-1">Creator</div>
                  <div className="font-medium text-primary">{artwork.creator}</div>
                </div>
                <div>
                  <div className="text-xs text-muted uppercase tracking-wider mb-1">Category</div>
                  <div className="font-medium text-primary">{artwork.category}</div>
                </div>
                <div>
                  <div className="text-xs text-muted uppercase tracking-wider mb-1">Medium</div>
                  <div className="font-medium text-primary">{artwork.medium}</div>
                </div>
                <div>
                  <div className="text-xs text-muted uppercase tracking-wider mb-1">Dimensions</div>
                  <div className="font-medium text-primary">{artwork.dimensions}</div>
                </div>
                <div>
                  <div className="text-xs text-muted uppercase tracking-wider mb-1">Edition</div>
                  <div className="font-medium text-primary">{artwork.edition}</div>
                </div>
                <div>
                  <div className="text-xs text-muted uppercase tracking-wider mb-1">Completion Date</div>
                  <div className="font-medium text-primary">{artwork.completionDate}</div>
                </div>
              </div>
            </div>

            {/* Provenance Record */}
            <div className="bg-white rounded-2xl border border-light-gray p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-2xl font-bold text-primary">Provenance Record</h2>
                <div className="flex items-center text-xs font-medium text-muted bg-light-gray/50 px-3 py-1.5 rounded-full">
                  <Info className="w-3.5 h-3.5 mr-1.5" />
                  Tamper-resistant log
                </div>
              </div>
              
              <div className="mb-8 p-4 bg-light-gray/30 rounded-xl border border-light-gray flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold text-sm">C</span>
                </div>
                <div>
                  <div className="text-xs text-muted uppercase tracking-wider mb-1">Current Owner</div>
                  <div className="font-bold text-primary text-lg">{artwork.owner}</div>
                  <p className="text-sm text-dark-gray mt-1">Verified on {artwork.history[artwork.history.length -1].date}</p>
                </div>
              </div>

              <div className="relative pl-6 border-l-2 border-light-gray space-y-8 ml-2">
                {artwork.history.slice().reverse().map((record, idx) => (
                  <div key={idx} className="relative">
                    <div className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full border-4 border-white ${idx === 0 ? 'bg-accent' : 'bg-dark-gray/30'}`}></div>
                    <div className="text-sm font-bold text-primary mb-1">{record.action}</div>
                    <div className="text-xs text-muted">{record.date}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
      
      {/* Verify Another */}
      <div className="bg-primary py-16 text-center">
        <div className="container mx-auto px-4 md:px-8">
          <h3 className="font-serif text-2xl font-bold text-white mb-6">Verify Another Artwork</h3>
          <form className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <input 
              type="text" 
              placeholder="Enter Artwork ID or Certificate Code" 
              className="w-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 rounded-full px-6 py-4 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
            />
            <button type="submit" className="rounded-full bg-accent px-8 py-4 text-sm font-bold text-primary hover:bg-accent-soft transition-colors whitespace-nowrap">
              Verify
            </button>
          </form>
        </div>
      </div>

    </div>
  );
}
