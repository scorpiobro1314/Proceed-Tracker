import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/community-partners", label: "Partners" },
  { href: "/news-events", label: "News & Events" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-[100dvh] flex flex-col font-sans text-foreground bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <img src="/imatter-logo.jpeg" alt="iMatter Academy Logo" className="h-12 w-auto rounded-full object-cover transition-transform group-hover:scale-105" />
            <span className="font-display font-bold text-xl text-primary hidden sm:inline-block">
              iMatter Academy
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-secondary",
                  location === link.href ? "text-secondary font-semibold" : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-4 ml-4 pl-4 border-l border-border">
              <Link href="/get-involved" className="text-sm font-medium text-primary hover:text-secondary transition-colors">
                Get Involved
              </Link>
              <Link href="/donate">
                <Button className="bg-secondary text-primary hover:bg-secondary/90 font-bold rounded-full px-6">
                  Donate Now
                </Button>
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-background absolute top-full left-0 w-full shadow-lg">
            <nav className="flex flex-col p-4 space-y-4">
              {NAV_LINKS.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "text-lg font-medium p-2 rounded-md hover:bg-muted",
                    location === link.href ? "text-secondary font-semibold bg-secondary/10" : "text-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t pt-4 flex flex-col gap-3">
                <Link href="/get-involved" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full justify-start text-lg h-12">
                    Get Involved
                  </Button>
                </Link>
                <Link href="/donate" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full bg-secondary text-primary hover:bg-secondary/90 text-lg font-bold h-12">
                    Donate Now
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      <footer className="bg-primary text-primary-foreground py-16 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-1 space-y-4">
              <Link href="/" className="flex items-center gap-2 bg-white rounded-full w-fit p-1 pr-4">
                <img src="/imatter-logo.jpeg" alt="iMatter Academy Logo" className="h-10 w-10 rounded-full object-cover" />
                <span className="font-display font-bold text-lg text-primary">
                  iMatter Academy
                </span>
              </Link>
              <p className="text-primary-foreground/80 mt-4 leading-relaxed">
                Empowering Leaders. Strengthening Families. Transforming Communities. Where possibility is the starting point.
              </p>
            </div>
            
            <div>
              <h3 className="font-display font-bold text-lg mb-4 text-secondary">Programs</h3>
              <ul className="space-y-2">
                <li><Link href="/programs" className="text-primary-foreground/80 hover:text-white transition-colors">iLead Academy</Link></li>
                <li><Link href="/programs" className="text-primary-foreground/80 hover:text-white transition-colors">Next Level Mentorship</Link></li>
                <li><Link href="/programs" className="text-primary-foreground/80 hover:text-white transition-colors">Financial Empowerment</Link></li>
                <li><Link href="/programs" className="text-primary-foreground/80 hover:text-white transition-colors">Future Bosses</Link></li>
                <li><Link href="/programs" className="text-primary-foreground/80 hover:text-white transition-colors">Leadership Conference</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg mb-4 text-secondary">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-primary-foreground/80 hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/community-partners" className="text-primary-foreground/80 hover:text-white transition-colors">Partners</Link></li>
                <li><Link href="/news-events" className="text-primary-foreground/80 hover:text-white transition-colors">News & Events</Link></li>
                <li><Link href="/resources" className="text-primary-foreground/80 hover:text-white transition-colors">Resources</Link></li>
                <li><Link href="/contact" className="text-primary-foreground/80 hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-lg mb-4 text-secondary">Get Involved</h3>
              <ul className="space-y-4">
                <li>
                  <Link href="/donate">
                    <Button className="w-full bg-secondary text-primary hover:bg-secondary/90 font-bold">
                      Donate Now
                    </Button>
                  </Link>
                </li>
                <li>
                  <Link href="/get-involved">
                    <Button variant="outline" className="w-full bg-transparent border-primary-foreground/20 text-white hover:bg-white/10">
                      Volunteer with Us
                    </Button>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/60">
            <p>&copy; {new Date().getFullYear()} iMatter Academy. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}