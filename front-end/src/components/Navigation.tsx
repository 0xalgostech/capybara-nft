import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { PopupNotification } from './PopupNotification';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

export const Navigation: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [isClansOpen, setIsClansOpen] = useState(false);
  const [isFAQOpen, setIsFAQOpen] = useState(false);
  const [isMobileClansOpen, setIsMobileClansOpen] = useState(false);
  const [isMobileFAQOpen, setIsMobileFAQOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLDivElement>(null);
  const clansDropdownRef = useRef<HTMLDivElement>(null);
  const clansTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }

      // Close clan dropdown when clicking outside
      if (clansDropdownRef.current && !clansDropdownRef.current.contains(event.target as Node) && isClansOpen) {
        setIsClansOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      // Clear any pending timeouts when component unmounts
      if (clansTimeoutRef.current) {
        clearTimeout(clansTimeoutRef.current);
      }
    };
  }, [isClansOpen]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleMobileClans = () => {
    setIsMobileClansOpen(!isMobileClansOpen);
  };

  const toggleMobileFAQ = () => {
    setIsMobileFAQOpen(!isMobileFAQOpen);
  };

  const handleComingSoon = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  const handleClansMouseEnter = () => {
    // Clear any pending timeout to close the dropdown
    if (clansTimeoutRef.current) {
      clearTimeout(clansTimeoutRef.current);
      clansTimeoutRef.current = null;
    }
    setIsClansOpen(true);
  };

  const handleClansMouseLeave = () => {
    // Set a timeout before closing to give user time to move to dropdown
    clansTimeoutRef.current = setTimeout(() => {
      setIsClansOpen(false);
    }, 300);
  };

  // Allow clicking on the Clans button to toggle dropdown
  const toggleClansDropdown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsClansOpen(!isClansOpen);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/90 backdrop-blur-md border-b border-indigo-500/20" ref={navRef}>
      <PopupNotification show={showPopup} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/"
              className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 hover:from-indigo-300 hover:to-purple-300 transition-all"
            >
              Cosmic Capybaras
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center flex-1 px-8">
            <div className="flex justify-between items-center w-full space-x-1 lg:space-x-2">
              <NavLink to="/" isActive={isActive('/')}>
                Home
              </NavLink>

              <NavLink to="/about" isActive={isActive('/about')}>
                About
              </NavLink>

              <NavLink to="/lore" isActive={isActive('/lore')}>
                Lore
              </NavLink>

              <NavLink to="/pro-pass" isActive={isActive('/pro-pass')}>
                Pro Pass
              </NavLink>

              {/* Improved Clans Dropdown */}
              <div
                className="relative flex items-center justify-center"
                ref={clansDropdownRef}
                onMouseEnter={handleClansMouseEnter}
                onMouseLeave={handleClansMouseLeave}
              >
                <button
                  onClick={toggleClansDropdown}
                  className={`h-full px-3 py-2 rounded-md text-sm font-medium flex items-center justify-center w-full ${isActive('/clans') || isActive('/voidbeasts')
                    ? 'text-indigo-400'
                    : 'text-gray-300 hover:text-indigo-400'
                    } transition-colors`}
                  aria-expanded={isClansOpen}
                  aria-haspopup="true"
                >
                  Clans
                  <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${isClansOpen ? 'rotate-180' : ''}`} />
                </button>

                {isClansOpen && (
                  <div
                    className="absolute top-full left-0 w-48 mt-1 bg-gray-800 rounded-md shadow-lg border border-indigo-500/20 overflow-hidden"
                    onMouseEnter={handleClansMouseEnter}
                    onMouseLeave={handleClansMouseLeave}
                  >
                    <div className="py-1">
                      <DropdownLink to="/clans" isActive={isActive('/clans')}>
                        Capybara Clans
                      </DropdownLink>
                      <DropdownLink to="/voidbeasts" isActive={isActive('/voidbeasts')}>
                        Voidbeast Clans
                      </DropdownLink>
                    </div>
                  </div>
                )}
              </div>

              <NavLink to="/sacred-waters" isActive={isActive('/sacred-waters')}>
                Sacred Waters
              </NavLink>


              <NavLink to="/community" isActive={isActive('/community')}>
                Community
              </NavLink>

              <NavLink to="/faq" isActive={isActive('/faq')}>
                FAQ
              </NavLink>


            </div>
          </div>

          {/* Connect Wallet Button */}
          <div className="hidden md:flex items-center">
            <WalletMultiButton />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-md text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">{isMobileMenuOpen ? 'Close menu' : 'Open menu'}</span>
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <div className="bg-gray-900 border-b border-indigo-500/20 shadow-lg shadow-indigo-500/5 pb-3">
          <div className="px-4 pt-2 pb-3 space-y-1">
            <MobileNavLink to="/" isActive={isActive('/')}>
              Home
            </MobileNavLink>

            <MobileNavLink to="/about" isActive={isActive('/about')}>
              About
            </MobileNavLink>

            <MobileNavLink to="/lore" isActive={isActive('/lore')}>
              Lore
            </MobileNavLink>

            <MobileNavLink to="/pro-pass" isActive={isActive('/pro-pass')}>
              Pro Pass
            </MobileNavLink>

            {/* Mobile Clans Dropdown */}
            <div>
              <button
                onClick={toggleMobileClans}
                className={`flex items-center justify-between w-full px-4 py-2 rounded-md text-base font-medium ${isActive('/clans') || isActive('/voidbeasts')
                  ? 'text-indigo-400 bg-gray-800'
                  : 'text-gray-300 hover:text-indigo-400 hover:bg-gray-800'
                  } transition-colors`}
              >
                <span>Clans</span>
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${isMobileClansOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <div
                className={`transition-all duration-200 ease-in-out overflow-hidden ${isMobileClansOpen ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'
                  }`}
              >
                <div className="pl-4 py-1 space-y-1 bg-gray-800/50 rounded-md mt-1 mx-2">
                  <MobileDropdownLink to="/clans" isActive={isActive('/clans')}>
                    Capybara Clans
                  </MobileDropdownLink>
                  <MobileDropdownLink to="/voidbeasts" isActive={isActive('/voidbeasts')}>
                    Voidbeast Clans
                  </MobileDropdownLink>
                </div>
              </div>
            </div>

            <MobileNavLink to="/sacred-waters" isActive={isActive('/sacred-waters')}>
              Sacred Waters
            </MobileNavLink>

            <div>
              <button
                onClick={toggleMobileFAQ}
                className={`flex items-center justify-between w-full px-4 py-2 rounded-md text-base font-medium ${isActive('/community') || isActive('/faq')
                  ? 'text-indigo-400 bg-gray-800'
                  : 'text-gray-300 hover:text-indigo-400 hover:bg-gray-800'
                  } transition-colors`}
              >
                <span>FAQ</span>
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${isMobileFAQOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <div
                className={`transition-all duration-200 ease-in-out overflow-hidden ${isMobileFAQOpen ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0'
                  }`}
              >
                <div className="pl-4 py-1 space-y-1 bg-gray-800/50 rounded-md mt-1 mx-2">
                  <MobileDropdownLink to="/community" isActive={isActive('/community')}>
                    Community
                  </MobileDropdownLink>
                  <MobileDropdownLink to="/faq" isActive={isActive('/faq')}>
                    FAQ
                  </MobileDropdownLink>
                </div>
              </div>
            </div>


            <div className="pt-2">
              <WalletMultiButton />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};


const NavLink: React.FC<{
  to: string;
  isActive: boolean;
  children: React.ReactNode
}> = ({ to, isActive, children }) => {
  return (
    <Link
      to={to}
      className={`relative h-16 px-3 flex items-center justify-center text-sm font-medium ${isActive
        ? 'text-indigo-400'
        : 'text-gray-300 hover:text-indigo-400'
        } transition-colors`}
    >
      <span>{children}</span>
      {isActive && (
        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-400" />
      )}
    </Link>
  );
};


const DropdownLink: React.FC<{
  to: string;
  isActive: boolean;
  children: React.ReactNode
}> = ({ to, isActive, children }) => {
  return (
    <Link
      to={to}
      className={`block px-4 py-3 text-sm ${isActive
        ? 'text-indigo-400 bg-gray-700'
        : 'text-gray-300 hover:text-indigo-400 hover:bg-gray-700'
        } transition-colors`}
    >
      {children}
    </Link>
  );
};


const MobileNavLink: React.FC<{
  to: string;
  isActive: boolean;
  children: React.ReactNode
}> = ({ to, isActive, children }) => {
  return (
    <Link
      to={to}
      className={`block px-4 py-2 rounded-md text-base font-medium ${isActive
        ? 'text-indigo-400 bg-gray-800'
        : 'text-gray-300 hover:text-indigo-400 hover:bg-gray-800'
        } transition-colors`}
    >
      {children}
    </Link>
  );
};


const MobileDropdownLink: React.FC<{
  to: string;
  isActive: boolean;
  children: React.ReactNode
}> = ({ to, isActive, children }) => {
  return (
    <Link
      to={to}
      className={`block px-4 py-2 rounded-md text-sm font-medium ${isActive
        ? 'text-indigo-400'
        : 'text-gray-300 hover:text-indigo-400'
        } transition-colors`}
    >
      {children}
    </Link>
  );
};

export default Navigation;