import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUserStore } from '@/store/userStore';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user } = useUserStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Templates', href: '/app/templates' },
    { label: 'Features', href: '/#features' },
    { label: 'Pricing', href: '/pricing' },
  ];

  const isLandingPage = location.pathname === '/';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${isScrolled || !isLandingPage
          ? 'bg-[#161617]/80 backdrop-blur-md border-b border-white/5 h-[48px]'
          : 'bg-transparent h-[48px]'
          }`}
      >
        <div className="w-full max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-white font-medium text-[13px] tracking-wide hover:opacity-80 transition-opacity">ResumeAI</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-[#E8E8ED] hover:text-white text-[12px] font-normal transition-colors tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-[#86868b] text-[12px]">Hi, {user?.name}</span>
                <Link
                  to="/app"
                  className="bg-white text-black hover:bg-white/90 rounded-full px-3 py-1 text-[12px] font-medium transition-all"
                >
                  Dashboard
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  to="/login"
                  className="text-[#E8E8ED] hover:text-white text-[12px] font-normal transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="bg-[#0071e3] hover:bg-[#0077ED] text-white rounded-full px-3 py-1 text-[12px] font-medium transition-all"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-[#E8E8ED] p-1"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[99] bg-[#0B0D10]/95 backdrop-blur-2xl md:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-white text-3xl font-medium tracking-tight"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <Button
                size="lg"
                className="bg-white text-black hover:bg-white/90 rounded-full mt-4 px-8 text-lg"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  navigate('/app');
                }}
              >
                Dashboard
              </Button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-white text-3xl font-medium tracking-tight"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Log in
                </Link>
                <Button
                  size="lg"
                  className="bg-white text-black hover:bg-white/90 rounded-full mt-4 px-8 text-lg"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigate('/signup');
                  }}
                >
                  Get Started
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
