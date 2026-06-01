/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ChefSpecials from './components/ChefSpecials';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import BookingSection from './components/BookingSection';
import ReviewsSection from './components/ReviewsSection';
import Footer from './components/Footer';
import AdminPortal from './components/AdminPortal';
import { useFirebase } from './context/FirebaseContext';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const { userProfile } = useFirebase();

  // Smooth scroll helper
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset for sticky navbar
      const yOffset = -70;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleOpenBooking = () => {
    handleNavigate('booking');
  };

  // Setup simple scroll spy to auto-update active navbar links based on scroll position
  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = ['hero', 'specials', 'menu', 'about', 'gallery', 'booking', 'reviews', ...(userProfile?.role === 'admin' ? ['admin-portal'] : [])];
      const scrollPos = window.scrollY + 120; // threshold offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  return (
    <div className="bg-stone-950 min-h-screen text-stone-105 selection:bg-amber-500 selection:text-stone-950 overflow-x-hidden">
      {/* Absolute top blur background effects */}
      <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-amber-500/10 to-transparent pointer-events-none z-10"></div>
      
      {/* Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
      />

      {/* Main Single-View Layout Blocks */}
      <main className="relative">
        <Hero onNavigate={handleNavigate} />
        
        <ChefSpecials onNavigate={handleNavigate} />
        
        <MenuSection />
        
        <AboutSection />
        
        <GallerySection />
        
        <BookingSection />
        
        <ReviewsSection />
        
        {userProfile?.role === 'admin' && <AdminPortal />}
      </main>

      {/* Footer Branding Block */}
      <Footer
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
      />
    </div>
  );
}

