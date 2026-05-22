/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  BookOpen, 
  Trophy, 
  Plus, 
  Check, 
  X, 
  Users, 
  DollarSign, 
  CalendarDays, 
  Clock, 
  Play, 
  Trash, 
  Pencil, 
  Settings, 
  Scissors,
  Sparkles,
  Shield,
  Lock
} from 'lucide-react';
import { Appointment, TimeSlot, Course, Giveaway, GiveawayParticipant, Lesson, Service, SiteBranding, ClientReview } from '../types';

interface AdminDashboardProps {
  appointments: Appointment[];
  slots: TimeSlot[];
  courses: Course[];
  giveaways: Giveaway[];
  participants: GiveawayParticipant[];
  services: Service[];
  pixConfig: { key: string; name: string; type: string; city: string };
  onAddSlot: (date: string, time: string) => void;
  onRemoveSlot: (slotId: string) => void;
  onUpdateAppointmentStatus: (id: string, status: 'confirmed' | 'completed' | 'cancelled') => void;
  onAddCourse: (course: Course) => void;
  onEditCourse: (course: Course) => void;
  onDeleteCourse: (courseId: string) => void;
  onAddGiveaway: (giveaway: Giveaway) => void;
  onEditGiveaway: (giveaway: Giveaway) => void;
  onDeleteGiveaway: (giveawayId: string) => void;
  onDrawGiveawayWinner: (giveawayId: string, winnerId: string, winnerName: string) => void;
  onAddService: (service: Service) => void;
  onEditService: (service: Service) => void;
  onDeleteService: (serviceId: string) => void;
  onSavePixConfig: (pixConfig: { key: string; name: string; type: string; city: string }) => void;
  branding: SiteBranding;
  onSaveBranding: (branding: SiteBranding) => void;
  reviews: ClientReview[];
  onRemoveReview: (reviewId: string) => void;
  onClearAllData: () => void;
}

