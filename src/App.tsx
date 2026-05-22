/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Calendar, 
  BookOpen, 
  Trophy, 
  LayoutDashboard, 
  Menu, 
  X, 
  Scissors, 
  Heart,
  Instagram,
  Compass
} from 'lucide-react';

import { TimeSlot, Appointment, Course, Giveaway, GiveawayParticipant, Service, SiteBranding, ClientReview } from './types';
import { INITIAL_COURSES, INITIAL_GIVEAWAYS, INITIAL_SERVICES, generateAvailableSlots } from './data';
import { DEFAULT_BRANDING, INITIAL_REVIEWS } from './config/siteConfig';

// Component imports
import PortfolioLanding from './components/PortfolioLanding';
import BookingCalendar from './components/BookingCalendar';
import CourseCatalog from './components/CourseCatalog';
import GiveawayHub from './components/GiveawayHub';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<'home' | 'booking' | 'courses' | 'giveaways' | 'admin'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Core persistent states
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [giveaways, setGiveaways] = useState<Giveaway[]>([]);
  const [participants, setParticipants] = useState<GiveawayParticipant[]>([]);
  const [purchasedCourseIds, setPurchasedCourseIds] = useState<string[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [pixConfig, setPixConfig] = useState<{ key: string; name: string; type: string; city: string }>({
    key: 'fabianaaparecidasilverio1234@gmail.com',
    name: 'Fabiana Aparecida',
    type: 'E-mail',
    city: 'São Paulo'
  });
  const [siteBranding, setSiteBranding] = useState<SiteBranding>(DEFAULT_BRANDING);
  const [reviews, setReviews] = useState<ClientReview[]>([]);

  // BOOT: Hydrate states from localStorage or defaults
  useEffect(() => {
    // 1. Slots
    const savedSlots = localStorage.getItem('aura_slots');
    if (savedSlots) {
      setSlots(JSON.parse(savedSlots));
    } else {
      const generated = generateAvailableSlots();
      setSlots(generated);
      localStorage.setItem('aura_slots', JSON.stringify(generated));
    }

    // 2. Appointments
    const savedAppts = localStorage.getItem('aura_appointments');
    if (savedAppts) {
      setAppointments(JSON.parse(savedAppts));
    }

    // 3. Courses
    const savedCourses = localStorage.getItem('aura_courses');
    if (savedCourses) {
      setCourses(JSON.parse(savedCourses));
    } else {
      setCourses(INITIAL_COURSES);
      localStorage.setItem('aura_courses', JSON.stringify(INITIAL_COURSES));
    }

    // 4. Giveaways
    const savedGiveaways = localStorage.getItem('aura_giveaways');
    if (savedGiveaways) {
      setGiveaways(JSON.parse(savedGiveaways));
    } else {
      setGiveaways(INITIAL_GIVEAWAYS);
      localStorage.setItem('aura_giveaways', JSON.stringify(INITIAL_GIVEAWAYS));
    }

    // 5. Drawer Participants
    const savedParts = localStorage.getItem('aura_participants');
    if (savedParts) {
      setParticipants(JSON.parse(savedParts));
    } else {
      setParticipants([]);
      localStorage.setItem('aura_participants', JSON.stringify([]));
    }

    // 6. Purchased Course IDs
    const savedPurchases = localStorage.getItem('aura_purchases');
    if (savedPurchases) {
      setPurchasedCourseIds(JSON.parse(savedPurchases));
    }

    // 7. Services
    const savedServices = localStorage.getItem('aura_services');
    if (savedServices) {
      setServices(JSON.parse(savedServices));
    } else {
      setServices(INITIAL_SERVICES);
      localStorage.setItem('aura_services', JSON.stringify(INITIAL_SERVICES));
    }

    // 8. PIX Config
    const savedPix = localStorage.getItem('aura_pix_config');
    if (savedPix) {
      const parsedPix = JSON.parse(savedPix);
      if (parsedPix.name === 'Brenda Cavalcante') {
        parsedPix.name = 'Fabiana Aparecida';
      }
      if (parsedPix.key === 'auranailsacademy@pix.com') {
        parsedPix.key = 'fabianaaparecidasilverio1234@gmail.com';
      }
      setPixConfig(parsedPix);
      localStorage.setItem('aura_pix_config', JSON.stringify(parsedPix));
    } else {
      const defaultPix = {
        key: 'fabianaaparecidasilverio1234@gmail.com',
        name: 'Fabiana Aparecida',
        type: 'E-mail',
        city: 'São Paulo'
      };
      setPixConfig(defaultPix);
      localStorage.setItem('aura_pix_config', JSON.stringify(defaultPix));
    }

    // 9. Site Branding
    const savedBranding = localStorage.getItem('aura_site_branding');
    if (savedBranding) {
      const parsed = JSON.parse(savedBranding);
      // Migrate old default pins so user doesn't get locked out by cached localStorage values
      if (!parsed.adminPin || parsed.adminPin === '1234' || parsed.adminPin === '123456') {
        parsed.adminPin = '963852';
      }
      if (!parsed.adminEmail || parsed.adminEmail === 'brenda@auranails.com' || parsed.adminEmail === 'fabianaaparecidasilverio123@gmail.com') {
        parsed.adminEmail = 'fabianaaparecidasilverio1234@gmail.com';
      }
      if (!parsed.recoveryCode) {
        parsed.recoveryCode = 'AURARECOVER99';
      }
      if (parsed.designerName === 'Brenda Cavalcante') {
        parsed.designerName = 'Fabiana Aparecida';
      }
      if (parsed.instagramHandle === 'auranails_brenda') {
        parsed.instagramHandle = 'auranails_fabiana';
      }
      localStorage.setItem('aura_site_branding', JSON.stringify(parsed));
      setSiteBranding(parsed);
    } else {
      setSiteBranding(DEFAULT_BRANDING);
      localStorage.setItem('aura_site_branding', JSON.stringify(DEFAULT_BRANDING));
    }

    // 10. Reviews
    const savedReviews = localStorage.getItem('aura_reviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    } else {
      setReviews(INITIAL_REVIEWS);
      localStorage.setItem('aura_reviews', JSON.stringify(INITIAL_REVIEWS));
    }
  }, []);

  // Update helper helpers
  const saveSlots = (newSlots: TimeSlot[]) => {
    setSlots(newSlots);
    localStorage.setItem('aura_slots', JSON.stringify(newSlots));
  };

  const saveAppointments = (newAppts: Appointment[]) => {
    setAppointments(newAppts);
    localStorage.setItem('aura_appointments', JSON.stringify(newAppts));
  };

  const saveCourses = (newCourses: Course[]) => {
    setCourses(newCourses);
    localStorage.setItem('aura_courses', JSON.stringify(newCourses));
  };

  const saveGiveaways = (newGiveaways: Giveaway[]) => {
    setGiveaways(newGiveaways);
    localStorage.setItem('aura_giveaways', JSON.stringify(newGiveaways));
  };

  const saveParticipants = (newParticipants: GiveawayParticipant[]) => {
    setParticipants(newParticipants);
    localStorage.setItem('aura_participants', JSON.stringify(newParticipants));
  };

  const savePurchases = (newPurchases: string[]) => {
    setPurchasedCourseIds(newPurchases);
    localStorage.setItem('aura_purchases', JSON.stringify(newPurchases));
  };

  const saveServicesState = (newServices: Service[]) => {
    setServices(newServices);
    localStorage.setItem('aura_services', JSON.stringify(newServices));
  };

  const savePixConfigState = (newPix: typeof pixConfig) => {
    setPixConfig(newPix);
    localStorage.setItem('aura_pix_config', JSON.stringify(newPix));
  };

  const saveSiteBranding = (newBranding: SiteBranding) => {
    setSiteBranding(newBranding);
    localStorage.setItem('aura_site_branding', JSON.stringify(newBranding));
  };

  const saveReviews = (newReviews: ClientReview[]) => {
    setReviews(newReviews);
    localStorage.setItem('aura_reviews', JSON.stringify(newReviews));
  };

  const handleAddReview = (newReview: { name: string; role: string; rating: number; comment: string }) => {
    const fullReview: ClientReview = {
      id: `review_${Date.now()}`,
      name: newReview.name,
      role: newReview.role,
      rating: newReview.rating,
      comment: newReview.comment,
      createdAt: new Date().toISOString(),
      status: 'approved'
    };
    saveReviews([fullReview, ...reviews]);
  };

  const handleRemoveReview = (reviewId: string) => {
    const updated = reviews.filter(r => r.id !== reviewId);
    saveReviews(updated);
  };

  const handleClearAllData = () => {
    // 1. Reset slots to fresh unbooked list
    const freshSlots = generateAvailableSlots();
    saveSlots(freshSlots);

    // 2. Clear customer-facing booking records
    saveAppointments([]);

    // 3. Clear giveaway participation entries
    saveParticipants([]);

    // 4. Clear existing reviews to let the salon receive real reviews
    saveReviews([]);

    // 5. Clear course signup purchases
    savePurchases([]);

    // 6. Clear active items (Services, courses, giveaways)
    saveServicesState([]);
    saveCourses([]);
    saveGiveaways([]);
  };

  // CORE ACTIONS INJECTED INTO COMPONENTS

  // 1. Client Books Slot
  const handleBookSlot = (
    slotId: string, 
    clientInfo: { name: string; phone: string; email: string; serviceType: string; price: number }
  ) => {
    // Mark slot as booked
    const updatedSlots = slots.map(slot => 
      slot.id === slotId ? { ...slot, isBooked: true } : slot
    );
    saveSlots(updatedSlots);

    // Pick slot reference details
    const targetSlot = slots.find(s => s.id === slotId);
    if (!targetSlot) return;

    // Create appointment item
    const newAppointment: Appointment = {
      id: `appt_${Date.now()}`,
      slotId,
      date: targetSlot.date,
      time: targetSlot.time,
      clientName: clientInfo.name,
      clientPhone: clientInfo.phone,
      clientEmail: clientInfo.email,
      serviceType: clientInfo.serviceType,
      status: 'pending',
      price: clientInfo.price
    };

    saveAppointments([newAppointment, ...appointments]);
  };

  // 2. Admin Adds Slot Vaga
  const handleAddSlot = (date: string, time: string) => {
    const newSlot: TimeSlot = {
      id: `slot_${date}_${time.replace(':', '')}`,
      date,
      time,
      isBooked: false
    };

    saveSlots([newSlot, ...slots]);
  };

  // 3. Admin Removes Available Slot
  const handleRemoveSlot = (slotId: string) => {
    const updated = slots.filter(s => s.id !== slotId);
    saveSlots(updated);
  };

  // 4. Admin Updates Appointment Status
  const handleUpdateAppointmentStatus = (id: string, status: 'confirmed' | 'completed' | 'cancelled') => {
    const updated = appointments.map(appt => {
      if (appt.id === id) {
        // If cancelled, free up the timeslot slot back.
        if (status === 'cancelled') {
          const updatedSlots = slots.map(s => 
            s.id === appt.slotId ? { ...s, isBooked: false } : s
          );
          saveSlots(updatedSlots);
        }
        return { ...appt, status };
      }
      return appt;
    });
    saveAppointments(updated);
  };

  // 5. Client Purchases Course
  const handlePurchaseCourse = (courseId: string) => {
    const updated = [...purchasedCourseIds, courseId];
    savePurchases(updated);
  };

  // 6. Admin Adds New Course
  const handleAddCourse = (newCourse: Course) => {
    saveCourses([newCourse, ...courses]);
  };

  // 6b. Admin Deletes Course
  const handleDeleteCourse = (courseId: string) => {
    const updated = courses.filter(c => c.id !== courseId);
    saveCourses(updated);
  };

  // 6c. Admin Edits Course
  const handleEditCourse = (updatedCourse: Course) => {
    const updated = courses.map(c => c.id === updatedCourse.id ? updatedCourse : c);
    saveCourses(updated);
  };

  // 8b. Admin Deletes Giveaway
  const handleDeleteGiveaway = (giveawayId: string) => {
    const updated = giveaways.filter(g => g.id !== giveawayId);
    saveGiveaways(updated);
  };

  // 8c. Admin Edits Giveaway
  const handleEditGiveaway = (updatedGiveaway: Giveaway) => {
    const updated = giveaways.map(g => g.id === updatedGiveaway.id ? updatedGiveaway : g);
    saveGiveaways(updated);
  };

  // 10. Admin Adds New Service
  const handleAddService = (newService: Service) => {
    saveServicesState([newService, ...services]);
  };

  // 11. Admin Edits Service
  const handleEditService = (updatedService: Service) => {
    const updated = services.map(s => s.id === updatedService.id ? updatedService : s);
    saveServicesState(updated);
  };

  // 12. Admin Deletes Service
  const handleDeleteService = (serviceId: string) => {
    const updated = services.filter(s => s.id !== serviceId);
    saveServicesState(updated);
  };

  // 7. Client enters Giveaway Sweepstakes
  const handleJoinGiveaway = (
    giveawayId: string, 
    pInfo: { name: string; phone: string; email: string; instagram: string }
  ) => {
    const newParticipant: GiveawayParticipant = {
      id: `p_reg_${Date.now()}`,
      giveawayId,
      name: pInfo.name,
      phone: pInfo.phone,
      email: pInfo.email,
      instagram: pInfo.instagram,
      joinedAt: new Date().toISOString()
    };

    saveParticipants([newParticipant, ...participants]);
  };

  // 8. Admin Appends New Giveaway
  const handleAddGiveaway = (newGiveaway: Giveaway) => {
    saveGiveaways([newGiveaway, ...giveaways]);
  };

  // 9. Admin Concludes Sorteio and Declares Winner
  const handleDrawGiveawayWinner = (giveawayId: string, winnerId: string, winnerName: string) => {
    const updated = giveaways.map(giveaway => 
      giveaway.id === giveawayId 
        ? { ...giveaway, winnerId, winnerName, status: 'drawn' as const } 
        : giveaway
    );
    saveGiveaways(updated);
  };

  const navItems = [
    { id: 'home', label: 'Início', icon: Compass },
    { id: 'booking', label: 'Efetuar Agendamento', icon: Calendar },
    { id: 'courses', label: 'Cursos & Academy', icon: BookOpen },
    { id: 'giveaways', label: 'Sorteios & Brindes', icon: Trophy },
  ];

  const navigateTo = (tab: 'home' | 'booking' | 'courses' | 'giveaways' | 'admin') => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FFFDFD] text-[#332F2E] font-sans antialiased flex flex-col justify-between selection:bg-[#F5E5E0] selection:text-stone-800">
      
      {/* 🔮 DYNAMIC BRANDING STYLE OVERRIDES INJECTOR */}
      <style>{`
        :root {
          --brand-primary: ${siteBranding.primaryColor};
          --brand-secondary: ${siteBranding.secondaryColor};
          --brand-dark: ${siteBranding.darkBgColor};
        }
        
        /* Dynamic Theme Classes mapped from state configuration */
        .theme-text-primary { color: ${siteBranding.primaryColor} !important; }
        .theme-bg-primary { background-color: ${siteBranding.primaryColor} !important; }
        .theme-border-primary { border-color: ${siteBranding.primaryColor} !important; }
        .theme-hover-bg-primary:hover { background-color: ${siteBranding.primaryColor}ea !important; }
        
        .theme-text-secondary { color: ${siteBranding.secondaryColor} !important; }
        .theme-bg-secondary { background-color: ${siteBranding.secondaryColor} !important; }
        .theme-border-secondary { border-color: ${siteBranding.secondaryColor} !important; }
        .theme-hover-bg-secondary:hover { background-color: ${siteBranding.secondaryColor}ea !important; }
        
        .theme-bg-dark { background-color: ${siteBranding.darkBgColor} !important; }
        .theme-text-dark { color: ${siteBranding.darkBgColor} !important; }
        .theme-border-dark { border-color: ${siteBranding.darkBgColor} !important; }
      `}</style>
      
      {/* Dynamic Aesthetic Header */}
      <header className="sticky top-0 z-40 w-full glass-morphism border-b border-[#E4CBC3]/20" style={{ backgroundColor: '#ffffffeb' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          
          {/* Logo element Brand */}
          <div 
            onClick={() => navigateTo('home')} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="h-9 w-9 rounded-full flex items-center justify-center text-white scale-95 group-hover:scale-100 transition duration-300 theme-bg-dark">
              <Scissors className="h-4.5 w-4.5 theme-text-secondary" />
            </div>
            <div className="leading-none">
              <span className="font-serif text-lg font-black tracking-widest theme-text-primary uppercase">{siteBranding.studioName}</span>
              <span className="font-sans text-[9px] uppercase tracking-widest block font-bold text-stone-500">{siteBranding.studioSubtitle}</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition duration-200 cursor-pointer ${
                    isActive 
                      ? 'text-white shadow-xs theme-bg-dark' 
                      : 'text-stone-600 hover:bg-[#FAF4F2] hover:text-stone-900'
                  }`}
                  style={isActive ? { backgroundColor: siteBranding.darkBgColor } : {}}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action toggle / Area Profissional admin button */}
          <div className="hidden md:flex items-center gap-3">
            <button
              id="header-admin-panel-btn"
              onClick={() => navigateTo('admin')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition duration-200 cursor-pointer flex items-center gap-1.5 border ${
                activeTab === 'admin'
                  ? 'text-white border-transparent'
                  : 'bg-white text-stone-800 hover:bg-[#FAF4F2]'
              }`}
              style={
                activeTab === 'admin' 
                  ? { backgroundColor: siteBranding.primaryColor } 
                  : { borderColor: siteBranding.secondaryColor }
              }
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              Área da Profissional
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-stone-600 hover:text-stone-900 focus:outline-hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu drawer overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E4CBC3]/20 bg-white p-4 space-y-2 animate-slide-down">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id as any)}
                  className={`w-full px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-3 transition cursor-pointer ${
                    isActive 
                      ? 'text-white' 
                      : 'text-stone-600 hover:bg-[#FAF4F2]'
                  }`}
                  style={isActive ? { backgroundColor: siteBranding.darkBgColor } : {}}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
            <div className="h-px bg-stone-100 my-2" />
            <button
              id="header-admin-panel-btn-mobile"
              onClick={() => navigateTo('admin')}
              className={`w-full px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-3 ${
                activeTab === 'admin'
                  ? 'text-white'
                  : 'bg-stone-50 text-stone-800 border'
              }`}
              style={
                activeTab === 'admin'
                  ? { backgroundColor: siteBranding.primaryColor }
                  : { borderColor: siteBranding.secondaryColor }
              }
            >
              <LayoutDashboard className="h-4 w-4" />
              Área da Profissional (Dona)
            </button>
          </div>
        )}
      </header>

      {/* Main Container Sandbox */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {activeTab === 'home' && (
          <PortfolioLanding 
            onNavigate={navigateTo} 
            onSelectService={setSelectedService}
            services={services}
            branding={siteBranding}
            reviews={reviews}
            onAddReview={handleAddReview}
          />
        )}

        {activeTab === 'booking' && (
          <BookingCalendar
            slots={slots}
            onBookSlot={handleBookSlot}
            selectedPreService={selectedService}
            onClearPreService={() => setSelectedService(null)}
            services={services}
            branding={siteBranding}
          />
        )}

        {activeTab === 'courses' && (
          <CourseCatalog
            courses={courses}
            purchasedCourseIds={purchasedCourseIds}
            onPurchaseCourse={handlePurchaseCourse}
            pixConfig={pixConfig}
            branding={siteBranding}
          />
        )}

        {activeTab === 'giveaways' && (
          <GiveawayHub
            giveaways={giveaways}
            participants={participants}
            onJoinGiveaway={handleJoinGiveaway}
            branding={siteBranding}
          />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard
            appointments={appointments}
            slots={slots}
            courses={courses}
            giveaways={giveaways}
            participants={participants}
            services={services}
            pixConfig={pixConfig}
            onAddSlot={handleAddSlot}
            onRemoveSlot={handleRemoveSlot}
            onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
            onAddCourse={handleAddCourse}
            onEditCourse={handleEditCourse}
            onDeleteCourse={handleDeleteCourse}
            onAddGiveaway={handleAddGiveaway}
            onEditGiveaway={handleEditGiveaway}
            onDeleteGiveaway={handleDeleteGiveaway}
            onDrawGiveawayWinner={handleDrawGiveawayWinner}
            onAddService={handleAddService}
            onEditService={handleEditService}
            onDeleteService={handleDeleteService}
            onSavePixConfig={savePixConfigState}
            branding={siteBranding}
            onSaveBranding={saveSiteBranding}
            reviews={reviews}
            onRemoveReview={handleRemoveReview}
            onClearAllData={handleClearAllData}
          />
        )}
      </main>

      {/* Aesthetic Footer */}
      <footer className="text-stone-400 py-12 border-t border-stone-800 text-xs text-stone-200" style={{ backgroundColor: siteBranding.darkBgColor }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: siteBranding.primaryColor }}>
                <Scissors className="h-3.5 w-3.5" style={{ color: siteBranding.secondaryColor }} />
              </div>
              <span className="font-serif text-sm font-black tracking-widest text-[#FAF4F2] uppercase">{siteBranding.studioName} {siteBranding.studioSubtitle}</span>
            </div>
            <p className="text-stone-400 leading-relaxed max-w-xs">
              Estúdio de beleza e centro de aperfeiçoamento de luxo de <strong>{siteBranding.designerName}</strong> comprometido com técnicas impecáveis e saúde das unhas.
            </p>
          </div>

          <div className="space-y-3">
            <p className="font-serif font-black text-white text-sm">Contatos Fáceis</p>
            <p className="leading-relaxed text-stone-300">
              WhatsApp: +{siteBranding.whatsappNumber} <br />
              Atendimento Exclusivo ao Cliente
            </p>
            <div className="flex items-center gap-2.5" style={{ color: siteBranding.primaryColor }}>
              <Instagram className="h-5 w-5" />
              <span className="font-bold">@{siteBranding.instagramHandle}</span>
            </div>
          </div>

          <div className="space-y-3">
            <p className="font-serif font-black text-white text-sm">Praticidade</p>
            <ul className="space-y-2 text-stone-400">
              <li><button onClick={() => navigateTo('booking')} className="hover:text-white cursor-pointer transition text-left">Agendar Avaliação</button></li>
              <li><button onClick={() => navigateTo('courses')} className="hover:text-white cursor-pointer transition text-left">Formação Profissional</button></li>
              <li><button onClick={() => navigateTo('giveaways')} className="hover:text-white cursor-pointer transition text-left">Sorteio Ativo</button></li>
            </ul>
          </div>

          <div className="space-y-3 col-span-1">
            <p className="font-serif font-black text-white text-sm font-serif italic">Compromisso Aura</p>
            <p className="text-stone-400 leading-relaxed">
              Todos os instrumentos metálicos e brocas passam por esterilização cirúrgica padrão de hospitais para garantir sua biossegurança integral.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-stone-800/60 mt-8 flex flex-col sm:flex-row justify-between items-center text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} {siteBranding.studioName} Studio & Academy de {siteBranding.designerName}. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <button onClick={() => navigateTo('admin')} className="hover:text-stone-300 font-semibold cursor-pointer">Painel de Administração da Brenda</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
