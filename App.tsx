import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Cursor from './components/ui/Cursor';
import ChatBot from './components/ChatBot';
import LoadingScreen from './components/LoadingScreen';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import { DataProvider } from './context/DataContext';

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState<'home' | 'admin'>('home');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  // Robust Hash Router
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      // Only switch to admin view if hash is EXACTLY #admin
      if (hash === '#admin') {
        setView('admin');
      } else {
        // Default to home for empty hash, #home, #about, etc.
        setView('home');
      }
    };

    // Check initial hash
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Auto-logout timer
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isAdminAuthenticated) {
      timer = setTimeout(() => {
        setIsAdminAuthenticated(false);
        alert("Session expired. Please login again.");
      }, 10 * 60 * 1000); // 10 minutes
    }
    return () => clearTimeout(timer);
  }, [isAdminAuthenticated]);

  const handleAdminLogin = () => {
    setIsAdminAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    window.location.hash = '';
    setView('home');
  };

  return (
    <div className="bg-dark-bg text-white selection:bg-neon-blue selection:text-black min-h-screen">
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {!isLoading && (
        <>
          {/* Cursor is rendered globally so it works in both Admin and Home views */}
          <div className="hidden md:block">
            <Cursor />
          </div>

          {view === 'admin' ? (
            !isAdminAuthenticated ? (
              <AdminLogin onLogin={handleAdminLogin} />
            ) : (
              <AdminDashboard onLogout={handleLogout} />
            )
          ) : (
            <>
              <Navbar />
              <main>
                <Hero />
                <About />
                <Projects />
                <Services />
                <Testimonials />
                <Contact />
              </main>
              <ChatBot />
            </>
          )}
        </>
      )}
    </div>
  );
}

function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}

export default App;