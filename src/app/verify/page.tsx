import Link from 'next/link';
import { Search, BadgeCheck, ShieldAlert } from 'lucide-react';
import { redirect } from 'next/navigation';

export default function VerifySearchPage({ searchParams }: { searchParams: { id?: string } }) {
  // If an ID was submitted, redirect to that specific page
  if (searchParams.id) {
    redirect(`/verify/${searchParams.id}`);
  }

  return (
    <div className="min-h-[80vh] bg-background flex flex-col items-center justify-center py-20 px-4">
      
      <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mb-8">
        <BadgeCheck className="w-10 h-10 text-accent" />
      </div>

      <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4 text-center">
        Artwork Verification
      </h1>
      
      <p className="text-dark-gray text-center max-w-xl mb-12 text-lg">
        Enter a G-Project Archive Code, Certificate Code, or unique Artwork ID to check the authenticity and provenance of a registered original work.
      </p>

      <div className="w-full max-w-2xl bg-white p-8 md:p-12 rounded-3xl border border-light-gray shadow-xl relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        
        <form action="/verify" method="GET" className="relative z-10">
          <div className="relative mb-6">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-muted" />
            <input 
              type="text" 
              name="id"
              required
              placeholder="e.g. GP-2026-0001 or CERT-GP..." 
              className="w-full bg-light-gray/30 border-2 border-light-gray text-primary placeholder:text-muted rounded-2xl pl-14 pr-6 py-5 text-lg focus:outline-none focus:border-accent focus:bg-white transition-all shadow-sm"
            />
          </div>
          
          <button type="submit" className="w-full rounded-2xl bg-primary py-5 text-lg font-bold text-secondary hover:bg-primary/90 transition-all shadow-md hover:shadow-lg flex justify-center items-center gap-2">
            Verify Authenticity <BadgeCheck className="w-5 h-5" />
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-light-gray/50 flex items-start gap-4 text-sm text-muted">
          <ShieldAlert className="w-5 h-5 flex-shrink-0 text-dark-gray/50" />
          <p>
            The G-Project verification system maintains an immutable, tamper-resistant digital ledger of original artworks. If an artwork does not appear in this database, it has not been certified by G-Project.
          </p>
        </div>
      </div>

    </div>
  );
}
