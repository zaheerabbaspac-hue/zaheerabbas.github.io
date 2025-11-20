import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, User, Briefcase, Code, Star, MessageSquare, Settings, LogOut, 
  Plus, Trash2, Save, X, Upload, Sparkles, PenTool, Smartphone, Lightbulb, Edit,
  Menu, Linkedin, MapPin, Mail, FileText, Instagram, Phone
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Project, Service, Testimonial } from '../../types';

interface AdminDashboardProps {
  onLogout: () => void;
}

type Tab = 'dashboard' | 'about' | 'projects' | 'services' | 'testimonials' | 'messages' | 'settings';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const { 
    content, updateHero, updateAbout, updateSettings,
    addProject, updateProject, deleteProject, 
    addService, updateService, deleteService, 
    addTestimonial, updateTestimonial, deleteTestimonial, 
    deleteMessage 
  } = useData();

  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // === PROJECT STATE ===
  const [projectForm, setProjectForm] = useState({ title: '', category: '', image: '', description: '', technologies: '', link: '' });
  const [editingProjectId, setEditingProjectId] = useState<number | null>(null);

  // === SERVICE STATE ===
  const [serviceForm, setServiceForm] = useState({ title: '', description: '', icon: 'Sparkles' });
  const [editingServiceId, setEditingServiceId] = useState<number | null>(null);

  // === TESTIMONIAL STATE ===
  const [testimonialForm, setTestimonialForm] = useState({ name: '', role: '', company: '', content: '', avatar: '' });
  const [editingTestimonialId, setEditingTestimonialId] = useState<number | null>(null);

  // === PROJECT HANDLERS ===
  const handleProjectSubmit = () => {
    const technologiesList = projectForm.technologies.split(',').map(t => t.trim());
    
    if (editingProjectId) {
      updateProject(editingProjectId, { ...projectForm, technologies: technologiesList });
      setEditingProjectId(null);
    } else {
      addProject({ ...projectForm, technologies: technologiesList });
    }
    setProjectForm({ title: '', category: '', image: '', description: '', technologies: '', link: '' });
  };

  const startEditProject = (project: Project) => {
    setEditingProjectId(project.id);
    setProjectForm({
      title: project.title,
      category: project.category,
      image: project.image,
      description: project.description,
      technologies: project.technologies.join(', '),
      link: project.link || ''
    });
    const formElement = document.getElementById('project-form');
    if (formElement) formElement.scrollIntoView({ behavior: 'smooth' });
  };

  const cancelEditProject = () => {
    setEditingProjectId(null);
    setProjectForm({ title: '', category: '', image: '', description: '', technologies: '', link: '' });
  };

  // === SERVICE HANDLERS ===
  const handleServiceSubmit = () => {
    if (editingServiceId) {
        updateService(editingServiceId, serviceForm);
        setEditingServiceId(null);
    } else {
        addService(serviceForm);
    }
    setServiceForm({ title: '', description: '', icon: 'Sparkles' });
  };

  const startEditService = (service: Service) => {
    setEditingServiceId(service.id);
    setServiceForm({
        title: service.title,
        description: service.description,
        icon: service.icon
    });
    const formElement = document.getElementById('service-form');
    if (formElement) formElement.scrollIntoView({ behavior: 'smooth' });
  };

  const cancelEditService = () => {
    setEditingServiceId(null);
    setServiceForm({ title: '', description: '', icon: 'Sparkles' });
  };

  // === TESTIMONIAL HANDLERS ===
  const handleTestimonialSubmit = () => {
    if (editingTestimonialId) {
        updateTestimonial(editingTestimonialId, testimonialForm);
        setEditingTestimonialId(null);
    } else {
        addTestimonial(testimonialForm);
    }
    setTestimonialForm({ name: '', role: '', company: '', content: '', avatar: '' });
  };

  const startEditTestimonial = (testimonial: Testimonial) => {
    setEditingTestimonialId(testimonial.id);
    setTestimonialForm({
        name: testimonial.name,
        role: testimonial.role,
        company: testimonial.company,
        content: testimonial.content,
        avatar: testimonial.avatar
    });
    const formElement = document.getElementById('testimonial-form');
    if (formElement) formElement.scrollIntoView({ behavior: 'smooth' });
  };

  const cancelEditTestimonial = () => {
    setEditingTestimonialId(null);
    setTestimonialForm({ name: '', role: '', company: '', content: '', avatar: '' });
  };


  const NavItem = ({ tab, icon: Icon, label }: { tab: Tab; icon: any; label: string }) => (
    <button
      onClick={() => {
        setActiveTab(tab);
        setIsSidebarOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
        activeTab === tab ? 'bg-neon-blue text-black font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row overflow-hidden relative">
      
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-white/10 bg-black/90 backdrop-blur-md z-50 sticky top-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-neon-blue rounded-lg flex items-center justify-center font-bold text-black">Z</div>
          <span className="font-display font-bold text-xl">Admin</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-white hover:text-neon-blue">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Overlay (Mobile) */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-[#0a0a0a] border-r border-white/10 p-6 flex flex-col transform transition-transform duration-300 md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="hidden md:flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-neon-blue rounded-lg flex items-center justify-center font-bold text-black">Z</div>
          <span className="font-display font-bold text-xl">Admin Panel</span>
        </div>

        <div className="space-y-2 flex-1 overflow-y-auto custom-scrollbar">
          <NavItem tab="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavItem tab="about" icon={User} label="About Me" />
          <NavItem tab="projects" icon={Briefcase} label="Projects" />
          <NavItem tab="services" icon={Code} label="Services" />
          <NavItem tab="testimonials" icon={Star} label="Testimonials" />
          <NavItem tab="messages" icon={MessageSquare} label="Messages" />
          <NavItem tab="settings" icon={Settings} label="Settings" />
        </div>

        <button onClick={onLogout} className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors mt-4 md:mt-auto">
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 h-[calc(100vh-64px)] md:h-screen overflow-y-auto p-4 md:p-8 custom-scrollbar">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-5xl mx-auto pb-20"
        >
          {activeTab === 'dashboard' && (
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Dashboard Overview</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                 <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <h3 className="text-gray-400 text-sm mb-2">Total Projects</h3>
                    <p className="text-4xl font-bold text-neon-blue">{content.projects.length}</p>
                 </div>
                 <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <h3 className="text-gray-400 text-sm mb-2">Messages</h3>
                    <p className="text-4xl font-bold text-neon-purple">{content.messages.length}</p>
                 </div>
                 <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <h3 className="text-gray-400 text-sm mb-2">Services Active</h3>
                    <p className="text-4xl font-bold text-green-400">{content.services.length}</p>
                 </div>
              </div>
              
              <div className="mt-10">
                 <h3 className="text-xl font-bold mb-4">Recent Messages</h3>
                 <div className="space-y-4">
                    {content.messages.slice(0, 3).map(msg => (
                       <div key={msg.id} className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                          <div>
                             <p className="font-bold">{msg.name}</p>
                             <p className="text-sm text-gray-400">{msg.service}</p>
                          </div>
                          <span className="text-xs text-gray-500">{new Date(msg.date).toLocaleDateString()}</span>
                       </div>
                    ))}
                    {content.messages.length === 0 && <p className="text-gray-500 italic">No messages yet.</p>}
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'about' && (
             <div className="max-w-3xl">
               <h2 className="text-2xl md:text-3xl font-bold mb-6">Edit Profile</h2>
               
               {/* Hero Editor */}
               <div className="mb-8 p-4 md:p-6 rounded-2xl bg-white/5 border border-white/10">
                 <h3 className="text-xl font-bold mb-4 text-neon-blue">Hero Section</h3>
                 <div className="space-y-4">
                   <div>
                     <label className="block text-sm text-gray-400 mb-1">Headline</label>
                     <input 
                       value={content.hero.headline}
                       onChange={(e) => updateHero({ headline: e.target.value })}
                       className="w-full bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-blue focus:outline-none"
                     />
                   </div>
                   <div>
                     <label className="block text-sm text-gray-400 mb-1">Sub Headline</label>
                     <input 
                       value={content.hero.subHeadline}
                       onChange={(e) => updateHero({ subHeadline: e.target.value })}
                       className="w-full bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-blue focus:outline-none"
                     />
                   </div>
                   <div>
                     <label className="block text-sm text-gray-400 mb-1">Tagline</label>
                     <input 
                       value={content.hero.tagline}
                       onChange={(e) => updateHero({ tagline: e.target.value })}
                       className="w-full bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-blue focus:outline-none"
                     />
                   </div>
                 </div>
               </div>

               {/* Bio Editor */}
               <div className="p-4 md:p-6 rounded-2xl bg-white/5 border border-white/10">
                 <h3 className="text-xl font-bold mb-4 text-neon-purple">About Me</h3>
                 <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Profile Image URL</label>
                      <input 
                        value={content.about.profileImage || ''}
                        onChange={(e) => updateAbout({ profileImage: e.target.value })}
                        className="w-full bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-purple focus:outline-none"
                        placeholder="https://..."
                      />
                      {content.about.profileImage && (
                        <div className="mt-2 w-20 h-20 rounded-lg overflow-hidden border border-white/20">
                           <img src={content.about.profileImage} className="w-full h-full object-cover" alt="Preview" />
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Biography</label>
                      <textarea 
                        rows={6}
                        value={content.about.bio}
                        onChange={(e) => updateAbout({ bio: e.target.value })}
                        className="w-full bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-purple focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">Skills (comma separated)</label>
                      <input 
                        value={content.about.skills.join(', ')}
                        onChange={(e) => updateAbout({ skills: e.target.value.split(',').map(s => s.trim()) })}
                        className="w-full bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-purple focus:outline-none"
                      />
                    </div>
                 </div>
               </div>
             </div>
          )}

          {activeTab === 'projects' && (
            <div>
               <h2 className="text-2xl md:text-3xl font-bold mb-6">Manage Projects</h2>
               
               {/* Add/Edit Project Form */}
               <div id="project-form" className="mb-8 p-4 md:p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                       {editingProjectId ? <Edit size={20} className="text-neon-blue" /> : <Plus size={20} />} 
                       {editingProjectId ? 'Edit Project' : 'Add New Project'}
                    </h3>
                    {editingProjectId && (
                      <button onClick={cancelEditProject} className="text-sm text-gray-400 hover:text-white flex items-center gap-1">
                        <X size={14} /> Cancel
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <input 
                        placeholder="Project Title" 
                        value={projectForm.title} 
                        onChange={e => setProjectForm({...projectForm, title: e.target.value})} 
                        className="bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-blue focus:outline-none" 
                     />
                     <input 
                        placeholder="Category" 
                        value={projectForm.category} 
                        onChange={e => setProjectForm({...projectForm, category: e.target.value})} 
                        className="bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-blue focus:outline-none" 
                     />
                     <input 
                        placeholder="Image URL" 
                        value={projectForm.image} 
                        onChange={e => setProjectForm({...projectForm, image: e.target.value})} 
                        className="bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-blue focus:outline-none" 
                     />
                     <input 
                        placeholder="Technologies (comma separated)" 
                        value={projectForm.technologies} 
                        onChange={e => setProjectForm({...projectForm, technologies: e.target.value})} 
                        className="bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-blue focus:outline-none" 
                     />
                     <input 
                        placeholder="Project Link" 
                        value={projectForm.link} 
                        onChange={e => setProjectForm({...projectForm, link: e.target.value})} 
                        className="bg-black/30 border border-white/10 rounded-lg p-3 col-span-1 md:col-span-2 focus:border-neon-blue focus:outline-none" 
                     />
                     <textarea 
                        placeholder="Description" 
                        value={projectForm.description} 
                        onChange={e => setProjectForm({...projectForm, description: e.target.value})} 
                        className="bg-black/30 border border-white/10 rounded-lg p-3 col-span-1 md:col-span-2 focus:border-neon-blue focus:outline-none" 
                     />
                  </div>
                  <button onClick={handleProjectSubmit} className={`mt-4 w-full md:w-auto px-6 py-2 font-bold rounded-lg flex items-center justify-center gap-2 transition-colors ${editingProjectId ? 'bg-neon-blue text-black' : 'bg-white text-black hover:bg-neon-blue'}`}>
                     {editingProjectId ? <Save size={18} /> : <Plus size={18} />} 
                     {editingProjectId ? 'Save Changes' : 'Add Project'}
                  </button>
               </div>

               {/* Project List */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {content.projects.map(project => (
                     <div key={project.id} className={`p-4 rounded-xl border flex flex-col sm:flex-row gap-4 relative ${editingProjectId === project.id ? 'bg-neon-blue/10 border-neon-blue' : 'bg-white/5 border-white/10'}`}>
                        <img src={project.image} alt={project.title} className="w-full sm:w-24 h-32 sm:h-24 object-cover rounded-lg bg-black/50" />
                        <div className="flex-1">
                           <h4 className="font-bold text-lg">{project.title}</h4>
                           <p className="text-sm text-gray-400">{project.category}</p>
                           <div className="flex gap-3 mt-3">
                             <button onClick={() => startEditProject(project)} className="text-neon-blue text-sm flex items-center gap-1 hover:text-white">
                               <Edit size={14} /> Edit
                             </button>
                             <button onClick={() => deleteProject(project.id)} className="text-red-400 text-sm flex items-center gap-1 hover:text-red-300">
                               <Trash2 size={14} /> Remove
                             </button>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Services</h2>
              <div id="service-form" className="mb-8 p-4 md:p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex justify-between items-center mb-4">
                   <h3 className="text-xl font-bold flex items-center gap-2">
                     {editingServiceId ? <Edit size={20} className="text-neon-purple" /> : <Plus size={20} />}
                     {editingServiceId ? 'Edit Service' : 'Add New Service'}
                   </h3>
                   {editingServiceId && (
                     <button onClick={cancelEditService} className="text-sm text-gray-400 hover:text-white flex items-center gap-1">
                       <X size={14} /> Cancel
                     </button>
                   )}
                </div>
                <div className="grid grid-cols-1 gap-4">
                   <input placeholder="Service Title" value={serviceForm.title} onChange={e => setServiceForm({...serviceForm, title: e.target.value})} className="bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-purple focus:outline-none" />
                   <textarea placeholder="Description" value={serviceForm.description} onChange={e => setServiceForm({...serviceForm, description: e.target.value})} className="bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-purple focus:outline-none" />
                   <select value={serviceForm.icon} onChange={e => setServiceForm({...serviceForm, icon: e.target.value})} className="bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-purple focus:outline-none">
                      <option value="Sparkles">Sparkles (AI)</option>
                      <option value="PenTool">Pen Tool (Design)</option>
                      <option value="Smartphone">Smartphone (Tech)</option>
                      <option value="Lightbulb">Lightbulb (Concept)</option>
                      <option value="Code">Code (Dev)</option>
                   </select>
                   <button onClick={handleServiceSubmit} className={`px-6 py-2 font-bold rounded-lg w-full md:w-max transition-colors flex items-center gap-2 ${editingServiceId ? 'bg-neon-purple text-white' : 'bg-white text-black hover:bg-neon-purple hover:text-white'}`}>
                      {editingServiceId ? <Save size={18} /> : <Plus size={18} />}
                      {editingServiceId ? 'Save Changes' : 'Add Service'}
                   </button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 {content.services.map(s => (
                    <div key={s.id} className={`p-4 rounded-xl border relative group transition-colors ${editingServiceId === s.id ? 'bg-neon-purple/10 border-neon-purple' : 'bg-white/5 border-white/10'}`}>
                       <h4 className="font-bold">{s.title}</h4>
                       <p className="text-sm text-gray-400 mt-2">{s.description}</p>
                       <div className="flex gap-3 mt-4">
                          <button onClick={() => startEditService(s)} className="text-neon-purple text-sm flex items-center gap-1 hover:text-white">
                             <Edit size={14} /> Edit
                          </button>
                          <button onClick={() => deleteService(s.id)} className="text-red-400 text-sm flex items-center gap-1 hover:text-red-300">
                             <Trash2 size={14} /> Remove
                          </button>
                       </div>
                    </div>
                 ))}
              </div>
            </div>
          )}

          {activeTab === 'testimonials' && (
             <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Testimonials</h2>
                
                {/* Add/Edit Testimonial Form */}
                <div id="testimonial-form" className="mb-8 p-4 md:p-6 rounded-2xl bg-white/5 border border-white/10">
                   <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-bold flex items-center gap-2">
                        {editingTestimonialId ? <Edit size={20} className="text-neon-blue" /> : <Plus size={20} />}
                        {editingTestimonialId ? 'Edit Testimonial' : 'Add New Testimonial'}
                      </h3>
                      {editingTestimonialId && (
                         <button onClick={cancelEditTestimonial} className="text-sm text-gray-400 hover:text-white flex items-center gap-1">
                           <X size={14} /> Cancel
                         </button>
                      )}
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input placeholder="Client Name" value={testimonialForm.name} onChange={e => setTestimonialForm({...testimonialForm, name: e.target.value})} className="bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-blue focus:outline-none" />
                      <input placeholder="Role (e.g. CEO)" value={testimonialForm.role} onChange={e => setTestimonialForm({...testimonialForm, role: e.target.value})} className="bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-blue focus:outline-none" />
                      <input placeholder="Company" value={testimonialForm.company} onChange={e => setTestimonialForm({...testimonialForm, company: e.target.value})} className="bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-blue focus:outline-none" />
                      <input placeholder="Avatar Image URL" value={testimonialForm.avatar} onChange={e => setTestimonialForm({...testimonialForm, avatar: e.target.value})} className="bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-blue focus:outline-none" />
                      <textarea placeholder="Review Content" value={testimonialForm.content} onChange={e => setTestimonialForm({...testimonialForm, content: e.target.value})} className="bg-black/30 border border-white/10 rounded-lg p-3 col-span-1 md:col-span-2 focus:border-neon-blue focus:outline-none" />
                   </div>
                   <button onClick={handleTestimonialSubmit} className={`mt-4 px-6 py-2 font-bold rounded-lg w-full md:w-auto transition-colors flex items-center gap-2 justify-center ${editingTestimonialId ? 'bg-neon-blue text-black' : 'bg-white text-black hover:bg-neon-blue'}`}>
                      {editingTestimonialId ? <Save size={18} /> : <Plus size={18} />}
                      {editingTestimonialId ? 'Save Changes' : 'Add Testimonial'}
                   </button>
                </div>

                {/* Testimonials List */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                   {content.testimonials.map(t => (
                      <div key={t.id} className={`p-4 rounded-xl border relative group transition-colors ${editingTestimonialId === t.id ? 'bg-neon-blue/10 border-neon-blue' : 'bg-white/5 border-white/10'}`}>
                         <div className="flex items-center gap-3 mb-3">
                            <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full" />
                            <div>
                               <p className="font-bold text-sm">{t.name}</p>
                               <p className="text-xs text-gray-400">{t.role}, {t.company}</p>
                            </div>
                         </div>
                         <p className="text-sm text-gray-300 italic mb-4">"{t.content}"</p>
                         <div className="flex gap-3 justify-end">
                            <button onClick={() => startEditTestimonial(t)} className="text-neon-blue text-sm flex items-center gap-1 hover:text-white">
                               <Edit size={14} /> Edit
                            </button>
                            <button onClick={() => deleteTestimonial(t.id)} className="text-red-400 text-sm flex items-center gap-1 hover:text-red-300">
                               <Trash2 size={14} /> Remove
                            </button>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          )}
          
          {activeTab === 'messages' && (
             <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Inbox</h2>
                <div className="space-y-4">
                   {content.messages.length === 0 ? <p className="text-gray-500">No messages received.</p> : 
                   content.messages.map(msg => (
                      <div key={msg.id} className="p-4 md:p-6 rounded-xl bg-white/5 border border-white/10">
                         <div className="flex flex-col md:flex-row justify-between mb-2 gap-1">
                            <h4 className="font-bold text-lg">{msg.name} <span className="text-sm text-gray-400 font-normal block md:inline">({msg.email})</span></h4>
                            <span className="text-xs text-gray-500">{new Date(msg.date).toLocaleDateString()}</span>
                         </div>
                         <div className="bg-black/30 p-2 rounded-lg mb-3 text-xs inline-block text-neon-blue border border-neon-blue/20">
                            Service: {msg.service}
                         </div>
                         <p className="text-gray-300">{msg.message}</p>
                         <button onClick={() => deleteMessage(msg.id)} className="mt-4 text-red-400 text-sm hover:underline flex items-center gap-1"><Trash2 size={14} /> Delete Message</button>
                      </div>
                   ))}
                </div>
             </div>
          )}

          {activeTab === 'settings' && (
             <div className="max-w-2xl">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">General Settings</h2>
                
                <div className="p-6 rounded-xl bg-white/5 border border-white/10 space-y-8">
                   {/* Contact Info */}
                   <div className="space-y-4">
                      <h3 className="text-lg font-bold text-neon-blue flex items-center gap-2"><Mail size={18} /> Contact Information</h3>
                      <div>
                         <label className="block text-sm text-gray-400 mb-1">Contact Email</label>
                         <input 
                           value={content.settings.email}
                           onChange={(e) => updateSettings({ email: e.target.value })}
                           className="w-full bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-blue focus:outline-none"
                         />
                      </div>
                      <div>
                         <label className="block text-sm text-gray-400 mb-1">Location</label>
                         <input 
                           value={content.settings.location}
                           onChange={(e) => updateSettings({ location: e.target.value })}
                           className="w-full bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-blue focus:outline-none"
                         />
                      </div>
                   </div>

                   {/* Documents Section for CV */}
                   <div className="border-t border-white/10 pt-6 space-y-4">
                      <h3 className="text-lg font-bold text-green-400 flex items-center gap-2"><FileText size={18} /> Documents</h3>
                      <div>
                         <label className="block text-sm text-gray-400 mb-1">CV / Resume URL</label>
                         <div className="flex gap-2">
                           <input 
                             value={content.settings.cvUrl || ''}
                             onChange={(e) => updateSettings({ cvUrl: e.target.value })}
                             placeholder="https://example.com/my-cv.pdf"
                             className="flex-1 bg-black/30 border border-white/10 rounded-lg p-3 focus:border-green-400 focus:outline-none"
                           />
                         </div>
                         <p className="text-xs text-gray-500 mt-1">This link will be used for the "Download CV" button in the Hero section.</p>
                      </div>
                   </div>

                   <div className="border-t border-white/10 pt-6 space-y-4">
                      <h3 className="text-lg font-bold text-neon-purple flex items-center gap-2"><Linkedin size={18} /> Social Profiles</h3>
                      <div className="grid gap-4">
                         <div className="flex items-center gap-2">
                            <Linkedin size={20} className="text-gray-400" />
                            <input 
                              value={content.settings.socials.linkedin}
                              onChange={(e) => updateSettings({ socials: { ...content.settings.socials, linkedin: e.target.value } })}
                              placeholder="LinkedIn URL"
                              className="flex-1 bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-purple focus:outline-none"
                            />
                         </div>
                         <div className="flex items-center gap-2">
                            <Instagram size={20} className="text-gray-400" />
                            <input 
                              value={content.settings.socials.instagram}
                              onChange={(e) => updateSettings({ socials: { ...content.settings.socials, instagram: e.target.value } })}
                              placeholder="Instagram URL"
                              className="flex-1 bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-purple focus:outline-none"
                            />
                         </div>
                         <div className="flex items-center gap-2">
                            <Phone size={20} className="text-gray-400" />
                            <input 
                              value={content.settings.socials.whatsapp}
                              onChange={(e) => updateSettings({ socials: { ...content.settings.socials, whatsapp: e.target.value } })}
                              placeholder="WhatsApp Link (e.g., https://wa.me/919876543210)"
                              className="flex-1 bg-black/30 border border-white/10 rounded-lg p-3 focus:border-neon-purple focus:outline-none"
                            />
                         </div>
                      </div>
                   </div>

                   {/* System Settings */}
                   <div className="border-t border-white/10 pt-6">
                      <p className="text-gray-400 mb-2">Admin Key</p>
                      <div className="flex gap-2">
                         <input disabled value="za" type="password" className="bg-black/30 border border-white/10 rounded-lg p-3 w-32 text-center text-gray-500" />
                         <span className="text-xs text-gray-500 flex items-center">Fixed System Key</span>
                      </div>
                   </div>

                   <div className="pt-4 border-t border-white/10">
                      <p className="text-red-400 text-sm mb-4">Danger Zone</p>
                      <button onClick={() => { if(confirm('Reset all data to default?')) window.location.reload(); }} className="px-4 py-2 border border-red-500/50 text-red-500 rounded-lg hover:bg-red-500/10 w-full md:w-auto">Reset All Data</button>
                   </div>
                </div>
             </div>
          )}

        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;