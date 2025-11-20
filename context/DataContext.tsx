import React, { createContext, useContext, useState, useEffect } from 'react';
import { SiteContent, Project, Service, Testimonial, ContactMessage } from '../types';
import { db } from '../services/firebase';
import { doc, onSnapshot, setDoc, updateDoc } from 'firebase/firestore';

const defaultContent: SiteContent = {
  hero: {
    headline: "Hi, I'm Zaheer",
    subHeadline: "Digital Creator | AI Prompt Specialist",
    tagline: "I build experiences, websites, visuals & AI-driven solutions.",
  },
  about: {
    bio: "Hi, I’m Zaheer. I work at the intersection of creativity and technology. I focus on AI prompts, website layout fixing, UI/UX improvements, design balance, and solving real technical issues. I love simple, clean solutions—whether it's fixing a footer glitch, improving a layout, creating a strong AI prompt, or solving a phone/PC problem.",
    skills: ["AI Prompt Engineering", "Artificial Intelligence", "Website Development", "Tech Support", "Digital Content Management", "UI/UX Fixing", "Concept Design"],
    role: "Digital Creator & AI Prompt Specialist",
    experienceYears: "2023 – Present",
    accomplishments: [
      { label: "AI Prompts Created", value: "100+" },
      { label: "Tech Issues Solved", value: "50+" }
    ],
    profileImage: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
  },
  projects: [
    {
      id: 1,
      title: "Neon Nexus",
      category: "AI Dashboard",
      image: "https://picsum.photos/800/600?random=1",
      description: "A real-time analytics dashboard powered by machine learning.",
      technologies: ["React", "Python", "TensorFlow"],
      link: "#"
    },
    {
      id: 2,
      title: "Velvet UI",
      category: "Design System",
      image: "https://picsum.photos/800/600?random=2",
      description: "A comprehensive component library built for modern web applications.",
      technologies: ["TypeScript", "Tailwind"],
      link: "#"
    },
    {
      id: 3,
      title: "Cyber Commerce",
      category: "E-Commerce",
      image: "https://picsum.photos/800/600?random=3",
      description: "A headless e-commerce platform with 3D product previews.",
      technologies: ["Next.js", "Three.js"],
      link: "#"
    }
  ],
  services: [
    {
      id: 1,
      title: "AI Prompt Engineering",
      description: "Crafting precise, high-quality prompts for AI video, image generation, and website content.",
      icon: "Sparkles"
    },
    {
      id: 2,
      title: "UI/UX & Layout Fixing",
      description: "Identifying and fixing design glitches, admin panel issues, footer misalignments.",
      icon: "PenTool"
    },
    {
      id: 3,
      title: "Tech Troubleshooting",
      description: "Expert diagnosis and repair for mobile devices, PC systems, UPI payment issues.",
      icon: "Smartphone"
    },
    {
      id: 4,
      title: "Concept Building",
      description: "Designing creative layouts for portfolios, art sites, and product pages.",
      icon: "Lightbulb"
    }
  ],
  testimonials: [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO",
      company: "TechFlow",
      content: "Zaheer transformed our vision into a stunning reality.",
      avatar: "https://picsum.photos/100/100?random=4"
    },
    {
      id: 2,
      name: "David Chen",
      role: "Product Lead",
      company: "InnovateX",
      content: "The most professional developer I've worked with.",
      avatar: "https://picsum.photos/100/100?random=5"
    }
  ],
  messages: [],
  settings: {
    email: "contact@zaheer.dev",
    location: "San Francisco, CA",
    cvUrl: "", 
    socials: {
      linkedin: "#",
      instagram: "#",
      whatsapp: "#"
    }
  }
};

interface DataContextType {
  content: SiteContent;
  updateHero: (data: Partial<SiteContent['hero']>) => void;
  updateAbout: (data: Partial<SiteContent['about']>) => void;
  updateSettings: (data: Partial<SiteContent['settings']>) => void;
  addProject: (project: Omit<Project, 'id'>) => void;
  updateProject: (id: number, data: Partial<Project>) => void;
  deleteProject: (id: number) => void;
  addService: (service: Omit<Service, 'id'>) => void;
  updateService: (id: number, data: Partial<Service>) => void;
  deleteService: (id: number) => void;
  addTestimonial: (testimonial: Omit<Testimonial, 'id'>) => void;
  updateTestimonial: (id: number, data: Partial<Testimonial>) => void;
  deleteTestimonial: (id: number) => void;
  addMessage: (msg: Omit<ContactMessage, 'id' | 'date'>) => void;
  deleteMessage: (id: string) => void;
  resetData: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [isLoaded, setIsLoaded] = useState(false);