export default function AdminDashboard({
  appointments,
  slots,
  courses,
  giveaways,
  participants,
  services,
  pixConfig,
  onAddSlot,
  onRemoveSlot,
  onUpdateAppointmentStatus,
  onAddCourse,
  onEditCourse,
  onDeleteCourse,
  onAddGiveaway,
  onEditGiveaway,
  onDeleteGiveaway,
  onDrawGiveawayWinner,
  onAddService,
  onEditService,
  onDeleteService,
  onSavePixConfig,
  branding,
  onSaveBranding,
  reviews,
  onRemoveReview,
  onClearAllData
}: AdminDashboardProps) {
  // Helper to handle image files from device, with automatic compression/resizing
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.8);
          callback(compressedDataUrl);
        } else {
          callback(event.target?.result as string);
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Authorization state
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [isRecovering, setIsRecovering] = useState(false);
  const [recoveryEmailInput, setRecoveryEmailInput] = useState('');
  const [recoveryCodeInput, setRecoveryCodeInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [recoveryMessage, setRecoveryMessage] = useState('');
  const [recoveryError, setRecoveryError] = useState('');

  // Active admin tab selection
  const [activeTab, setActiveTab] = useState<'overview' | 'appointments' | 'calendar' | 'courses' | 'giveaways' | 'services' | 'settings' | 'branding' | 'reviews'>('overview');

  // Input states for new Available Time Slot
  const [slotDate, setSlotDate] = useState('');
  const [slotTime, setSlotTime] = useState('09:00');

  // Input states for Courses (Add & Edit)
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [courseTitle, setCourseTitle] = useState('');
  const [courseDesc, setCourseDesc] = useState('');
  const [coursePrice, setCoursePrice] = useState('197');
  const [courseImage, setCourseImage] = useState('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800');
  const [courseCategory, setCourseCategory] = useState('Alongamentos');
  
  // Lesson input fields helper
  const [lessonsList, setLessonsList] = useState<Omit<Lesson, 'id'>[]>([
    { title: 'Introdução e Ferramentas', duration: '15 min', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Conheça quais materiais você necessita para iniciar.' },
    { title: 'Técnica de Lixamento Detalhado', duration: '20 min', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Como atingir o formato almond sem rebarba.' }
  ]);
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonDuration, setLessonDuration] = useState('15 min');

  // Input states for Sorteios (Add & Edit)
  const [editingGiveawayId, setEditingGiveawayId] = useState<string | null>(null);
  const [giveawayTitle, setGiveawayTitle] = useState('');
  const [giveawayPrize, setGiveawayPrize] = useState('');
  const [giveawayDesc, setGiveawayDesc] = useState('');
  const [giveawayDate, setGiveawayDate] = useState('');

  // Input states for Services (Add & Edit)
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceName, setServiceName] = useState('');
  const [servicePrice, setServicePrice] = useState('120');
  const [serviceDuration, setServiceDuration] = useState('90 min');
  const [serviceDesc, setServiceDesc] = useState('');
  const [serviceImage, setServiceImage] = useState('https://images.unsplash.com/photo-1604654894610-df4906b241af?auto=format&fit=crop&q=80&w=800');

  // Input states for PIX Configuration Settings
  const [pixKey, setPixKey] = useState(pixConfig?.key || '');
  const [pixName, setPixName] = useState(pixConfig?.name || '');
  const [pixType, setPixType] = useState(pixConfig?.type || 'E-mail');
  const [pixCity, setPixCity] = useState(pixConfig?.city || 'São Paulo');

  // Sync PIX fields if props fetch/hydrates later
  useEffect(() => {
    if (pixConfig) {
      setPixKey(pixConfig.key);
      setPixName(pixConfig.name);
      setPixType(pixConfig.type);
      setPixCity(pixConfig.city);
    }
  }, [pixConfig]);

  // Site branding inputs initialized from props
  const [studioName, setStudioName] = useState(branding?.studioName || '');
  const [studioSubtitle, setStudioSubtitle] = useState(branding?.studioSubtitle || '');
  const [designerName, setDesignerName] = useState(branding?.designerName || '');
  const [whatsappNumber, setWhatsappNumber] = useState(branding?.whatsappNumber || '');
  const [instagramHandle, setInstagramHandle] = useState(branding?.instagramHandle || '');
  const [primaryColor, setPrimaryColor] = useState(branding?.primaryColor || '#C08D7F');
  const [secondaryColor, setSecondaryColor] = useState(branding?.secondaryColor || '#F5E5E0');
  const [darkBgColor, setDarkBgColor] = useState(branding?.darkBgColor || '#1C1917');
  const [profilePhoto, setProfilePhoto] = useState(branding?.profilePhoto || '');
  const [heroImage, setHeroImage] = useState(branding?.heroImage || '');
  const [aboutImage, setAboutImage] = useState(branding?.aboutImage || '');
  const [shortBioIntro, setShortBioIntro] = useState(branding?.shortBioIntro || '');
  const [biography, setBiography] = useState(branding?.biography || '');
  const [adminPin, setAdminPin] = useState(branding?.adminPin || '963852');
  const [adminEmail, setAdminEmail] = useState(branding?.adminEmail || 'brenda@auranails.com');
  const [recoveryCode, setRecoveryCode] = useState(branding?.recoveryCode || 'AURARECOVER99');
  const [brandingSuccess, setBrandingSuccess] = useState('');

  // Sync state if props change (hydrating from localStorage)
  useEffect(() => {
    if (branding) {
      setStudioName(branding.studioName);
      setStudioSubtitle(branding.studioSubtitle);
      setDesignerName(branding.designerName);
      setWhatsappNumber(branding.whatsappNumber);
      setInstagramHandle(branding.instagramHandle);
      setPrimaryColor(branding.primaryColor);
      setSecondaryColor(branding.secondaryColor);
      setDarkBgColor(branding.darkBgColor);
      setProfilePhoto(branding.profilePhoto);
      setHeroImage(branding.heroImage);
      setAboutImage(branding.aboutImage);
      setShortBioIntro(branding.shortBioIntro);
      setBiography(branding.biography);
      setAdminPin(branding.adminPin || '963852');
      setAdminEmail(branding.adminEmail || 'brenda@auranails.com');
      setRecoveryCode(branding.recoveryCode || 'AURARECOVER99');
    }
  }, [branding]);

  const handleUpdateBrandingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveBranding({
      studioName,
      studioSubtitle,
      designerName,
      whatsappNumber,
      instagramHandle,
      primaryColor,
      secondaryColor,
      darkBgColor,
      profilePhoto,
      heroImage,
      aboutImage,
      shortBioIntro,
      biography,
      adminPin,
      adminEmail,
      recoveryCode
    });
    setBrandingSuccess("Sucesso! O estilo do site foi atualizado e as configurações foram salvas em tempo real.");
    setTimeout(() => {
      setBrandingSuccess('');
    }, 5500);
  };

  // Drawing spinner state variables
  const [isDrawingForId, setIsDrawingForId] = useState<string | null>(null);
  const [spinnerName, setSpinnerName] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const correctEmail = (branding?.adminEmail || 'brenda@auranails.com').trim().toLowerCase();
    const correctPin = (branding?.adminPin || '963852').trim();
    
    const emailInputTrim = emailInput.trim().toLowerCase();
    const pinInputTrim = pinInput.trim();

    if (emailInputTrim === correctEmail && pinInputTrim === correctPin) {
      setIsAdminAuth(true);
      setAuthError('');
    } else {
      setAuthError('E-mail ou Senha de Segurança incorreta! Verifique os dados de acesso e tente novamente.');
    }
  };

  const handleVerifyRecoveryCode = (e: React.FormEvent) => {
    e.preventDefault();
    const correctEmail = (branding?.adminEmail || 'fabianaaparecidasilverio123@gmail.com').trim().toLowerCase();
    const correctCode = (branding?.recoveryCode || 'AURARECOVER99').trim().toUpperCase();
    const inputEmail = recoveryEmailInput.trim().toLowerCase();
    const inputCode = recoveryCodeInput.trim().toUpperCase();

    if (inputEmail === correctEmail && inputCode === correctCode) {
      setRecoveryMessage('✓ Código de segurança válido! Defina sua nova senha de 6 caracteres abaixo.');
      setRecoveryError('');
    } else {
      setRecoveryError('E-mail administrativo ou código de recuperação incorreto! Verifique os dados e tente novamente.');
      setRecoveryMessage('');
    }
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPasswordInput.trim().length !== 6) {
      setRecoveryError('A senha de segurança deve conter exatamente 6 caracteres.');
      return;
    }

    const updatedPin = newPasswordInput.trim();
    onSaveBranding({
      ...branding,
      adminPin: updatedPin
    });

    setAdminPin(updatedPin);
    setPinInput(updatedPin);
    setRecoveryMessage('✓ Perfeito! Sua senha de segurança foi redefinida com sucesso para o painel. Faça o seu login agora.');
    setIsRecovering(false);
    setRecoveryCodeInput('');
    setNewPasswordInput('');
    setAuthError('');
  };

  const handleAddSlotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slotDate || !slotTime) {
      alert('Selecione data e hora corretos.');
      return;
    }
    onAddSlot(slotDate, slotTime);
    alert(`Novo horário criado com sucesso: ${slotDate} às ${slotTime}`);
  };

  const handleAddLessonHelper = () => {
    if (!lessonTitle.trim()) return;
    setLessonsList(prev => [...prev, {
      title: lessonTitle,
      duration: lessonDuration || '15 min',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      description: 'Uma aula do curso criado pelo painel administrador.'
    }]);
    setLessonTitle('');
  };

  // Course Add or Update
  const handleCreateCourseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseTitle.trim() || !courseDesc.trim() || !coursePrice) {
      alert('Por favor, preencha todos os campos fundamentais do curso.');
      return;
    }

    const compiledLessons: Lesson[] = lessonsList.map((l, index) => ({
      ...l,
      id: `lesson_added_${Date.now()}_${index}`
    }));

    if (editingCourseId) {
      // Modify course
      onEditCourse({
        id: editingCourseId,
        title: courseTitle,
        name: courseTitle,
        description: courseDesc,
        price: parseFloat(coursePrice),
        coverImage: courseImage,
        category: courseCategory,
        lessons: compiledLessons
      });
      alert(`Curso "${courseTitle}" modificado com sucesso!`);
      setEditingCourseId(null);
    } else {
      // Create course
      const newCourse: Course = {
        id: `course_${Date.now()}`,
        title: courseTitle,
        name: courseTitle,
        description: courseDesc,
        price: parseFloat(coursePrice),
        coverImage: courseImage,
        category: courseCategory,
        lessons: compiledLessons
      };
      onAddCourse(newCourse);
      alert(`Curso "${courseTitle}" publicado no site com sucesso!`);
    }

    // Reset forms
    setCourseTitle('');
    setCourseDesc('');
    setLessonsList([]);
    setCoursePrice('197');
    setCourseImage('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800');
    setCourseCategory('Alongamentos');
  };

  const handleEditCourseClick = (c: Course) => {
    setEditingCourseId(c.id);
    setCourseTitle(c.name);
    setCourseDesc(c.description);
    setCoursePrice(c.price.toString());
    setCourseImage(c.coverImage);
    setCourseCategory(c.category);
    setLessonsList(c.lessons);
    // Smooth scroll back to form
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleCancelEditCourse = () => {
    setEditingCourseId(null);
    setCourseTitle('');
    setCourseDesc('');
    setCoursePrice('197');
    setCourseImage('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800');
    setCourseCategory('Alongamentos');
    setLessonsList([
      { title: 'Introdução e Ferramentas', duration: '15 min', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Conheça quais materiais você necessita para iniciar.' },
      { title: 'Técnica de Lixamento Detalhado', duration: '20 min', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', description: 'Como atingir o formato almond sem rebarba.' }
    ]);
  };

  // Giveaway Add or Update
  const handleCreateGiveawaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!giveawayTitle.trim() || !giveawayPrize.trim() || !giveawayDate) {
      alert('Selecione título, data fim e prêmio.');
      return;
    }

    if (editingGiveawayId) {
      const gFind = giveaways.find(g => g.id === editingGiveawayId);
      onEditGiveaway({
        id: editingGiveawayId,
        name: giveawayTitle,
        title: giveawayTitle,
        prize: giveawayPrize,
        description: giveawayDesc,
        endDate: giveawayDate,
        winnerId: gFind?.winnerId || null,
        winnerName: gFind?.winnerName || null,
        status: gFind?.status || 'active'
      });
      alert(`Sorteio "${giveawayTitle}" editado com sucesso!`);
      setEditingGiveawayId(null);
    } else {
      const newGiveaway: Giveaway = {
        id: `giveaway_${Date.now()}`,
        name: giveawayTitle,
        title: giveawayTitle,
        prize: giveawayPrize,
        description: giveawayDesc,
        endDate: giveawayDate,
        winnerId: null,
        winnerName: null,
        status: 'active'
      };
      onAddGiveaway(newGiveaway);
      alert(`Sorteio "${giveawayTitle}" lançado com inscrições abertas!`);
    }

    // Reset forms
    setGiveawayTitle('');
    setGiveawayPrize('');
    setGiveawayDesc('');
    setGiveawayDate('');
  };

  const handleEditGiveawayClick = (g: Giveaway) => {
    setEditingGiveawayId(g.id);
    setGiveawayTitle(g.name);
    setGiveawayPrize(g.prize);
    setGiveawayDesc(g.description || '');
    setGiveawayDate(g.endDate);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleCancelEditGiveaway = () => {
    setEditingGiveawayId(null);
    setGiveawayTitle('');
    setGiveawayPrize('');
    setGiveawayDesc('');
    setGiveawayDate('');
  };

  const handleSimulateDrawing = (giveaway: Giveaway) => {
    const drawParticipants = participants.filter(p => p.giveawayId === giveaway.id);
    if (drawParticipants.length === 0) {
      alert("Nenhum participante inscrito neste sorteio ainda. Cadastre alguém na aba de Sorteios antes de iniciar!");
      return;
    }

    setIsDrawingForId(giveaway.id);

    let counter = 0;
    const interval = setInterval(() => {
      // Pick random names to spin
      const idx = Math.floor(Math.random() * drawParticipants.length);
      const randomPart = drawParticipants[idx];
      if (randomPart) {
        setSpinnerName(randomPart.name);
      }
      counter++;

      if (counter > 25) { // spin 25 times
        clearInterval(interval);
        
        // Final draw
        const finalIdx = Math.floor(Math.random() * drawParticipants.length);
        const winner = drawParticipants[finalIdx];
        if (winner) {
          setSpinnerName(winner.name);
          
          // Submit to global state
          onDrawGiveawayWinner(giveaway.id, winner.id, winner.name);
        }
        setIsDrawingForId(null);
      }
    }, 120); // speed of spin
  };

  // Service (Procedimento) Add or Update
  const handleServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceName.trim() || !servicePrice.trim() || !serviceDuration.trim()) {
      alert('Preencha os campos vitais do procedimento.');
      return;
    }

    if (editingServiceId) {
      onEditService({
        id: editingServiceId,
        name: serviceName,
        price: parseFloat(servicePrice),
        duration: serviceDuration,
        description: serviceDesc,
        image: serviceImage
      });
      alert(`Serviço "${serviceName}" editado com sucesso!`);
      setEditingServiceId(null);
    } else {
      const newService: Service = {
        id: `svc_${Date.now()}`,
        name: serviceName,
        price: parseFloat(servicePrice),
        duration: serviceDuration,
        description: serviceDesc,
        image: serviceImage
      };
      onAddService(newService);
      alert(`Serviço de Luxo "${serviceName}" cadastrado no catálogo!`);
    }

    // Reset forms
    setServiceName('');
    setServicePrice('120');
    setServiceDuration('90 min');
    setServiceDesc('');
    setServiceImage('https://images.unsplash.com/photo-1604654894610-df4906b241af?auto=format&fit=crop&q=80&w=800');
  };

  const handleEditServiceClick = (s: Service) => {
    setEditingServiceId(s.id);
    setServiceName(s.name);
    setServicePrice(s.price.toString());
    setServiceDuration(s.duration);
    setServiceDesc(s.description);
    setServiceImage(s.image);
    window.scrollTo({ top: 125, behavior: 'smooth' });
  };

  const handleCancelEditService = () => {
    setEditingServiceId(null);
    setServiceName('');
    setServicePrice('120');
    setServiceDuration('90 min');
    setServiceDesc('');
    setServiceImage('https://images.unsplash.com/photo-1604654894610-df4906b241af?auto=format&fit=crop&q=80&w=800');
  };

  // Save PIX credentials setup
  const handleSavePixConfigSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pixKey.trim() || !pixName.trim() || !pixCity.trim()) {
      alert('Por favor, preencha a Chave, Beneficiário completo e Cidade.');
      return;
    }
    onSavePixConfig({
      key: pixKey,
      name: pixName,
      type: pixType,
      city: pixCity
    });
    alert('Dados de Recebimento PIX atualizados com sucesso no sistema!');
  };

  // Financial Stats Calculation in Admin Panel
  const completedAppointmentsRevenue = appointments
    .filter(a => a.status === 'completed' || a.status === 'confirmed')
    .reduce((sum, a) => sum + a.price, 0);

  // Bill calculations representing live states of financial reports
  const getPurchasedCount = () => {
    try {
      return JSON.parse(localStorage.getItem('aura_purchases') || '[]').length;
    } catch {
      return 0;
    }
  };
  const purchasedCount = getPurchasedCount();
  const totalFinancialBilling = completedAppointmentsRevenue + (purchasedCount * 197);

  if (!isAdminAuth) {
    if (isRecovering) {
      return (
        <div className="max-w-md mx-auto bg-white rounded-2xl border border-amber-200 shadow-lg p-8 space-y-6 animate-fade-in relative overflow-hidden">
          {/* Decorative Security Border Accent */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 to-amber-600" />
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-amber-50 border border-amber-200 text-amber-650 rounded-full flex items-center justify-center mx-auto shadow-2xs">
              <Shield className="h-6 w-6" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-stone-855">Recuperação de Acesso</h2>
            <p className="text-xs text-stone-400">Insira o seu e-mail cadastrado e código mestre de segurança para atualizar a sua senha de administradora.</p>
          </div>

          {recoveryMessage ? (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 text-xs leading-relaxed font-semibold">
                {recoveryMessage}
              </div>
              
              {recoveryMessage.includes('válido') ? (
                <form onSubmit={handleResetPassword} className="space-y-4 animate-fade-in">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Nova Senha de Acesso (Exatos 6 Caracteres)</label>
                    <input
                      type="password"
                      maxLength={6}
                      required
                      value={newPasswordInput}
                      onChange={(e) => setNewPasswordInput(e.target.value)}
                      placeholder="Ex: ab@123 ou 123456"
                      className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-center text-sm font-semibold tracking-wide focus:outline-hidden focus:border-emerald-500 font-mono"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition duration-150 cursor-pointer"
                  >
                    Gravar Nova Senha
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setIsRecovering(false);
                    setRecoveryMessage('');
                    setRecoveryError('');
                  }}
                  className="w-full py-2.5 bg-stone-900 text-white font-semibold rounded-xl text-xs uppercase"
                >
                  Voltar para login
                </button>
              )}
            </div>
          ) : (
            <form onSubmit={handleVerifyRecoveryCode} className="space-y-4">
              <div className="space-y-1.5 align-left">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block text-left">Confirme seu E-mail Administrativo</label>
                <input
                  type="email"
                  required
                  value={recoveryEmailInput}
                  onChange={(e) => setRecoveryEmailInput(e.target.value)}
                  placeholder="Seu e-mail cadastrado"
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-sm text-stone-800 focus:outline-hidden focus:border-[#C08D7F]"
                />
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block text-left">Insira seu Código Master de Recuperação</label>
                <input
                  type="text"
                  required
                  value={recoveryCodeInput}
                  onChange={(e) => setRecoveryCodeInput(e.target.value)}
                  placeholder="Digite seu código de redefinição"
                  className="w-full px-4 py-3 border border-stone-200 rounded-xl text-center font-mono text-sm tracking-widest uppercase focus:outline-hidden focus:border-[#C08D7F]"
                />
              </div>

              {recoveryError && (
                <p className="text-rose-600 text-xs text-center font-semibold leading-relaxed">{recoveryError}</p>
              )}

              <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/60 text-[10px] text-stone-500 leading-relaxed space-y-1 text-left">
                <p className="font-bold text-stone-700">💡 Como redefinir meu acesso?</p>
                <p>Se você perdeu sua senha de 6 caracteres, preencha o seu e-mail administrativo oficial e o código master de segurança.</p>
                <p className="text-stone-400">Ao ratificar ambos os dados com sucesso, o painel liberará imediatamente o campo para digitação da sua nova senha.</p>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-sm font-semibold transition duration-150 cursor-pointer"
                >
                  Confirmar Dados e Redefinir Senha
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsRecovering(false);
                    setRecoveryError('');
                    setRecoveryMessage('');
                  }}
                  className="w-full text-center py-2 text-xs text-stone-500 hover:text-stone-800 font-bold transition cursor-pointer"
                >
                  Voltar para o Login comum
                </button>
              </div>
            </form>
          )}
        </div>
      );
    }

    return (
      <div className="max-w-md mx-auto bg-white rounded-2xl border border-[#E4CBC3] shadow-lg p-8 space-y-6 animate-fade-in relative overflow-hidden">
        {/* Top styling strip */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#C08D7F] to-[#E4CBC3]" />
        
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-[#FAF4F2] border border-[#E4CBC3] text-[#C08D7F] rounded-full flex items-center justify-center mx-auto shadow-2xs">
            <LayoutDashboard className="h-6 w-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-stone-800">Módulo Administrativo</h2>
          <p className="text-xs text-stone-400">Acesse com as credenciais do estúdio para gerenciar horários, sorteios, avaliações, cursos e faturamento em tempo real.</p>
        </div>

        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div className="space-y-1.5 align-left">
            <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block text-left">E-mail Administrativo</label>
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Ex: brenda@auranails.com"
              className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-sm text-stone-800 focus:outline-hidden focus:border-[#C08D7F]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block text-left">Senha de Segurança</label>
            <input
              id="admin-pin-input"
              type="password"
              maxLength={6}
              required
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Digite a senha de 6 caracteres"
              className="w-full px-4 py-3 border border-stone-200 rounded-xl text-center font-mono text-lg tracking-widest focus:outline-hidden focus:border-[#C08D7F]"
            />
          </div>

          {authError && (
            <p className="text-rose-600 text-xs text-center leading-relaxed font-semibold">{authError}</p>
          )}

          <div className="flex items-center justify-between text-xs pt-1">
            <button
              type="button"
              onClick={() => {
                setIsRecovering(true);
                setAuthError('');
              }}
              className="text-[#C08D7F] hover:text-[#b07d6f] font-bold tracking-tight transition cursor-pointer"
            >
              Esqueceu as credenciais de acesso?
            </button>
          </div>

          <button
            id="admin-login-submit"
            type="submit"
            className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-sm font-semibold transition duration-200 cursor-pointer"
          >
            Acessar Painel de Controle
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      {/* Top Banner Navigation Row */}
      <div className="bg-stone-900 text-white p-6 rounded-2xl border border-stone-800 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="space-y-0.5">
          <h2 className="font-serif text-xl font-bold tracking-tight">Painel da Profissional</h2>
          <p className="text-[11px] text-[#ECD7D0] uppercase font-bold tracking-wider">Aura Nails Studio & Academy de Luxo</p>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs">
          <button
            id="admin-tab-overview"
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
              activeTab === 'overview' ? 'bg-[#C08D7F] text-white' : 'bg-stone-800 text-stone-300 hover:bg-stone-750'
            }`}
          >
            Visão Geral
          </button>
          <button
            id="admin-tab-appointments"
            onClick={() => setActiveTab('appointments')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
              activeTab === 'appointments' ? 'bg-[#C08D7F] text-white' : 'bg-stone-800 text-stone-300 hover:bg-stone-750'
            }`}
          >
            Atendimentos ({appointments.length})
          </button>
          <button
            id="admin-tab-calendar"
            onClick={() => setActiveTab('calendar')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
              activeTab === 'calendar' ? 'bg-[#C08D7F] text-white' : 'bg-stone-800 text-stone-300 hover:bg-stone-750'
            }`}
          >
            Horários Livres
          </button>
          <button
            id="admin-tab-services"
            onClick={() => setActiveTab('services')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
              activeTab === 'services' ? 'bg-[#C08D7F] text-white' : 'bg-stone-800 text-stone-300 hover:bg-stone-750'
            }`}
          >
            Procedimentos ({services.length})
          </button>
          <button
            id="admin-tab-courses"
            onClick={() => setActiveTab('courses')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
              activeTab === 'courses' ? 'bg-[#C08D7F] text-white' : 'bg-stone-800 text-stone-300 hover:bg-stone-750'
            }`}
          >
            Cursos ({courses.length})
          </button>
          <button
            id="admin-tab-giveaways"
            onClick={() => setActiveTab('giveaways')}
            className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
              activeTab === 'giveaways' ? 'bg-[#C08D7F] text-white' : 'bg-stone-800 text-stone-300 hover:bg-stone-750'
            }`}
          >
            Sorteios
          </button>
          <button
            id="admin-tab-branding"
            onClick={() => setActiveTab('branding')}
            className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'branding' ? 'bg-[#C08D7F] text-white shadow-xs' : 'bg-stone-800 text-stone-300 hover:bg-stone-750 border border-[#E4CBC3]/20'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C08D7F]" /> Estilos & Fotos
          </button>
          <button
            id="admin-tab-reviews"
            onClick={() => setActiveTab('reviews')}
            className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'reviews' ? 'bg-[#C08D7F] text-white shadow-xs' : 'bg-stone-800 text-stone-300 hover:bg-stone-750 border border-[#E4CBC3]/20'
            }`}
          >
            <Users className="h-3.5 w-3.5 text-amber-500" /> Depoimentos ({reviews.length})
          </button>
          <button
            id="admin-tab-settings"
            onClick={() => setActiveTab('settings')}
            className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'settings' ? 'bg-[#C08D7F] text-white animate-pulse' : 'bg-stone-800 text-stone-300 hover:bg-stone-750 border border-[#E4CBC3]/20'
            }`}
          >
            <Settings className="h-3.5 w-3.5" /> Ajustes PIX
          </button>
        </div>
      </div>

      {/* Dynamic Content Boxes */}

      {/* 1. OVERVIEW KPIS */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-stone-150 space-y-2 shadow-3xs">
              <div className="flex justify-between items-center text-stone-400">
                <span className="text-[10px] font-bold uppercase tracking-wider">Faturamento</span>
                <DollarSign className="h-4 w-4 text-[#C08D7F]" />
              </div>
              <p className="text-2xl font-black font-serif text-stone-900">R$ {totalFinancialBilling.toFixed(2)}</p>
              <p className="text-[9px] text-stone-400 font-medium">Balanço geral de vendas reais</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-stone-150 space-y-2 shadow-3xs">
              <div className="flex justify-between items-center text-stone-400">
                <span className="text-[10px] font-bold uppercase tracking-wider">Agendamentos</span>
                <CalendarDays className="h-4 w-4 text-stone-600" />
              </div>
              <p className="text-2xl font-black font-serif text-stone-900">{appointments.length}</p>
              <p className="text-[9px] text-stone-400 font-medium font-sans">Total de reservas confirmadas</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-stone-150 space-y-2 shadow-3xs">
              <div className="flex justify-between items-center text-stone-400">
                <span className="text-[10px] font-bold uppercase tracking-wider">Alunas Onlines</span>
                <Users className="h-4 w-4 text-stone-600" />
              </div>
              <p className="text-2xl font-black font-serif text-stone-900">
                {purchasedCount}
              </p>
              <p className="text-[9px] text-stone-400 font-medium">Cursos catalogados: {courses.length}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-stone-150 space-y-2 shadow-3xs">
              <div className="flex justify-between items-center text-stone-400">
                <span className="text-[10px] font-bold uppercase tracking-wider">Sorteios Realizados</span>
                <Trophy className="h-4 w-4 text-amber-500 fill-amber-100" />
              </div>
              <p className="text-2xl font-black font-serif text-stone-900">
                {giveaways.filter(g => g.status === 'drawn').length} Sorteios
              </p>
              <p className="text-[9px] text-stone-400 font-medium">{giveaways.filter(g => g.status === 'active').length} sorteios ativos rodando</p>
            </div>
          </div>

          {/* Quick schedules queue table */}
          <div className="bg-white rounded-2xl p-6 border border-stone-150 space-y-4 shadow-3xs">
            <h4 className="font-serif text-base font-bold text-stone-800">Próximos Agendamentos Confirmados</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-stone-600">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-100 text-[10px] uppercase text-stone-500 font-extrabold">
                    <th className="p-3">Cliente</th>
                    <th className="p-3">Serviço Desejado</th>
                    <th className="p-3">Data</th>
                    <th className="p-3">Horário</th>
                    <th className="p-3">Fone</th>
                    <th className="p-3">Preço</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {appointments.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-4 text-center text-stone-400 italic">Nenhum atendimento agendado pelas clientes ainda.</td>
                    </tr>
                  ) : (
                    appointments.map((appt) => (
                      <tr key={appt.id}>
                        <td className="p-3 font-semibold text-stone-900">{appt.clientName}</td>
                        <td className="p-3 font-semibold text-[#C08D7F]">{appt.serviceType}</td>
                        <td className="p-3">{new Date(appt.date + 'T00:00:00').toLocaleDateString('pt-BR', { dateStyle: 'short' })}</td>
                        <td className="p-3 font-mono font-bold text-stone-800">{appt.time}h</td>
                        <td className="p-3">{appt.clientPhone}</td>
                        <td className="p-3 font-mono font-bold">R$ {appt.price.toFixed(2)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 2. APPOINTMENTS OPERATIONS */}
      {activeTab === 'appointments' && (
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-stone-150 space-y-6 shadow-3xs">
          <div className="space-y-1">
            <h3 className="font-serif text-xl font-bold text-stone-900">Gerência Avançada de Clientes</h3>
            <p className="text-xs text-stone-500">Altere o andamento dos horários marcados ou cancele vagas inadequadas.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {appointments.length === 0 ? (
              <p className="col-span-full text-center text-stone-400 italic py-8">Nenhum agendamento registrado ainda.</p>
            ) : (
              appointments.map((appt) => (
                <div key={appt.id} className="border border-stone-150 rounded-xl p-5 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-stone-800 text-sm">{appt.clientName}</h4>
                        <p className="text-[10px] text-stone-400 font-medium font-serif">{appt.serviceType}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                        appt.status === 'completed' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                          : appt.status === 'cancelled'
                          ? 'bg-rose-50 text-rose-700 border border-rose-100'
                          : 'bg-amber-50 text-amber-700 border border-amber-100'
                      }`}>
                        {appt.status}
                      </span>
                    </div>

                    <div className="h-px bg-stone-100" />

                    <div className="space-y-1.5 text-xs text-stone-600 font-medium">
                      <p className="flex justify-between">
                        <span>Data:</span>
                        <span className="font-semibold text-stone-800">{new Date(appt.date + 'T00:00:00').toLocaleDateString('pt-BR')}</span>
                      </p>
                      <p className="flex justify-between">
                        <span>Horário:</span>
                        <span className="font-semibold text-stone-800">{appt.time} hrs</span>
                      </p>
                      <p className="flex justify-between">
                        <span>Fone:</span>
                        <span className="font-semibold text-stone-800">{appt.clientPhone}</span>
                      </p>
                      <p className="flex justify-between">
                        <span>E-mail:</span>
                        <span className="font-semibold text-stone-800 truncate max-w-[150px]">{appt.clientEmail}</span>
                      </p>
                      <p className="flex justify-between border-t border-stone-50 pt-1.5 font-bold">
                        <span>Valor:</span>
                        <span className="font-mono text-[#C08D7F]">R$ {appt.price.toFixed(2)}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    {appt.status !== 'completed' && appt.status !== 'cancelled' && (
                      <>
                        <button
                          id={`complete-appt-${appt.id}`}
                          onClick={() => onUpdateAppointmentStatus(appt.id, 'completed')}
                          className="flex-1 py-1 px-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition duration-150 cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" /> Concluir
                        </button>
                        <button
                          id={`cancel-appt-${appt.id}`}
                          onClick={() => onUpdateAppointmentStatus(appt.id, 'cancelled')}
                          className="flex-1 py-1 px-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition duration-150 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" /> Cancelar
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 3. CALENDAR HOURLY SEED MANAGER */}
      {activeTab === 'calendar' && (
        <div className="grid md:grid-cols-12 gap-8 items-start">
          {/* Creator form */}
          <div className="md:col-span-5 bg-white p-6 rounded-2xl border border-stone-150 space-y-6 shadow-3xs animate-fade-in">
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-stone-800">Oferecer Nova Vaga</h3>
              <p className="text-xs text-stone-400">Insira datas e horas livres para que clientes agendem no calendário.</p>
            </div>

            <form onSubmit={handleAddSlotSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Escolha o Dia</label>
                <input
                  id="admin-slot-date"
                  type="date"
                  required
                  value={slotDate}
                  onChange={(e) => setSlotDate(e.target.value)}
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Escolha o Horário</label>
                <select
                  id="admin-slot-time"
                  value={slotTime}
                  onChange={(e) => setSlotTime(e.target.value)}
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden cursor-pointer"
                >
                  <option value="09:00">09:00 AM</option>
                  <option value="10:30">10:30 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="13:00">13:00 PM</option>
                  <option value="14:30">14:30 PM</option>
                  <option value="16:00">16:00 PM</option>
                  <option value="17:30">17:30 PM</option>
                  <option value="19:00">19:00 PM</option>
                  <option value="20:30">20:30 PM</option>
                </select>
              </div>

              <button
                id="admin-slot-submit"
                type="submit"
                className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition duration-200 cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Plus className="h-4 w-4" /> Publicar Vaga no Calendário
              </button>
            </form>
          </div>

          {/* Quick list slots */}
          <div className="md:col-span-7 bg-white p-6 rounded-2xl border border-stone-150 space-y-4 shadow-3xs">
            <h3 className="font-serif text-lg font-bold text-stone-800">Horários de Vagas Cadastradas</h3>
            <div className="max-h-[420px] overflow-y-auto space-y-2 pr-1 divide-y divide-stone-50">
              {slots.length === 0 ? (
                <p className="text-center text-stone-400 py-6 text-xs italic">Nenhum horário aberto no calendário.</p>
              ) : (
                slots.map((slot) => (
                  <div key={slot.id} className="flex justify-between items-center py-2.5 text-xs text-stone-700 first:pt-0">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-[#C08D7F]" />
                      <span className="font-semibold text-stone-800">
                        {new Date(slot.date + 'T00:00:00').toLocaleDateString('pt-BR')} às {slot.time} hrs
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                        slot.isBooked ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {slot.isBooked ? 'Agendado' : 'Livre'}
                      </span>
                      <button
                        id={`delete-slot-${slot.id}`}
                        onClick={() => {
                          if (confirm("Tens certeza que deseja excluir esta vaga?")) {
                            onRemoveSlot(slot.id);
                          }
                        }}
                        className="text-stone-300 hover:text-rose-600 transition duration-150 cursor-pointer p-1"
                      >
                        <Trash className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. PROCEDIMENTOS (SERVICES) MANAGER */}
      {activeTab === 'services' && (
        <div className="grid md:grid-cols-12 gap-8 items-start animate-fade-in">
          {/* Creator Form */}
          <div className="md:col-span-5 bg-white p-6 rounded-2xl border border-stone-150 space-y-6 shadow-3xs">
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-stone-900">
                {editingServiceId ? '✏️ Editar Procedimento de Luxo' : '✨ Criar Lindo Procedimento'}
              </h3>
              <p className="text-xs text-stone-400">Defina o nome, valor, foto e tempo padrão do serviço oferecido.</p>
            </div>

            <form onSubmit={handleServiceSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Nome do Procedimento</label>
                <input
                  id="admin-service-name"
                  type="text"
                  required
                  value={serviceName}
                  onChange={(e) => setServiceName(e.target.value)}
                  placeholder="Ex: Banho de Gel Luxuoso"
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Descrição Detalhada</label>
                <textarea
                  id="admin-service-desc"
                  required
                  rows={3}
                  value={serviceDesc}
                  onChange={(e) => setServiceDesc(e.target.value)}
                  placeholder="Descreva as etapas técnicas envolvidas, saúde promovida etc..."
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Preço Cobrado (R$)</label>
                  <input
                    id="admin-service-price"
                    type="number"
                    required
                    value={servicePrice}
                    onChange={(e) => setServicePrice(e.target.value)}
                    placeholder="120"
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Duração Estimada</label>
                  <input
                    id="admin-service-duration"
                    type="text"
                    required
                    value={serviceDuration}
                    onChange={(e) => setServiceDuration(e.target.value)}
                    placeholder="Ex: 90 min"
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Imagem (URL da Imagem ou Arquivo da Galeria)</label>
                <div className="space-y-2">
                  <input
                    id="admin-service-image"
                    type="text"
                    required
                    value={serviceImage}
                    onChange={(e) => setServiceImage(e.target.value)}
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-xs text-stone-600 focus:outline-hidden font-mono"
                    placeholder="Cole um link ou selecione um arquivo abaixo"
                  />
                  <div className="flex items-center gap-2">
                    <label className="px-3 py-1.5 bg-stone-105 hover:bg-stone-200 border border-stone-200 rounded-xl text-xs text-stone-700 font-bold cursor-pointer transition flex items-center justify-center gap-1.5 select-none text-[11px]">
                      <span>📁 Pegar da Galeria</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageFileChange(e, setServiceImage)}
                      />
                    </label>
                    {serviceImage && serviceImage.startsWith('data:image/') && (
                      <span className="text-[10px] text-emerald-600 font-bold">
                        ✓ Imagem carregada com sucesso!
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  id="admin-service-submit"
                  type="submit"
                  className="flex-1 py-3 bg-[#C08D7F] hover:bg-[#b07d70] text-white rounded-xl text-xs font-bold transition duration-200 cursor-pointer shadow-xs uppercase tracking-wider"
                >
                  {editingServiceId ? 'Salvar Edição' : 'Publicar Serviço'}
                </button>
                {editingServiceId && (
                  <button
                    type="button"
                    onClick={handleCancelEditService}
                    className="py-3 px-4 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-bold uppercase transition"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Listing */}
          <div className="md:col-span-7 bg-white p-6 rounded-2xl border border-stone-150 space-y-4 shadow-3xs">
            <h3 className="font-serif text-lg font-bold text-stone-800">Serviços Cadastrados no Portfolio ({services.length})</h3>
            <div className="divide-y divide-stone-100 space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {services.map((svc) => (
                <div key={svc.id} className="pt-3 first:pt-0 flex items-start gap-4">
                  <img 
                    src={svc.image} 
                    alt={svc.name} 
                    className="h-16 w-16 rounded-xl object-cover border border-stone-150"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-serif font-black text-sm text-stone-800 leading-tight truncate">{svc.name}</h4>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => handleEditServiceClick(svc)}
                          className="p-1 px-1.5 bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-600 hover:text-[#C08D7F] rounded-md text-[10px] font-bold flex items-center gap-1 transition"
                        >
                          <Pencil className="h-3 w-3" /> Editar
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Excluir procedimento "${svc.name}" do site? Clientes não poderão agendá-lo.`)) {
                              onDeleteService(svc.id);
                            }
                          }}
                          className="p-1 text-stone-300 hover:text-rose-600 transition"
                        >
                          <Trash className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-[11px] text-stone-500 line-clamp-2 leading-relaxed">{svc.description}</p>
                    <div className="flex gap-4 text-[10px] font-bold text-stone-400">
                      <span>Valor: <strong className="text-[#C08D7F] font-mono text-xs">R$ {svc.price.toFixed(2)}</strong></span>
                      <span>Duração: <strong className="text-stone-700">{svc.duration}</strong></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. DIGITAL COURSE CREATOR */}
      {activeTab === 'courses' && (
        <div className="grid md:grid-cols-12 gap-8 items-start animate-fade-in">
          {/* Creator Course panel form */}
          <div className="md:col-span-7 bg-white p-6 rounded-2xl border border-stone-150 space-y-6 shadow-3xs">
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-stone-900">
                {editingCourseId ? '✏️ Editar Curso Acadêmico' : '✨ Adicionar Curso Acadêmico'}
              </h3>
              <p className="text-xs text-stone-500 font-medium">Cadastre videoaulas teóricas e práticas para manicures iniciarem no e-learning.</p>
            </div>

            <form onSubmit={handleCreateCourseSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Título do Curso</label>
                <input
                  id="admin-course-title"
                  type="text"
                  required
                  value={courseTitle}
                  onChange={(e) => setCourseTitle(e.target.value)}
                  placeholder="Ex: Blindagem Perfeita e Unha em Gel"
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Breve Descrição Curricular</label>
                <textarea
                  id="admin-course-desc"
                  required
                  rows={3}
                  value={courseDesc}
                  onChange={(e) => setCourseDesc(e.target.value)}
                  placeholder="Escreva detalhes teóricos e práticos do que será ensinado nas videoaulas..."
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Preço de Venda (R$)</label>
                  <input
                    id="admin-course-price"
                    type="number"
                    required
                    value={coursePrice}
                    onChange={(e) => setCoursePrice(e.target.value)}
                    placeholder="197"
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Categoria do Ensino</label>
                  <select
                    id="admin-course-category"
                    value={courseCategory}
                    onChange={(e) => setCourseCategory(e.target.value)}
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden cursor-pointer"
                  >
                    <option value="Alongamentos">Alongamentos</option>
                    <option value="Nail Art">Nail Art</option>
                    <option value="Esmaltação">Esmaltação</option>
                    <option value="Biossegurança">Biossegurança</option>
                  </select>
                </div>
              </div>

              {/* Cover photo placeholder URL input */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Capa do Curso (URL da Imagem ou Arquivo da Galeria)</label>
                <div className="space-y-2">
                  <input
                    id="admin-course-image"
                    type="text"
                    required
                    value={courseImage}
                    onChange={(e) => setCourseImage(e.target.value)}
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-xs text-stone-600 focus:outline-hidden font-mono"
                    placeholder="Cole um link ou selecione um arquivo abaixo"
                  />
                  <div className="flex items-center gap-2">
                    <label className="px-3 py-1.5 bg-stone-105 hover:bg-stone-200 border border-stone-200 rounded-xl text-xs text-stone-700 font-bold cursor-pointer transition flex items-center justify-center gap-1.5 select-none text-[11px]">
                      <span>📁 Pegar da Galeria</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageFileChange(e, setCourseImage)}
                      />
                    </label>
                    {courseImage && courseImage.startsWith('data:image/') && (
                      <span className="text-[10px] text-emerald-600 font-bold">
                        ✓ Imagem carregada do dispositivo!
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Sub-form to add lessons */}
              <div className="border border-stone-150 rounded-xl p-4 space-y-4 bg-stone-50 border-dashed">
                <p className="text-[10px] font-extrabold text-stone-650 uppercase tracking-wider">Aulas / Módulos do Curso ({lessonsList.length})</p>
                
                <div className="grid grid-cols-3 gap-2">
                  <input
                    id="admin-lesson-title"
                    type="text"
                    value={lessonTitle}
                    onChange={(e) => setLessonTitle(e.target.value)}
                    placeholder="Título da Aula"
                    className="col-span-2 px-3 py-2 bg-white border border-stone-200 rounded-lg text-xs"
                  />
                  <input
                    id="admin-lesson-duration"
                    type="text"
                    value={lessonDuration}
                    onChange={(e) => setLessonDuration(e.target.value)}
                    placeholder="Ex: 22 min"
                    className="px-3 py-2 bg-white border border-stone-200 rounded-lg text-xs"
                  />
                </div>

                <div className="flex gap-2 items-center">
                  <button
                    type="button"
                    id="admin-add-lesson-helper-btn"
                    onClick={handleAddLessonHelper}
                    className="py-1 px-3 bg-stone-900 text-white rounded-lg text-[10.5px] uppercase font-bold flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Adicionar Módulo de Vídeo
                  </button>
                  {lessonsList.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setLessonsList([])}
                      className="py-1 px-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-lg text-[10.5px] uppercase font-bold"
                    >
                      Limpar Modulos
                    </button>
                  )}
                </div>

                {/* Micro lessons previews */}
                <div className="space-y-1 pt-1 opacity-85 divide-y divide-stone-100">
                  {lessonsList.map((le, sidx) => (
                    <div key={sidx} className="text-[11px] text-stone-600 flex justify-between py-1 first:pt-0">
                      <span>• {le.title}</span>
                      <span className="font-semibold text-stone-850 font-mono">({le.duration})</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  id="admin-course-submit"
                  type="submit"
                  className="flex-grow py-4 bg-[#C08D7F] hover:bg-[#b07d70] text-white rounded-xl text-xs font-bold transition duration-200 cursor-pointer shadow-xs uppercase tracking-wider"
                >
                  {editingCourseId ? 'Salvar Edição de Curso' : 'Publicar Curso Completo'}
                </button>
                {editingCourseId && (
                  <button
                    type="button"
                    onClick={handleCancelEditCourse}
                    className="py-4 px-6 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-black uppercase transition cursor-pointer"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Catalog monitoring */}
          <div className="md:col-span-5 bg-white p-6 rounded-2xl border border-stone-150 space-y-4 shadow-3xs">
            <h3 className="font-serif text-lg font-bold text-stone-800">Cursos Publicados ({courses.length})</h3>
            <div className="divide-y divide-stone-100 max-h-[480px] overflow-y-auto space-y-3.5 pr-1">
              {courses.map((c) => (
                <div key={c.id} className="pt-3.5 first:pt-0 flex items-start gap-3">
                  <img 
                    src={c.coverImage} 
                    alt={c.name} 
                    className="h-12 w-12 rounded-lg object-cover border border-stone-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-grow min-w-0 space-y-1">
                    <div className="flex justify-between items-start gap-1">
                      <p className="font-serif font-black text-xs text-stone-900 truncate leading-tight">{c.name}</p>
                      <div className="flex gap-1.5 shrink-0 items-center">
                        <button
                          onClick={() => handleEditCourseClick(c)}
                          className="p-1 px-1.5 bg-stone-50 border border-stone-250 rounded-md text-[9px] font-black text-stone-600 hover:text-stone-850 hover:bg-stone-100 transition"
                        >
                          EDITAR
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Excluir permanentemente o curso "${c.name}" do portal?`)) {
                              onDeleteCourse(c.id);
                            }
                          }}
                          className="text-stone-300 hover:text-rose-600 p-1"
                        >
                          <Trash className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="text-[10px] text-stone-400">Módulos: {c.lessons.length} • Categoria: {c.category}</p>
                    <p className="text-[11px] font-bold text-[#C08D7F] font-mono leading-none">R$ {c.price.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 6. COMMUNITY GIVEAWAY ACTIONS & LIVE DRAW WHEEL PANEL */}
      {activeTab === 'giveaways' && (
        <div className="grid md:grid-cols-12 gap-8 items-start animate-fade-in">
          {/* Creator form */}
          <div className="md:col-span-5 bg-white p-6 rounded-2xl border border-[#E4CBC3]/30 space-y-6 shadow-3xs">
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-stone-900">
                {editingGiveawayId ? '✏️ Editar Sorteio / Brinde' : '✨ Novo Sorteio / Giveaway'}
              </h3>
              <p className="text-xs text-stone-400 font-medium">Faça sorteios para engajar e obter novos contatos no WhatsApp.</p>
            </div>

            <form onSubmit={handleCreateGiveawaySubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Nome do Sorteio</label>
                <input
                  id="admin-giveaway-title"
                  type="text"
                  required
                  value={giveawayTitle}
                  onChange={(e) => setGiveawayTitle(e.target.value)}
                  placeholder="Ex: Sorteio Unhas de Fibra Maravilhosa"
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Prêmio Oferecido</label>
                <textarea
                  id="admin-giveaway-prize"
                  required
                  rows={2}
                  value={giveawayPrize}
                  onChange={(e) => setGiveawayPrize(e.target.value)}
                  placeholder="Ex: 1 Alongamento em Fibra de Vidro + Manicure de Luxo..."
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-xs text-stone-800 focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Regras / Descrições do Sorteio</label>
                <textarea
                  id="admin-giveaway-desc"
                  rows={2}
                  value={giveawayDesc}
                  onChange={(e) => setGiveawayDesc(e.target.value)}
                  placeholder="A participante deve informar instagram, nome e whatsapp..."
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-xs text-stone-800 focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Fim das Inscrições (Dia)</label>
                <input
                  id="admin-giveaway-date"
                  type="date"
                  required
                  value={giveawayDate}
                  onChange={(e) => setGiveawayDate(e.target.value)}
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-xs text-stone-600 focus:outline-hidden"
                />
              </div>

              <div className="flex gap-2">
                <button
                  id="admin-giveaway-submit"
                  type="submit"
                  className="flex-grow py-3 bg-[#C08D7F] hover:bg-[#b07d70] text-white rounded-xl text-xs font-bold transition duration-200 cursor-pointer shadow-xs uppercase tracking-wider"
                >
                  {editingGiveawayId ? 'Salvar Edição' : 'Lançar Sorteio'}
                </button>
                {editingGiveawayId && (
                  <button
                    type="button"
                    onClick={handleCancelEditGiveaway}
                    className="py-3 px-4 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-semibold uppercase transition"
                  >
                    Sair
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Active draws manager list with Live Drawing Visual Spinner wheel */}
          <div className="md:col-span-7 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-stone-150 space-y-6 shadow-3xs">
              <h3 className="font-serif text-lg font-bold text-stone-900 font-black">Mesa de Sorteio Ao Vivo</h3>
              
              <div className="space-y-4">
                {giveaways.length === 0 ? (
                  <p className="text-center italic text-stone-400 py-8 text-xs">Nenhum sorteio registrado.</p>
                ) : (
                  giveaways.map((giveaway) => {
                    const drawParticipants = participants.filter(p => p.giveawayId === giveaway.id);
                    const isDrawing = isDrawingForId === giveaway.id;
                    const hasWinner = giveaway.status === 'drawn';

                    return (
                      <div key={giveaway.id} className="border border-stone-100 rounded-xl p-5 bg-stone-50 space-y-4 shadow-2xs">
                        
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <div className="flex gap-2 items-center">
                              <h4 className="font-serif font-black text-sm text-stone-850 truncate max-w-[200px]">{giveaway.name}</h4>
                              <button
                                onClick={() => handleEditGiveawayClick(giveaway)}
                                className="p-0.5 px-1.5 bg-white border border-stone-200 rounded text-[9px] font-black text-stone-500 hover:text-stone-800 transition"
                              >
                                EDITAR
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Excluir permanentemente o sorteio "${giveaway.name}" do site?`)) {
                                    onDeleteGiveaway(giveaway.id);
                                  }
                                }}
                                className="text-stone-300 hover:text-rose-600 transition"
                              >
                                <Trash className="h-3 w-3" />
                              </button>
                            </div>
                            <p className="text-[10px] text-stone-400 font-medium">Total de {drawParticipants.length} cupons elegíveis no painel.</p>
                          </div>
                          <span className={`px-2 py-0.5 border rounded-full text-[9px] font-black uppercase ${
                            giveaway.status === 'active' ? 'bg-[#C08D7F]/15 text-[#C08D7F] border-[#E4CBC3]/30' : 'bg-emerald-50 text-emerald-800 border-emerald-100'
                          }`}>
                            {giveaway.status}
                          </span>
                        </div>

                        {/* Random mechanical spinning block simulator */}
                        {isDrawing && (
                          <div className="border border-stone-200 bg-stone-900 text-white rounded-xl p-6 text-center space-y-3 animate-pulse shadow-md">
                            <p className="text-[9px] uppercase tracking-widest text-[#ECD7D0] font-bold">GIRANDO TAMBOR DOS CUPONS...</p>
                            <div className="h-10 text-xl font-bold font-serif flex items-center justify-center text-rose-200 font-mono">
                              {spinnerName || 'AURA NAILS'}
                            </div>
                            <div className="h-1.5 w-full bg-stone-850 overflow-hidden rounded-full">
                              <div className="h-full bg-[#C08D7F] animate-pulse" style={{ width: '60%' }} />
                            </div>
                          </div>
                        )}

                        {/* Winner declared */}
                        {!isDrawing && hasWinner && (
                          <div className="border border-emerald-200 bg-emerald-50 rounded-xl p-4 text-center space-y-1">
                            <p className="text-[9px] uppercase tracking-wide text-emerald-800 font-black">VENCEDORA DO SORTEIO PREMIUM 👑</p>
                            <p className="font-serif text-base font-black text-stone-900">{giveaway.winnerName}</p>
                            <p className="text-[10px] text-[#C08D7F] font-semibold">Cupom premiado arquivado e validado no sistema.</p>
                          </div>
                        )}

                        {/* Launch drawing button if active */}
                        {!hasWinner && !isDrawing && (
                          <button
                            id={`start-drawing-btn-${giveaway.id}`}
                            onClick={() => handleSimulateDrawing(giveaway)}
                            className="w-full py-3 bg-stone-950 hover:bg-stone-850 text-white rounded-xl text-xs font-bold transition duration-200 cursor-pointer flex items-center justify-center gap-2 shadow-2xs"
                          >
                            <Play className="h-4 w-4 fill-white" /> Realizar Sorteio Aleatório Agora!
                          </button>
                        )}

                      </div>
                    );
                  }))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. AJUSTES PIX CONF */}
      {activeTab === 'settings' && (
        <div className="max-w-2xl mx-auto bg-white p-6 md:p-8 rounded-2xl border border-[#E4CBC3]/30 space-y-6 shadow-md animate-fade-in">
          <div className="space-y-2 border-b border-stone-100 pb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-[#FAF4F2] text-[#C08D7F] rounded-lg">
                <Settings className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">Configurações de Recebimento PIX</h3>
            </div>
            <p className="text-xs text-stone-500 leading-relaxed">
              Defina a chave Pix de recebimento dos cursos online e sinal do site Aura Nails. Clientes que adquirirem cursos ou reservarem procedimentos visualizarão dinamicamente o QR Code e os dados preenchidos aqui.
            </p>
          </div>

          <form onSubmit={handleSavePixConfigSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold text-stone-500 uppercase tracking-wider block">Tipo de Chave</label>
                <select
                  value={pixType}
                  onChange={(e) => setPixType(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#FAF6F4] border border-stone-200 rounded-xl text-stone-800 text-sm font-semibold focus:outline-hidden cursor-pointer"
                >
                  <option value="E-mail">E-mail</option>
                  <option value="Celular">Telefone/Celular</option>
                  <option value="CPF">CPF</option>
                  <option value="CNPJ">CNPJ</option>
                  <option value="Chave Aleatória">Chave Aleatória (EVP)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold text-stone-500 uppercase tracking-wider block">Sua Chave PIX</label>
                <input
                  type="text"
                  required
                  value={pixKey}
                  onChange={(e) => setPixKey(e.target.value)}
                  placeholder="Ex: auranails@contato.com"
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden font-mono"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold text-stone-500 uppercase tracking-wider block">Nome Completo do Beneficiário (Titular)</label>
              <input
                type="text"
                required
                value={pixName}
                onChange={(e) => setPixName(e.target.value)}
                placeholder="Ex: Brenda Cavalcante de Souza"
                className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold text-stone-500 uppercase tracking-wider block">Cidade de Transação</label>
              <input
                type="text"
                required
                value={pixCity}
                onChange={(e) => setPixCity(e.target.value)}
                placeholder="Ex: São Paulo"
                className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                id="admin-settings-submit-btn"
                className="w-full py-4 bg-[#C08D7F] hover:bg-[#b07d70] text-white rounded-xl text-xs uppercase font-extrabold tracking-wider shadow-xs transition duration-200 cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Check className="h-4 w-4" /> Salvar Configuração PIX
              </button>
            </div>
          </form>

          {/* Practical interactive simulator box of how PIX will render on the checkout */}
          <div className="rounded-xl border border-dashed border-stone-200 p-4 bg-stone-50 space-y-3.5">
            <h4 className="text-[10px] uppercase tracking-wider text-stone-400 font-extrabold">Prévia do QR Code na Boca do Caixa (Checkout)</h4>
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="h-28 w-28 bg-white border border-stone-150 p-1.5 rounded-lg flex items-center justify-center">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(pixKey || 'AuraNails')}`} 
                  alt="Previa QR" 
                  className="h-24 w-24 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-xs space-y-1 text-stone-605">
                <p>🔹 Recebedor: <strong className="text-stone-800">{pixName || 'Preencha acima'}</strong></p>
                <p>🔹 Chave PIX: <strong className="text-stone-800 font-mono select-all text-[11px]">{pixKey || 'Preencha acima'}</strong></p>
                <p>🔹 Praça de Depósito: <strong className="text-stone-800">{pixCity || 'São Paulo'}</strong></p>
                <p className="text-[10px] text-[#C08D7F] font-bold animate-pulse mt-1">✓ Integrado ao Pix Dinâmico via QR Server API!</p>
              </div>
            </div>
          </div>

          {/* Senha de Segurança Acesso Restrito Block */}
          <div className="border-t border-stone-100 pt-6 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-amber-50 text-amber-750 border border-amber-100 rounded-lg">
                <Shield className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-stone-900 text-sm">Credenciais de Segurança e Acesso</h4>
                <p className="text-[10px] text-stone-500">Altere aqui o e-mail de login, a senha de segurança (exatamente 6 dígitos) e o código de recuperação mestre.</p>
              </div>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              if (adminPin.length !== 6) {
                alert("A nova senha de segurança deve conter exatamente 6 caracteres (letras, números ou símbolos).");
                return;
              }
              if (!adminEmail.trim()) {
                alert("O e-mail administrativo é obrigatório.");
                return;
              }
              if (!recoveryCode.trim()) {
                alert("O código mestre de segurança de recuperação é obrigatório.");
                return;
              }
              onSaveBranding({
                studioName,
                studioSubtitle,
                designerName,
                whatsappNumber,
                instagramHandle,
                primaryColor,
                secondaryColor,
                darkBgColor,
                profilePhoto,
                heroImage,
                aboutImage,
                shortBioIntro,
                biography,
                adminPin,
                adminEmail,
                recoveryCode
              });
              alert("Credenciais de segurança salvas! Seus novos dados de login já estão ativos.");
            }} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-stone-500 uppercase tracking-wider block font-sans">E-mail Administrativo</label>
                  <input
                    type="email"
                    required
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="Ex: brenda@auranails.com"
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-stone-500 uppercase tracking-wider block font-sans">Nova Senha (6 Caracteres)</label>
                  <input
                    type="password"
                    maxLength={6}
                    required
                    value={adminPin}
                    onChange={(e) => setAdminPin(e.target.value)}
                    placeholder="Ex: ab@123"
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm font-mono tracking-widest text-center focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold text-stone-500 uppercase tracking-wider block font-sans">Código de Recuperação</label>
                  <input
                    type="text"
                    required
                    value={recoveryCode}
                    onChange={(e) => setRecoveryCode(e.target.value)}
                    placeholder="Ex: AURARECOVER99"
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm font-mono tracking-wide uppercase focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs uppercase font-extrabold tracking-wider shadow-xs transition duration-200 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Lock className="h-4 w-4" /> Atualizar Credenciais de Acesso
                </button>
              </div>
            </form>
          </div>

          {/* Zerar Dados / Começar Do Zero Block */}
          <div className="border-t border-rose-100 pt-6 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-rose-50 text-rose-700 border border-rose-100 rounded-lg">
                <Trash className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-stone-900 text-sm">Zerar Dados do Estúdio</h4>
                <p className="text-[10px] text-stone-500">Apague agendamentos antigos, participantes de sorteios e depoimentos de simulação</p>
              </div>
            </div>

            <div className="p-4 bg-stone-50 border border-stone-200 rounded-xl space-y-3">
              <p className="text-xs text-stone-605 leading-relaxed">
                Esta ação irá apagar <strong>todos os seus agendamentos</strong> cadastrados, os <strong>participantes cadastrados nos sorteios</strong> e as avaliações demonstrativas para o site ficar totalmente limpo para o seu uso oficial imediato.
              </p>
              <button
                type="button"
                onClick={() => {
                  if (confirm("Tem certeza absoluta de que deseja resetar todo o banco de agendamentos, avaliações e dados de sorteios para começar limpo?")) {
                    onClearAllData();
                    alert("Prontinho! Sistema zerado com sucesso! Agora você pode cadastrar seus próprios serviços, horários e unhas sem nenhum lixo.");
                  }
                }}
                className="py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-bold tracking-wider transition duration-200 cursor-pointer inline-flex items-center gap-1.5"
              >
                <Trash className="h-3.5 w-3.5" /> Zerar Tudo e Começar Limpo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 8. AJUSTES DE ESTILO & BRANDING */}
      {activeTab === 'branding' && (
        <div className="max-w-4xl mx-auto bg-white p-6 md:p-8 rounded-2xl border border-[#E4CBC3]/30 space-y-8 shadow-md animate-fade-in text-stone-800">
          <div className="space-y-2 border-b border-stone-100 pb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-[#FAF4F2] text-[#C08D7F] rounded-lg">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900 font-sans">Personalizar Design, Cores e Fotos</h3>
            </div>
            <p className="text-xs text-stone-500 leading-relaxed">
              Modifique a identidade visual inteira do seu site. Mude cores primárias (como botões e destaques), fotos de perfil, biografias, depoimentos e dados sociais.
            </p>
          </div>

          {brandingSuccess && (
            <div className="p-4 bg-emerald-55 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold animate-scale-up">
              {brandingSuccess}
            </div>
          )}

          <form onSubmit={handleUpdateBrandingSubmit} className="space-y-6">
            <div className="bg-[#FAF6F4] p-5 rounded-2xl border border-[#E4CBC3]/20 space-y-4">
              <h4 className="font-serif font-bold text-stone-850 text-sm font-sans">Cores do Tema</h4>
              
              {/* Preset luxury palettes */}
              <div className="bg-white p-4 rounded-xl border border-stone-200/60 space-y-3">
                <p className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                  ✨ Paletas Prontas de Luxo (Toque para aplicar imediatamente!)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {[
                    { name: 'Rose Gold & Nude', primary: '#C08D7F', secondary: '#E4CBC3', dark: '#1C1917' },
                    { name: 'Cereja Marsala', primary: '#9A2B43', secondary: '#F2EAE7', dark: '#251115' },
                    { name: 'Esmeralda & Sálvia', primary: '#5F7D70', secondary: '#E6ECE9', dark: '#1A2821' },
                    { name: 'Lavanda Imperial', primary: '#8A76A6', secondary: '#EBE8F0', dark: '#1E1624' },
                    { name: 'Classic Ouro & Preto', primary: '#D4AF37', secondary: '#F9F9F9', dark: '#0A0A0A' },
                    { name: 'Pêssego Terracota', primary: '#E08A70', secondary: '#F5E8E2', dark: '#2E1E1A' },
                  ].map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setPrimaryColor(p.primary);
                        setSecondaryColor(p.secondary);
                        setDarkBgColor(p.dark);
                      }}
                      className="p-2 rounded-lg border border-stone-200 hover:border-stone-400 bg-stone-50 text-left transition hover:bg-white cursor-pointer group space-y-1"
                    >
                      <span className="text-[10px] font-extrabold text-stone-500 block truncate group-hover:text-stone-800">{p.name}</span>
                      <div className="flex gap-1 items-center">
                        <span className="w-4 h-4 rounded-full border border-stone-200/50 block shadow-3xs" style={{ backgroundColor: p.primary }} />
                        <span className="w-4 h-4 rounded-full border border-stone-200/50 block shadow-3xs" style={{ backgroundColor: p.secondary }} />
                        <span className="w-4 h-4 rounded-full border border-stone-200/50 block shadow-3xs" style={{ backgroundColor: p.dark }} />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold text-stone-550 uppercase tracking-wider block">Cor de Destaque / Primária</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="h-10 w-12 rounded-lg border border-stone-200 cursor-pointer p-0.5"
                    />
                    <input
                      type="text"
                      maxLength={7}
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-full px-3 py-1 text-sm border border-stone-200 rounded-lg font-mono focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold text-stone-550 uppercase tracking-wider block">Cor Secundária (Fundo Claro)</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="h-10 w-12 rounded-lg border border-stone-200 cursor-pointer p-0.5"
                    />
                    <input
                      type="text"
                      maxLength={7}
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="w-full px-3 py-1 text-sm border border-stone-200 rounded-lg font-mono focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold text-stone-555 uppercase tracking-wider block">Fundo de Seções Escuras</label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={darkBgColor}
                      onChange={(e) => setDarkBgColor(e.target.value)}
                      className="h-10 w-12 rounded-lg border border-stone-200 cursor-pointer p-0.5"
                    />
                    <input
                      type="text"
                      maxLength={7}
                      value={darkBgColor}
                      onChange={(e) => setDarkBgColor(e.target.value)}
                      className="w-full px-3 py-1 text-sm border border-stone-200 rounded-lg font-mono focus:outline-hidden"
                    />
                  </div>
                </div>

              </div>
              <p className="text-[10px] text-stone-400">
                *Cores são injetadas dinamicamente usando variáveis CSS globais em todas as páginas e links.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold text-stone-550 uppercase tracking-wider block">Nome do Studio / Estúdio</label>
                <input
                  type="text"
                  required
                  value={studioName}
                  onChange={(e) => setStudioName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm font-bold focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold text-stone-550 uppercase tracking-wider block">Slogan / Subtítulo Principal</label>
                <input
                  type="text"
                  required
                  value={studioSubtitle}
                  onChange={(e) => setStudioSubtitle(e.target.value)}
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold text-stone-550 uppercase tracking-wider block">Nome da Proprietária (Nail Designer)</label>
                <input
                  type="text"
                  required
                  value={designerName}
                  onChange={(e) => setDesignerName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold text-stone-550 uppercase tracking-wider block">WhatsApp (Formatado c/ Código ex: 5543999013541)</label>
                <input
                  type="text"
                  required
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value.replace(/\D/g, ''))}
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold text-stone-550 uppercase tracking-wider block">Instagram Handle (sem o @)</label>
                <input
                  type="text"
                  required
                  value={instagramHandle}
                  onChange={(e) => setInstagramHandle(e.target.value.replace('@', ''))}
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold text-stone-550 uppercase tracking-wider block">Foto de Perfil Proprietária (URL ou Galeria)</label>
                <div className="space-y-2">
                  <input
                    type="text"
                    required
                    value={profilePhoto}
                    onChange={(e) => setProfilePhoto(e.target.value)}
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-xs focus:outline-hidden font-mono"
                    placeholder="Cole um link ou escolha um arquivo"
                  />
                  <div className="flex items-center gap-2">
                    <label className="px-3 py-1.5 bg-stone-105 hover:bg-stone-200 border border-stone-200 rounded-xl text-xs text-stone-700 font-bold cursor-pointer transition flex items-center justify-center gap-1.5 select-none text-[11px]">
                      <span>📁 Pegar da Galeria</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageFileChange(e, setProfilePhoto)}
                      />
                    </label>
                    {profilePhoto && profilePhoto.startsWith('data:image/') && (
                      <span className="text-[10px] text-emerald-600 font-bold">
                        ✓ Pronto!
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-extrabold text-stone-550 uppercase tracking-wider block">Banner Principal da Home - Hero (URL ou Galeria)</label>
                <div className="space-y-2">
                  <input
                    type="text"
                    required
                    value={heroImage}
                    onChange={(e) => setHeroImage(e.target.value)}
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-xs focus:outline-hidden font-mono"
                    placeholder="Cole um link ou escolha um arquivo"
                  />
                  <div className="flex items-center gap-2">
                    <label className="px-3 py-1.5 bg-stone-105 hover:bg-stone-200 border border-stone-200 rounded-xl text-xs text-stone-700 font-bold cursor-pointer transition flex items-center justify-center gap-1.5 select-none text-[11px]">
                      <span>📁 Pegar da Galeria</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageFileChange(e, setHeroImage)}
                      />
                    </label>
                    {heroImage && heroImage.startsWith('data:image/') && (
                      <span className="text-[10px] text-emerald-600 font-bold">
                        ✓ Pronto!
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="col-span-1 md:col-span-2 space-y-1.5">
                <label className="text-[10px] font-extrabold text-stone-550 uppercase tracking-wider block">Foto Ilustrativa Seção "Sobre Mim" (URL ou Galeria)</label>
                <div className="space-y-2">
                  <input
                    type="text"
                    required
                    value={aboutImage}
                    onChange={(e) => setAboutImage(e.target.value)}
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-xs focus:outline-hidden font-mono"
                    placeholder="Cole um link ou escolha um arquivo"
                  />
                  <div className="flex items-center gap-2">
                    <label className="px-3 py-1.5 bg-stone-105 hover:bg-stone-200 border border-stone-200 rounded-xl text-xs text-stone-700 font-bold cursor-pointer transition flex items-center justify-center gap-1.5 select-none text-[11px]">
                      <span>📁 Pegar da Galeria</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageFileChange(e, setAboutImage)}
                      />
                    </label>
                    {aboutImage && aboutImage.startsWith('data:image/') && (
                      <span className="text-[10px] text-emerald-600 font-bold">
                        ✓ Pronto!
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="col-span-1 md:col-span-2 space-y-1.5">
                <label className="text-[10px] font-extrabold text-stone-550 uppercase tracking-wider block">Frase Introdutória da Biografia</label>
                <input
                  type="text"
                  required
                  value={shortBioIntro}
                  onChange={(e) => setShortBioIntro(e.target.value)}
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden italic"
                />
              </div>

              <div className="col-span-1 md:col-span-2 space-y-1.5">
                <label className="text-[10px] font-extrabold text-stone-550 uppercase tracking-wider block">Biografia Completa (História / Carreira)</label>
                <textarea
                  required
                  rows={4}
                  value={biography}
                  onChange={(e) => setBiography(e.target.value)}
                  className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden leading-relaxed"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-stone-100 flex justify-end">
              <button
                type="submit"
                id="admin-branding-save-btn"
                className="px-6 py-3.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs uppercase font-extrabold tracking-wider shadow-sm cursor-pointer flex items-center gap-1.5"
              >
                <Check className="h-4 w-4 text-[#C08D7F]" /> Gravar Identidade do Site
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 9. MODERAR FEEDBACKS / DEPOIMENTOS */}
      {activeTab === 'reviews' && (
        <div className="max-w-4xl mx-auto bg-white p-6 md:p-8 rounded-2xl border border-[#E4CBC3]/30 space-y-6 shadow-md animate-fade-in text-stone-800">
          <div className="space-y-2 border-b border-stone-100 pb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-yellow-50 text-yellow-600 rounded-lg">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900 font-sans">Moderar Avaliações de Clientes</h3>
            </div>
            <p className="text-xs text-stone-500 leading-relaxed text-stone-500">
              Exclua depoimentos falsos ou spam que clientes publicam na página inicial. Avaliações aprovadas aparecem instantaneamente no carrossel de depoimentos do seu público na Home.
            </p>
          </div>

          <div className="space-y-4">
            {reviews.length === 0 ? (
              <p className="text-xs text-stone-400 italic text-center py-6">Nenhum depoimento de cliente cadastrado no momento.</p>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {reviews.map((rev) => (
                  <div key={rev.id} className="p-5 rounded-2xl border border-stone-150 bg-stone-50 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <p className="font-bold text-stone-800 text-sm">{rev.name}</p>
                          <p className="text-[10px] text-stone-400 font-semibold">{rev.role}</p>
                        </div>
                        <div className="flex gap-0.5 text-xs text-amber-500">
                          {'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}
                        </div>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed italic">
                        "{rev.comment}"
                      </p>
                    </div>

                    <div className="pt-3 border-t border-stone-200/50 flex justify-between items-center bg-stone-100/10 -mx-5 -mb-5 p-5 rounded-b-2xl">
                      <span className="text-[9px] font-mono font-bold text-stone-400">DATA: {new Date(rev.createdAt).toLocaleDateString('pt-BR')}</span>
                      <button
                        id={`delete-review-btn-${rev.id}`}
                        onClick={() => {
                          if (window.confirm(`Deseja mesmo remover permanentemente a avaliação de "${rev.name}"?`)) {
                            onRemoveReview(rev.id);
                          }
                        }}
                        className="py-1 px-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-[10px] font-bold rounded-lg border border-rose-200 transition duration-150 cursor-pointer flex items-center gap-1"
                      >
                        <Trash className="h-3 w-3" /> Remover Fake/Spam
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
