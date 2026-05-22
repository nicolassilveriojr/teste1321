/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BookOpen, Play, CheckCircle, Award, CreditCard, Shield, Sparkles, Copy, Check, ChevronRight, ArrowLeft } from 'lucide-react';
import { Course, Lesson, SiteBranding } from '../types';
import { INITIAL_COURSES } from '../data';

interface CourseCatalogProps {
  courses: Course[];
  purchasedCourseIds: string[];
  onPurchaseCourse: (courseId: string) => void;
  pixConfig: { key: string; name: string; type: string; city: string };
  branding: SiteBranding;
}

export default function CourseCatalog({ courses, purchasedCourseIds, onPurchaseCourse, pixConfig, branding }: CourseCatalogProps) {
  // Navigation states
  const [activeView, setActiveView] = useState<'catalog' | 'checkout' | 'classroom' | 'success'>('catalog');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  
  // Checkout states
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [isCopiedPix, setIsCopiedPix] = useState(false);
  
  // Credit card form states
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Classroom states
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [showCertificate, setShowCertificate] = useState(false);

  // Student name for Certificate
  const [studentName, setStudentName] = useState('Nail Designer de Sucesso');

  const startCheckout = (course: Course) => {
    // If already purchased, go straight to classroom
    if (purchasedCourseIds.includes(course.id)) {
      enterClassroom(course);
      return;
    }
    setSelectedCourse(course);
    setActiveView('checkout');
  };

  const enterClassroom = (course: Course) => {
    setSelectedCourse(course);
    setActiveLesson(course.lessons[0] || null);
    setActiveView('classroom');
  };

  const handleCopyPix = () => {
    const pixKey = pixConfig.key;
    navigator.clipboard.writeText(pixKey);
    setIsCopiedPix(true);
    setTimeout(() => setIsCopiedPix(false), 2000);
  };

  const handleSimulatePayment = () => {
    if (paymentMethod === 'card') {
      if (!cardNumber || !cardName || !cardExpiry || !cardCvv) {
        alert('Por favor, preencha todos os campos do cartão de crédito para simular.');
        return;
      }
    }

    setIsProcessingPayment(true);
    
    // Simulate payment authorization
    setTimeout(() => {
      setIsProcessingPayment(false);
      if (selectedCourse) {
        onPurchaseCourse(selectedCourse.id);
        setActiveView('success');
      }
    }, 2500); // 2.5 seconds loading
  };

  const toggleLessonCompleted = (lessonId: string) => {
    if (completedLessons.includes(lessonId)) {
      setCompletedLessons(prev => prev.filter(id => id !== lessonId));
    } else {
      setCompletedLessons(prev => [...prev, lessonId]);
    }
  };

  // Certificate check
  const isCourseFullyCompleted = selectedCourse 
    ? selectedCourse.lessons.every(l => completedLessons.includes(l.id))
    : false;

  return (
    <div className="space-y-12 pb-12">
      {/* 1. CATALOG VIEW */}
      {activeView === 'catalog' && (
        <>
          <div className="text-center max-w-lg mx-auto space-y-3">
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900 font-bold tracking-tight">Cursos & Formações Aura</h2>
            <div className="h-0.5 w-16 bg-[#C08D7F] mx-auto rounded-full" />
            <p className="text-stone-500 text-sm">
              Transforme sua paixão por unhas em um negócio de alto faturamento. Cursos com videoaulas práticas passo-a-passo e certificados de conclusão oficiais.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
            {courses.map((course) => {
              const isPurchased = purchasedCourseIds.includes(course.id);
              return (
                <div 
                  key={course.id} 
                  className="bg-white rounded-2xl border border-stone-150 hover:border-[#E4CBC3] flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-md transition duration-300"
                >
                  <div>
                    <div className="h-56 relative overflow-hidden">
                      <img 
                        src={course.coverImage} 
                        alt={course.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 bg-[#C08D7F] text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-full tracking-wider shadow-xs">
                        {course.category}
                      </div>
                      {isPurchased && (
                        <div className="absolute top-4 right-4 bg-emerald-500 text-white text-[10px] font-extrabold uppercase px-3 py-1 rounded-full tracking-wider shadow-xs flex items-center gap-1">
                          <Check className="h-3 w-3" /> Já Adquirido
                        </div>
                      )}
                    </div>

                    <div className="p-8 space-y-4">
                      <h3 className="font-serif text-xl font-bold text-stone-800 leading-tight">
                        {course.name}
                      </h3>
                      <p className="text-stone-500 text-xs leading-relaxed">
                        {course.description}
                      </p>

                      <div className="space-y-2 pt-2">
                        <p className="text-xs font-bold text-stone-400 uppercase tracking-wider block">Conteúdo Programático:</p>
                        <ul className="space-y-1.5">
                          {course.lessons.map((lesson, idx) => (
                            <li key={lesson.id} className="text-xs text-stone-600 flex items-center gap-2">
                              <Play className="h-3 w-3 text-[#C08D7F] shrink-0 fill-[#C08D7F]/20" />
                              <span className="truncate">Célula {idx+1}: {lesson.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 pt-0 border-t border-stone-50 mt-6 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-stone-400 uppercase tracking-widest font-semibold">Valor com desconto</p>
                      <p className="font-mono text-xl font-black text-stone-900">
                        R$ {course.price.toFixed(2)}
                      </p>
                    </div>

                    {isPurchased ? (
                      <button
                        id={`enter-classroom-${course.id}`}
                        onClick={() => enterClassroom(course)}
                        className="px-5 py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition duration-200 cursor-pointer flex items-center gap-1.5"
                      >
                        <BookOpen className="h-4 w-4" />
                        Estudar Agora
                      </button>
                    ) : (
                      <button
                        id={`buy-course-${course.id}`}
                        onClick={() => startCheckout(course)}
                        className="px-5 py-3 bg-[#C08D7F] hover:bg-[#b07d70] text-white rounded-xl text-xs font-bold transition duration-200 cursor-pointer flex items-center gap-1.5 shadow-xs"
                      >
                        Matricular-se
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* 2. PAYMENT CHECKOUT GATEWAY */}
      {activeView === 'checkout' && selectedCourse && (
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setActiveView('catalog')}
            className="inline-flex items-center gap-1.5 text-stone-500 hover:text-stone-800 text-xs font-semibold mb-6 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para os Cursos
          </button>

          <div className="grid md:grid-cols-12 gap-8 items-start">
            {/* Left Box: Checkout details */}
            <div className="md:col-span-7 space-y-6 bg-white p-6 md:p-8 rounded-2xl border border-stone-150">
              <h2 className="font-serif text-2xl font-bold text-stone-800">Finalizar sua Matrícula</h2>
              
              <div className="flex gap-4 p-4 border border-stone-100 rounded-xl bg-stone-50">
                <img 
                  src={selectedCourse.coverImage} 
                  alt={selectedCourse.name} 
                  className="w-16 h-16 rounded-lg object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-1">
                  <h4 className="font-semibold text-stone-800 text-sm leading-tight">{selectedCourse.name}</h4>
                  <p className="text-xs text-stone-400">Total de {selectedCourse.lessons.length} videoaulas práticos</p>
                  <p className="text-sm font-extrabold text-[#C08D7F] font-mono">R$ {selectedCourse.price.toFixed(2)}</p>
                </div>
              </div>

              {/* Payment selector tabs */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setPaymentMethod('pix')}
                  className={`py-3 px-4 rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 transition duration-200 cursor-pointer ${
                    paymentMethod === 'pix' 
                      ? 'bg-stone-900 border-stone-900 text-white shadow-xs' 
                      : 'bg-white hover:bg-[#FAF4F2] border-stone-200 text-stone-700'
                  }`}
                >
                  <Sparkles className="h-4 w-4" />
                  Pagar via PIX
                </button>
                <button
                  id="checkout-card-tab"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-3 px-4 rounded-xl border text-sm font-semibold flex items-center justify-center gap-2 transition duration-200 cursor-pointer ${
                    paymentMethod === 'card' 
                      ? 'bg-stone-900 border-stone-900 text-white shadow-xs' 
                      : 'bg-white hover:bg-[#FAF4F2] border-stone-200 text-stone-700'
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  Cartão de Crédito
                </button>
              </div>

              {/* Dynamic Payment Method Body */}
              {paymentMethod === 'pix' ? (
                <div className="space-y-6 border border-dashed border-[#E4CBC3] rounded-xl p-6 text-center bg-amber-50/5">
                  <div className="space-y-2">
                    <span className="bg-[#C08D7F]/10 text-[#C08D7F] px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase">Aprovado Instantaneamente</span>
                    <h4 className="font-serif text-lg font-bold text-stone-800">Pague com PIX</h4>
                    <p className="text-xs text-stone-500 max-w-md mx-auto">
                      Escaneie o QR Code abaixo com o aplicativo de pagamentos do seu banco ou copie a chave PIX.
                    </p>
                  </div>

                  {/* QR Code Dynamic Real-time Visualizer */}
                  <div className="h-48 w-48 bg-white rounded-xl border border-stone-200 p-2 mx-auto shadow-2xs flex items-center justify-center relative overflow-hidden">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(pixConfig.key)}`} 
                      alt="QR Code de Pagamento PIX" 
                      className="h-40 w-40 object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* PIX Recipient Specifications */}
                  <div className="bg-[#FAF6F4] border border-[#E4CBC3]/20 rounded-xl p-4 text-left max-w-sm mx-auto space-y-1.5 text-xs">
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-stone-500 font-medium whitespace-nowrap">Chave PIX ({pixConfig.type}):</span>
                      <span className="font-bold text-stone-800 font-mono select-all truncate">{pixConfig.key}</span>
                    </div>
                    <div className="flex justify-between border-t border-stone-100/50 pt-1.5">
                      <span className="text-stone-500 font-medium">Beneficiário:</span>
                      <span className="font-semibold text-stone-850 text-right">{pixConfig.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-500 font-medium">Cidade:</span>
                      <span className="font-semibold text-stone-850">{pixConfig.city}</span>
                    </div>
                  </div>

                  <div className="space-y-2 max-w-sm mx-auto">
                    <button
                      id="checkout-copy-pix-btn"
                      onClick={handleCopyPix}
                      className="w-full py-2.5 px-4 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition duration-200 cursor-pointer"
                    >
                      {isCopiedPix ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-400" />
                          Chave Copiada com Sucesso!
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-stone-300" />
                          Copiar Chave PIX ({pixConfig.type})
                        </>
                      )}
                    </button>
                    <p className="text-[10px] text-stone-400">Copie a chave, realize o pagamento no banco e clique em "Confirmar Matrícula" abaixo.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Dynamic interactive credit card mockup drawing */}
                  <div className="w-full max-w-[340px] mx-auto aspect-[1.58/1] rounded-2xl bg-linear-to-tr from-stone-900 via-stone-800 to-[#C08D7F] text-white p-6 shadow-md flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 -mr-16 -mt-16 w-36 h-36 bg-white/5 rounded-full blur-2xl" />
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold tracking-widest text-[#ECD7D0] uppercase">Aura Academy Premium</p>
                        <div className="h-7 w-10 bg-amber-400/80 rounded-sm border border-stone-500/20" /> {/* Chip */}
                      </div>
                      <span className="font-serif font-bold text-lg text-[#FAF4F2]">AURA</span>
                    </div>

                    <div className="space-y-4">
                      {/* Card number display */}
                      <p className="font-mono text-base md:text-lg tracking-widest text-center">
                        {cardNumber ? cardNumber.replace(/(\d{4})/g, '$1 ').trim() : '•••• •••• •••• ••••'}
                      </p>

                      <div className="flex justify-between items-end">
                        <div className="space-y-0.5">
                          <p className="text-[8px] text-stone-400 font-bold uppercase">TITULAR DO CARTÃO</p>
                          <p className="font-mono text-xs uppercase truncate max-w-[150px]">
                            {cardName || 'NOME COMPLETO'}
                          </p>
                        </div>
                        <div className="flex gap-4">
                          <div className="space-y-0.5 text-right">
                            <p className="text-[8px] text-stone-400 font-bold uppercase">VALIDADE</p>
                            <p className="font-mono text-xs italic">{cardExpiry || 'MM/AA'}</p>
                          </div>
                          <div className="space-y-0.5 text-right">
                            <p className="text-[8px] text-stone-400 font-bold uppercase">CVC</p>
                            <p className="font-mono text-xs">{cardCvv ? '*'.repeat(cardCvv.length) : '•••'}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Input details form */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 space-y-1.5">
                      <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Número do Cartão de Crédito</label>
                      <input
                        id="checkout-card-number"
                        type="text"
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ''))}
                        placeholder="4556 9081 2110 3004"
                        className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden focus:border-[#C08D7F]"
                      />
                    </div>

                    <div className="col-span-2 space-y-1.5">
                      <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Nome Escrito no Cartão</label>
                      <input
                        id="checkout-card-name"
                        type="text"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        placeholder="BRENDA C NAIL COSTE"
                        className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden focus:border-[#C08D7F] uppercase"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Validade</label>
                      <input
                        id="checkout-card-expiry"
                        type="text"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/AA"
                        className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden focus:border-[#C08D7F]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Código CVV / CVC</label>
                      <input
                        id="checkout-card-cvv"
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        placeholder="123"
                        className="w-full px-4 py-2.5 border border-stone-200 rounded-xl text-stone-800 text-sm focus:outline-hidden focus:border-[#C08D7F]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Terms and Submission button */}
              <div className="space-y-4 pt-4 border-t border-stone-100">
                <div className="flex gap-2 items-start text-xs text-stone-500">
                  <Shield className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Seus dados de pagamento estão em ambiente criptografado e seguro. Liberação vitalícia da plataforma de estudos Aura Academy após aprovação.</span>
                </div>

                <button
                  id="checkout-simulate-pay-btn"
                  onClick={handleSimulatePayment}
                  disabled={isProcessingPayment}
                  className="w-full py-4 bg-stone-900 hover:bg-stone-800 disabled:bg-stone-400 text-white rounded-xl text-sm font-bold transition duration-200 shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  {isProcessingPayment ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processando Cobrança...
                    </>
                  ) : (
                    <>
                      Confirmar Matrícula (Pagar R$ {selectedCourse.price.toFixed(2)})
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Box: Info block */}
            <div className="md:col-span-5 space-y-6">
              <div className="bg-[#FAF6F4] border border-[#E4CBC3]/30 rounded-2xl p-6 space-y-4 text-stone-700 text-xs">
                <h4 className="font-serif text-stone-800 text-base font-bold flex items-center gap-1.5">
                  <Award className="h-5 w-5 text-[#C08D7F]" />
                  Garantia & O que está Incluso
                </h4>

                <div className="space-y-3">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Acesso Vitalício:</strong> assista às aulas quando quiser, sem limite de visualizações.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Certificado de Conclusão:</strong> certificado digital oficial emitido ao zerar os módulos.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Lista de Fornecedores:</strong> arquivo PDF disponível para download sob a aula de materiais.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Suporte com {branding.designerName}:</strong> tire dúvidas técnicas no campo de comentários das lições.</span>
                  </div>
                </div>

                <div className="h-px bg-[#E4CBC3]/30 my-4" />
                <p className="text-stone-500 italic block">
                  *Esta tela simula um gateway real de checkout do estúdio. Use dados fictícios e aperte em confirmar para ter acesso imediato à sala de aula simulada do curso.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. CLASSROOM PORTAL (STUDENT LEARNING INTERFACE) */}
      {activeView === 'classroom' && selectedCourse && (
        <div className="max-w-6xl mx-auto">
          {/* Top Panel Banner */}
          <div className="bg-stone-900 text-white p-6 rounded-2xl border border-stone-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="space-y-1">
              <button
                onClick={() => setActiveView('catalog')}
                className="inline-flex items-center gap-1.5 text-stone-400 hover:text-white text-xs font-semibold mb-2 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Voltar ao Catálogo
              </button>
              <h2 className="font-serif text-xl font-bold tracking-tight">{selectedCourse.name}</h2>
              <p className="text-[11px] text-stone-400">
                Progresso: {completedLessons.filter(l => selectedCourse.lessons.map(le => le.id).includes(l)).length} de {selectedCourse.lessons.length} aulas finalizadas
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Show Certificate Trigger Button ONLY if fully completed */}
              {isCourseFullyCompleted ? (
                <button
                  id="classroom-view-cert-btn"
                  onClick={() => setShowCertificate(true)}
                  className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition duration-200 cursor-pointer flex items-center gap-1.5 shadow-sm animate-bounce"
                >
                  <Award className="h-4 w-4" /> Emissão de Certificado
                </button>
              ) : (
                <div className="px-4 py-2.5 bg-stone-800 text-stone-400 rounded-lg text-xs font-medium border border-stone-700 flex items-center gap-1.5">
                  <Award className="h-4 w-4 opacity-50" /> Complete as aulas p/ liberação do Certificado
                </div>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-8">
            {/* CENTRAL INTERACTIVE VIDEO PLATFORM */}
            <div className="md:col-span-8 space-y-6">
              {activeLesson ? (
                <div className="space-y-6">
                  {/* Aspect video block player */}
                  <div className="aspect-video w-full rounded-2xl bg-stone-950 flex items-center justify-center p-1 relative overflow-hidden shadow-lg border border-stone-800">
                    <iframe
                      id="classroom-video-iframe"
                      className="w-full h-full rounded-xl"
                      src={activeLesson.videoUrl}
                      title={activeLesson.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="no-referrer"
                    ></iframe>
                  </div>

                  {/* Lesson Meta controls */}
                  <div className="flex justify-between items-start gap-4 p-6 bg-white border border-stone-100 rounded-2xl">
                    <div className="space-y-1.5 max-w-lg">
                      <h3 className="font-serif text-lg font-bold text-stone-800">{activeLesson.title}</h3>
                      <p className="text-xs text-stone-500 font-mono">Duração: {activeLesson.duration} • Suporte Ativo</p>
                      <p className="text-xs text-stone-600 leading-relaxed pt-2">{activeLesson.description}</p>
                    </div>

                    <button
                      id={`classroom-complete-lesson-${activeLesson.id}`}
                      onClick={() => toggleLessonCompleted(activeLesson.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition duration-200 cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                        completedLessons.includes(activeLesson.id)
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : 'bg-stone-900 border border-stone-900 text-white hover:bg-stone-800'
                      }`}
                    >
                      <CheckCircle className={`h-4 w-4 ${completedLessons.includes(activeLesson.id) ? 'fill-emerald-600 text-white' : ''}`} />
                      {completedLessons.includes(activeLesson.id) ? 'Concluída!' : 'Concluir Aula'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-12 text-center text-stone-400 bg-white border rounded-2xl border-stone-100">
                  <Play className="h-10 w-10 mx-auto" />
                  <p className="mt-2 text-sm">Selecione uma lição à direita para assistir.</p>
                </div>
              )}
            </div>

            {/* LESSONS NAV INDEX LIST & MATERIALS DOWNLOAD */}
            <div className="md:col-span-4 space-y-6">
              <div className="bg-white border border-stone-100 rounded-2xl shadow-3xs overflow-hidden">
                <div className="bg-stone-50 border-b border-stone-100 p-4">
                  <h4 className="font-serif text-sm font-extrabold text-stone-800 uppercase tracking-wider">Conteúdo Programático</h4>
                </div>

                <div className="divide-y divide-stone-100">
                  {selectedCourse.lessons.map((lesson, index) => {
                    const isActive = activeLesson?.id === lesson.id;
                    const isCompleted = completedLessons.includes(lesson.id);
                    return (
                      <button
                        id={`classroom-select-lesson-${lesson.id}`}
                        key={lesson.id}
                        onClick={() => setActiveLesson(lesson)}
                        className={`w-full text-left p-4 hover:bg-[#FAF6F4] text-xs flex items-start gap-3 transition duration-150 cursor-pointer ${
                          isActive ? 'bg-[#FAF4F2]/80 border-l-4 border-l-[#C08D7F]' : ''
                        }`}
                      >
                        <span className="h-5 w-5 bg-stone-100 text-stone-500 rounded-full flex items-center justify-center font-bold font-mono text-[10px] shrink-0">
                          {isCompleted ? (
                            <CheckCircle className="h-4 w-4 text-emerald-600 fill-emerald-100" />
                          ) : (
                            index + 1
                          )}
                        </span>
                        <div className="space-y-0.5 truncate flex-1">
                          <p className={`font-semibold text-stone-800 leading-tight truncate ${isActive ? 'text-[#C08D7F]' : ''}`}>
                            {lesson.title}
                          </p>
                          <p className="text-[10px] text-stone-400">{lesson.duration}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-stone-300 self-center shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Course supportive downloads panel */}
              <div className="bg-[#FAF6F4] border border-[#E4CBC3]/20 rounded-2xl p-6 space-y-3">
                <h5 className="font-serif font-bold text-stone-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-[#C08D7F]" />
                  Arquivos do Professor
                </h5>
                <p className="text-stone-500 text-[11px] leading-relaxed">
                  Baixe apostilas didáticas de apoio, listas de fornecedores validados e materiais complementares recomendados pela Brenda.
                </p>
                <div className="pt-2">
                  <a 
                    href="#download" 
                    onClick={(e) => { e.preventDefault(); alert("Apostila do Curso de Nails compactada em formato PDF baixada com sucesso!"); }}
                    className="w-full text-center block py-2 px-3 bg-white hover:bg-stone-50 text-stone-700 border border-[#E4CBC3] rounded-lg text-xs font-semibold shadow-3xs"
                  >
                    Apostila_Fibra_Luxo.pdf (18.4 MB)
                  </a>
                </div>
              </div>

              {/* Course supportive WhatsApp box */}
              <div className="bg-[#EBF7EE] border border-emerald-100 rounded-2xl p-6 space-y-3 shadow-3xs animate-fade-in">
                <h5 className="font-serif font-bold text-emerald-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <svg className="w-4 h-4 fill-emerald-600 shrink-0" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.411.0 11.991.0c3.193.02 6.195 1.25 8.454 3.473 2.259 2.224 3.513 5.185 3.514 8.384-.005 6.65-5.356 12.0-11.936 12.0-.02 0-.041.0-.061.0-2.023-.002-4.015-.534-5.759-1.543L0 24zm6.059-4.38a9.882 9.882 0 0 0 5.867 1.865c5.385.0 9.771-4.34 9.775-9.673a9.564 9.564 0 0 0-2.886-6.732c-1.849-1.82-4.306-2.823-6.918-2.824-5.382.0-9.768 4.34-9.771 9.673a9.697 9.697 0 0 0 1.517 5.109l-.993 3.626 3.73-.969zM18.01 15.35c-.328-.162-1.932-.937-2.231-1.045-.298-.108-.517-.162-.733.162-.218.324-.842 1.045-1.033 1.261-.19.215-.382.243-.71.081-.328-.162-1.386-.502-2.64-1.602-1.01-.887-1.691-1.983-1.888-2.311-.197-.328-.02-.505.143-.666.146-.145.328-.382.492-.572.164-.19.218-.324.328-.54.11-.217.054-.405-.027-.568-.082-.162-.733-1.728-.1.03-1.397-.291-.517-.54-.783-.1-.266-.1-.517-.054-.733.027-.217.218-.842 1.045-1.123 1.261-.282.215-.505.517-.505.783v-.001zm0 0"/>
                  </svg>
                  Suporte no WhatsApp
                </h5>
                <p className="text-emerald-700 text-[11px] leading-relaxed">
                  Tem alguma dúvida técnica ou quer falar direto com {branding.designerName}? Chame-nos no WhatsApp de Atendimento.
                </p>
                <div className="pt-2">
                  <a 
                    id="classroom-whatsapp-btn"
                    href={`https://api.whatsapp.com/send?phone=${branding.whatsappNumber}&text=${encodeURIComponent(`Olá ${branding.designerName}! Estou na sala de aula do curso "${selectedCourse.name}" e gostaria de tirar uma dúvida.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center block py-2.5 px-3 bg-emerald-650 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold shadow-xs transition duration-150 uppercase tracking-wider"
                  >
                    Suporte WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2.5 COURSE PURCHASE SUCCESS SCREEN */}
      {activeView === 'success' && selectedCourse && (
        <div className="max-w-xl mx-auto bg-white rounded-2xl border border-[#E4CBC3]/50 shadow-lg overflow-hidden animate-fade-in space-y-6">
          <div className="bg-stone-900 text-white p-8 text-center space-y-4 relative">
            <div className="absolute top-0 right-0 p-3 -mr-10 -mt-10 w-24 h-24 bg-white/5 rounded-full blur-xl" />
            <div className="h-14 w-14 bg-[#C08D7F] rounded-full flex items-center justify-center mx-auto shadow-md">
              <Check className="h-8 w-8 text-white" />
            </div>
            <div className="space-y-1">
              <h2 className="font-serif text-2xl font-bold">Matrícula Efetuada!</h2>
              <p className="text-stone-300 text-xs">Sua vaga está garantida na Aura Nails Academy.</p>
            </div>
          </div>

          <div className="p-8 space-y-6 pt-0">
            <div className="border-b border-dashed border-stone-200 pb-6 space-y-4 text-sm font-medium">
              <div className="flex justify-between items-center gap-2">
                <span className="text-stone-400 text-xs uppercase tracking-wider">Curso / Formação</span>
                <span className="font-semibold text-stone-850 text-right">{selectedCourse.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400 text-xs uppercase tracking-wider">Categoria</span>
                <span className="font-semibold text-stone-800">{selectedCourse.category}</span>
              </div>
              <div className="flex justify-between col-span-2">
                <span className="text-stone-400 text-xs uppercase tracking-wider">Investimento</span>
                <span className="font-mono text-[#C08D7F] font-bold">R$ {selectedCourse.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400 text-xs uppercase tracking-wider">Liberação</span>
                <span className="text-emerald-600 font-semibold font-mono text-xs">Imediata & Vitalícia</span>
              </div>
            </div>

            <div className="rounded-xl bg-[#FAF6F4] p-4 text-xs text-stone-605 space-y-2">
              <p className="font-bold text-stone-800 text-sm">Próximo Passo Importante:</p>
              <p className="leading-relaxed">
                Para validar instantaneamente ou se pagou através de PIX, envie uma cópia do seu comprovante de pagamento para o nosso WhatsApp. Você também poderá tirar dúvidas sobre seu acesso.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <a
                id="purchase-whatsapp-btn"
                href={`https://api.whatsapp.com/send?phone=${branding.whatsappNumber}&text=${encodeURIComponent(`Olá! Acabei de me matricular no curso "${selectedCourse.name}" (R$ ${selectedCourse.price.toFixed(2)}) e gostaria de validar meu comprovante de pagamento.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition duration-200 shadow-md cursor-pointer uppercase tracking-wider"
              >
                <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.411.0 11.991.0c3.193.02 6.195 1.25 8.454 3.473 2.259 2.224 3.513 5.185 3.514 8.384-.005 6.65-5.356 12.0-11.936 12.0-.02 0-.041.0-.061.0-2.023-.002-4.015-.534-5.759-1.543L0 24zm6.059-4.38a9.882 9.882 0 0 0 5.867 1.865c5.385.0 9.771-4.34 9.775-9.673a9.564 9.564 0 0 0-2.886-6.732c-1.849-1.82-4.306-2.823-6.918-2.824-5.382.0-9.768 4.34-9.771 9.673a9.697 9.697 0 0 0 1.517 5.109l-.993 3.626 3.73-.969zM18.01 15.35c-.328-.162-1.932-.937-2.231-1.045-.298-.108-.517-.162-.733.162-.218.324-.842 1.045-1.033 1.261-.19.215-.382.243-.71.081-.328-.162-1.386-.502-2.64-1.602-1.01-.887-1.691-1.983-1.888-2.311-.197-.328-.02-.505.143-.666.146-.145.328-.382.492-.572.164-.19.218-.324.328-.54.11-.217.054-.405-.027-.568-.082-.162-.733-1.728-.1.03-1.397-.291-.517-.54-.783-.1-.266-.1-.517-.054-.733.027-.217.218-.842 1.045-1.123 1.261-.282.215-.505.517-.505.783v-.001zm0 0"/>
                </svg>
                Enviar Comprovante via WhatsApp
              </a>

              <button
                id="success-enter-classroom-btn"
                onClick={() => enterClassroom(selectedCourse)}
                className="w-full py-4 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition duration-200 cursor-pointer text-center uppercase tracking-wider"
              >
                Acessar Área de Estudos
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. MODAL CERTIFICATE POPUP OVERLAY */}
      {showCertificate && selectedCourse && (
        <div className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full border border-[#E4CBC3]/40 shadow-2xl overflow-hidden p-6 md:p-12 space-y-8 animate-scale-up">
            
            {/* Header info editing standard name */}
            <div className="grid md:grid-cols-12 gap-8 items-center border-b border-stone-100 pb-6">
              <div className="md:col-span-8 space-y-1">
                <h3 className="font-serif text-xl font-bold text-stone-900">Configuração de Emissão</h3>
                <p className="text-stone-500 text-xs">Digite seu nome completo como deseja impresso em seu Certificado Oficial da Aura Academy.</p>
              </div>
              <div className="md:col-span-4 flex gap-2">
                <input
                  id="cert-input-name"
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="Nome Completo do Aluno"
                  className="px-4 py-2 border border-stone-200 rounded-xl text-xs font-medium text-stone-800 focus:outline-hidden w-full"
                />
              </div>
            </div>

            {/* Real aesthetic Visual Certificate Certificate layout */}
            <div className="w-full aspect-[1.414/1] bg-[#FAF5F2] border-8 border-double border-[#C08D7F] rounded-2xl p-6 md:p-12 font-serif text-stone-900 text-center flex flex-col justify-between items-center relative overflow-hidden shadow-md select-none">
              {/* Luxury graphic details */}
              <div className="absolute top-0 left-0 w-24 h-24 border-b border-r border-[#C08D7F]/20" />
              <div className="absolute bottom-0 right-0 w-24 h-24 border-t border-l border-[#C08D7F]/20" />

              <div className="space-y-1.5 z-10">
                <p className="font-serif text-[#C08D7F] tracking-widest text-xs uppercase font-extrabold">Aura Academy • Nail Design School</p>
                <h1 className="text-3xl md:text-4xl font-serif tracking-tight font-black uppercase text-stone-800 leading-none">Certificado de Conclusão</h1>
                <div className="h-0.5 w-16 bg-[#C08D7F] mx-auto rounded-full mt-2" />
              </div>

              <div className="space-y-3 z-10">
                <p className="text-xs md:text-sm text-stone-500 italic">Concedemos solenemente este honroso título para</p>
                <p className="text-xl md:text-3xl font-serif font-extrabold underline text-stone-900 tracking-tight select-all">
                  {studentName || 'Nail Designer de Sucesso'}
                </p>
                <p className="text-xs md:text-sm text-stone-500 max-w-lg mx-auto leading-relaxed">
                  Por ter concluído com excelência as aulas teóricas e treinamentos práticos digitais e de simulação no workshop profissionalizante de:
                </p>
                <p className="text-sm md:text-base font-bold text-stone-800 uppercase tracking-wide">
                  {selectedCourse.name}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-12 text-center z-10 w-full max-w-md pt-4 border-t border-stone-200/40">
                <div>
                  <div className="h-6 md:h-10 text-[#C08D7F] font-serif italic text-sm md:text-base border-b border-stone-300 max-w-[150px] mx-auto">
                    Brenda Cavalcante
                  </div>
                  <p className="text-[9px] text-stone-400 uppercase font-semibold mt-1">Brenda Cavalcante • Instrutora Oficial</p>
                </div>
                <div>
                  <div className="h-6 md:h-10 text-stone-700 font-mono text-xs md:text-sm border-b border-stone-300 max-w-[150px] mx-auto flex items-end justify-center">
                    {new Date().toLocaleDateString('pt-BR')}
                  </div>
                  <p className="text-[9px] text-stone-400 uppercase font-semibold mt-1">Data de Emissão do Título</p>
                </div>
              </div>
            </div>

            {/* Modal actions */}
            <div className="flex justify-end gap-3 pt-4">
              <button
                onClick={() => {
                  alert("Prepara impressão de alta definição do Certificado!");
                  window.print();
                }}
                className="px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition duration-200 cursor-pointer"
              >
                Imprimir / PDF
              </button>
              <button
                id="cert-close-btn"
                onClick={() => setShowCertificate(false)}
                className="px-5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-xl text-xs font-bold transition duration-200 cursor-pointer border border-stone-200"
              >
                Fechar Painel
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