  // Firebase Firestore Integration
  useEffect(() => {
    const docRef = doc(db, 'portfolio', 'main');
    
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data() as SiteContent;
        // Merge to ensure new structure fields exist if db is old
        setContent(prev => ({
          ...defaultContent,
          ...data,
          settings: { ...defaultContent.settings, ...data.settings },
          about: { ...defaultContent.about, ...data.about }
        }));
        setIsLoaded(true);
      } else {
        // Initialize DB if empty
        setDoc(docRef, defaultContent).then(() => {
           setContent(defaultContent);
           setIsLoaded(true);
        });
      }
    }, (error) => {
      console.error("Firestore error:", error);
      // Fallback to default if offline or error
      setIsLoaded(true); 
    });

    return () => unsubscribe();
  }, []);

  const saveData = async (newContent: SiteContent) => {
    try {
      const docRef = doc(db, 'portfolio', 'main');
      await updateDoc(docRef, newContent as any);
    } catch (e) {
      console.error("Error saving to Firestore", e);
    }
  };

  // Helper to update state locally (optimistic) then save to DB
  const updateContentState = (updater: (prev: SiteContent) => SiteContent) => {
    setContent(prev => {
      const newState = updater(prev);
      saveData(newState);
      return newState;
    });
  };

  const updateHero = (data: Partial<SiteContent['hero']>) => {
    updateContentState(prev => ({ ...prev, hero: { ...prev.hero, ...data } }));
  };

  const updateAbout = (data: Partial<SiteContent['about']>) => {
    updateContentState(prev => ({ ...prev, about: { ...prev.about, ...data } }));
  };

  const updateSettings = (data: Partial<SiteContent['settings']>) => {
    updateContentState(prev => ({ ...prev, settings: { ...prev.settings, ...data } }));
  };

  const addProject = (project: Omit<Project, 'id'>) => {
    updateContentState(prev => ({
      ...prev,
      projects: [...prev.projects, { ...project, id: Date.now() }]
    }));
  };

  const updateProject = (id: number, data: Partial<Project>) => {
    updateContentState(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, ...data } : p)
    }));
  };

  const deleteProject = (id: number) => {
    updateContentState(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id)
    }));
  };

  const addService = (service: Omit<Service, 'id'>) => {
    updateContentState(prev => ({
      ...prev,
      services: [...prev.services, { ...service, id: Date.now() }]
    }));
  };

  const updateService = (id: number, data: Partial<Service>) => {
    updateContentState(prev => ({
      ...prev,
      services: prev.services.map(s => s.id === id ? { ...s, ...data } : s)
    }));
  };

  const deleteService = (id: number) => {
    updateContentState(prev => ({
      ...prev,
      services: prev.services.filter(s => s.id !== id)
    }));
  };

  const addTestimonial = (testimonial: Omit<Testimonial, 'id'>) => {
    updateContentState(prev => ({
      ...prev,
      testimonials: [...prev.testimonials, { ...testimonial, id: Date.now() }]
    }));
  };

  const updateTestimonial = (id: number, data: Partial<Testimonial>) => {
    updateContentState(prev => ({
      ...prev,
      testimonials: prev.testimonials.map(t => t.id === id ? { ...t, ...data } : t)
    }));
  };

  const deleteTestimonial = (id: number) => {
    updateContentState(prev => ({
      ...prev,
      testimonials: prev.testimonials.filter(t => t.id !== id)
    }));
  };

  const addMessage = (msg: Omit<ContactMessage, 'id' | 'date'>) => {
    const newMessage: ContactMessage = {
      ...msg,
      id: Date.now().toString(),
      date: new Date().toISOString()
    };
    updateContentState(prev => ({
      ...prev,
      messages: [newMessage, ...prev.messages]
    }));
  };

  const deleteMessage = (id: string) => {
    updateContentState(prev => ({
      ...prev,
      messages: prev.messages.filter(m => m.id !== id)
    }));
  };

  const resetData = () => {
    updateContentState(() => defaultContent);
  };

  return (
    <DataContext.Provider value={{
      content,
      updateHero,
      updateAbout,
      updateSettings,
      addProject,
      updateProject,
      deleteProject,
      addService,
      updateService,
      deleteService,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      addMessage,
      deleteMessage,
      resetData
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};