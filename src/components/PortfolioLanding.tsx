/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Calendar, BookOpen, Gift, Trophy, ArrowRight, CheckCircle2, Star, ShieldCheck, Heart, UserPlus } from 'lucide-react';
import { Service, SiteBranding, ClientReview } from '../types';

interface PortfolioLandingProps {
  onNavigate: (tab: 'home' | 'booking' | 'courses' | 'giveaways' | 'admin') => void;
  onSelectService: (service: Service) => void;
  services: Service[];
  branding: SiteBranding;
  reviews: ClientReview[];
  onAddReview: (review: { name: string; role: string; rating: number; comment: string }) => void;
}

export default function PortfolioLanding({ 
  onNavigate, 
  onSelectService, 
  services, 
  branding,
  reviews,
  onAddReview 
}: PortfolioLandingProps) {
  
  // Feedback Form states
  const [clientName, setClientName] = useState('');
  const [clientRole, setClientRole] = useState('Cliente Satisfeita');
  const [clientRating, setClientRating] = useState(5);
  const [clientComment, setClientComment] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleBookService = (service: Service) => {
    onSelectService(service);
    onNavigate('booking');
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientComment.trim()) {
      alert("Por favor, preencha o seu nome e escreva seu comentário/feedback.");
      return;
    }
    onAddReview({
      name: clientName,
      role: clientRole || 'Cliente do Estúdio',
      rating: clientRating,
      comment: clientComment
    });
    setSuccessMsg("Depoimento publicado com sucesso! Ele já foi integrado à página inicial abaixo. ✨");
    setClientName('');
    setClientRole('Cliente Satisfeita');
    setClientRating(5);
    setClientComment('');
    setTimeout(() => {
      setSuccessMsg('');
    }, 6000);
  };

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section 
        className="relative overflow-hidden rounded-3xl p-8 md:p-12 lg:p-16 border"
        style={{ 
          background: `radial-gradient(circle at top right, #FFF, ${branding.secondaryColor}40)`,
          borderColor: `${branding.secondaryColor}60`
        }}
      >
        <div className="absolute top-0 right-0 p-4 -mr-16 -mt-16 w-80 h-80 rounded-full blur-3xl opacity-40" style={{ backgroundColor: branding.primaryColor }} />
        <div className="absolute bottom-0 left-0 p-4 -ml-16 -mb-16 w-80 h-80 rounded-full blur-3xl opacity-20" style={{ backgroundColor: branding.secondaryColor }} />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border text-stone-700 text-xs font-medium tracking-wide" style={{ borderColor: `${branding.secondaryColor}80` }}>
              <Sparkles className="h-3 w-3" style={{ color: branding.primaryColor }} />
              SOFISTICAÇÃO & RESISTÊNCIA DE LUXO
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-stone-900 tracking-tight leading-[1.1] font-bold">
              Unhas perfeitas que <br />
              <span className="italic font-serif" style={{ color: branding.primaryColor }}>refletem o seu power.</span>
            </h1>

            <p className="text-stone-600 text-base md:text-lg max-w-xl leading-relaxed">
              Bem-vinda ao estúdio de beleza de <strong>{branding.designerName}</strong>. {branding.shortBioIntro}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                id="hero-book-now-btn"
                onClick={() => onNavigate('booking')}
                className="glow-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 text-white rounded-xl transition duration-200 text-sm font-semibold cursor-pointer shadow-md"
                style={{ backgroundColor: branding.darkBgColor }}
              >
                <Calendar className="h-4 w-4" />
                Agendar Atendimento
              </button>
              <button
                id="hero-courses-btn"
                onClick={() => onNavigate('courses')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-[#FAF4F2] text-stone-800 rounded-xl border transition duration-200 text-sm font-semibold cursor-pointer"
                style={{ borderColor: branding.secondaryColor }}
              >
                <BookOpen className="h-4 w-4" style={{ color: branding.primaryColor }} />
                Aprender com Cursos
              </button>
            </div>
          </div>

          {branding.heroImage && (
            <div className="md:col-span-5 h-[340px] md:h-[400px] rounded-2xl overflow-hidden shadow-md border relative group" style={{ borderColor: `${branding.secondaryColor}80` }}>
              <img 
                src={branding.heroImage} 
                alt="Estúdio de Nail Design" 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/30 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-xs p-3 px-4 rounded-xl border border-stone-100 flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-wider text-stone-500">Espaço Exclusivo</p>
                  <p className="text-xs font-bold text-stone-800">{branding.studioName}</p>
                </div>
                <span className="text-[9px] py-1 px-2.5 bg-stone-50 border text-stone-750 font-bold rounded-lg uppercase tracking-wide" style={{ borderColor: `${branding.secondaryColor}80`, color: branding.primaryColor }}>
                  Premium
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Quick highlights */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-10 border-t mt-8" style={{ borderColor: `${branding.secondaryColor}40` }}>
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-white rounded-lg border" style={{ borderColor: `${branding.secondaryColor}40` }}>
                <ShieldCheck className="h-5 w-5" style={{ color: branding.primaryColor }} />
              </div>
              <div>
                <p className="text-xs text-stone-550">Durabilidade</p>
                <p className="text-sm font-bold text-stone-850">30+ Dias Garantidos</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-white rounded-lg border" style={{ borderColor: `${branding.secondaryColor}40` }}>
                <CheckCircle2 className="h-5 w-5" style={{ color: branding.primaryColor }} />
              </div>
              <div>
                <p className="text-xs text-stone-550">Acabamento</p>
                <p className="text-sm font-bold text-stone-850">Natural & Ultrafino</p>
              </div>
            </div>

            <div className="flex items-center gap-3 col-span-2 md:col-span-1">
              <div className="p-2.5 bg-white rounded-lg border" style={{ borderColor: `${branding.secondaryColor}40` }}>
                <Heart className="h-5 w-5" style={{ color: branding.primaryColor }} />
              </div>
              <div>
                <p className="text-xs text-stone-550">Segurança</p>
                <p className="text-sm font-bold text-stone-850">Biossegurança Rígida</p>
              </div>
            </div>
          </div>
      </section>

      {/* Promos Hub for Draw and Online Courses */}
      <section className="grid md:grid-cols-2 gap-8">
        {/* Draw (Sorteio) Banner */}
        <div className="group relative overflow-hidden rounded-2xl p-8 shadow-xl flex flex-col justify-between border border-stone-800 text-white" style={{ backgroundColor: branding.darkBgColor }}>
          <div className="absolute top-0 right-0 p-4 -mr-12 -mt-12 w-48 h-48 rounded-full blur-2xl group-hover:opacity-45 opacity-30 transition duration-300" style={{ backgroundColor: branding.primaryColor }} />
          
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/10 text-[#ECD7D0] text-xs font-semibold rounded-full uppercase tracking-wider">
              <Trophy className="h-3 w-3" style={{ color: branding.primaryColor }} /> Sorteio Ativo!
            </span>
            <h3 className="font-serif text-2xl font-bold tracking-tight">Quer ganhar um Kit Nails Completo de Grátis?</h3>
            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              Sempre sorteamos brindes sofisticados, serviços grátis e acessos a workshops lucrativos. Toque abaixo para colocar seus dados no sorteio e torça!
            </p>
          </div>

          <div className="pt-8">
            <button
              id="home-go-giveaway-btn"
              onClick={() => onNavigate('giveaways')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-[#F5E5E0] text-stone-900 rounded-lg text-sm font-medium transition duration-200 cursor-pointer"
            >
              Ver Sorteios Ativos
              <ArrowRight className="h-4 w-4" style={{ color: branding.primaryColor }} />
            </button>
          </div>
        </div>

        {/* Courses Academy Promo banner */}
        <div 
          className="group relative overflow-hidden rounded-2xl p-8 border flex flex-col justify-between"
          style={{ 
            background: `linear-gradient(135deg, #FFF, ${branding.secondaryColor}20)`,
            borderColor: branding.secondaryColor 
          }}
        >
          <div className="absolute top-0 right-0 p-4 -mr-12 -mt-12 w-48 h-48 bg-stone-200/30 rounded-full blur-2xl" />

          <div className="space-y-4">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/75 border text-stone-700 text-xs font-semibold rounded-full uppercase tracking-wider" style={{ borderColor: branding.secondaryColor }}>
              <Gift className="h-3 w-3" style={{ color: branding.primaryColor }} /> Aura Academy
            </span>
            <h3 className="font-serif text-2xl font-bold text-stone-900 tracking-tight">Aprenda a faturar R$5.000+ com Unhas</h3>
            <p className="text-stone-605 text-sm leading-relaxed max-w-sm">
              Conheça nossos cursos de formação e especialização em Nail Design de Elite. Aulas detalhadas passo a passo com certificado incluso de imediato no portal.
            </p>
          </div>

          <div className="pt-8">
            <button
              id="home-go-courses-btn"
              onClick={() => onNavigate('courses')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-white rounded-lg text-sm font-medium transition duration-200 cursor-pointer shadow-sm"
              style={{ backgroundColor: branding.darkBgColor }}
            >
              Matricule-se Agora
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 font-bold tracking-tight">Nossos Serviços Exclusivos</h2>
          <div className="h-0.5 w-16 mx-auto rounded-full" style={{ backgroundColor: branding.primaryColor }} />
          <p className="text-stone-500 text-sm">
            Técnicas de última geração visando o bem-estar absoluto e a proteção saudável de sua unha natural.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="group bg-white rounded-2xl border border-stone-100 hover:border-[#E4CBC3]/50 overflow-hidden shadow-xs hover:shadow-md transition duration-300 flex flex-col justify-between"
              style={{ hoverBorderColor: branding.primaryColor }}
            >
              <div>
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={service.image} 
                    alt={service.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full border border-stone-100 text-stone-800 text-xs font-semibold">
                    {service.duration}
                  </div>
                </div>

                <div className="p-6 space-y-2">
                  <h3 className="font-serif font-bold text-lg text-stone-800 transition duration-200 group-hover:text-[#C08D7F]" style={{ '--tw-group-hover-text': branding.primaryColor }}>
                    {service.name}
                  </h3>
                  <p className="text-stone-500 text-xs leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-stone-50 mt-4">
                <span className="text-lg font-bold text-stone-900 font-mono">
                  R$ {service.price.toFixed(2)}
                </span>
                <button
                  id={`book-service-${service.id}`}
                  onClick={() => handleBookService(service)}
                  className="px-3.5 py-1.5 transition duration-200 cursor-pointer rounded-lg text-xs font-semibold border"
                  style={{ 
                    backgroundColor: branding.secondaryColor + '20', 
                    color: branding.primaryColor,
                    borderColor: branding.secondaryColor + '40'
                  }}
                >
                  Agendar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="rounded-2xl p-8 md:p-12 border space-y-12" style={{ backgroundColor: `${branding.secondaryColor}15`, borderColor: `${branding.secondaryColor}50` }}>
        <div className="text-center max-w-sm mx-auto space-y-2">
          <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-stone-900">O que dizem nossas clientes</h2>
          <p className="text-xs text-stone-500">Histórias reais de quem vive a experiência {branding.studioName} Nails diariamente.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-xl p-6 shadow-xs border relative flex flex-col justify-between" style={{ borderColor: `${branding.secondaryColor}40` }}>
              <div className="space-y-4">
                <div className="flex gap-0.5 text-amber-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-450 text-amber-450" />
                  ))}
                </div>
                <p className="text-stone-650 text-xs italic leading-relaxed">
                  "{review.comment}"
                </p>
              </div>
              <div className="pt-4 border-t border-stone-105 mt-4">
                <p className="text-sm font-bold text-stone-850">{review.name}</p>
                <p className="text-[10px] text-stone-400">{review.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 📝 CLIENT FEEDBACK SUBMISSION SECTION */}
        <div className="bg-white rounded-2xl p-6 md:p-8 max-w-2xl mx-auto border" style={{ borderColor: `${branding.secondaryColor}40` }}>
          <div className="space-y-2 text-center pb-6">
            <h3 className="font-serif text-lg font-black text-stone-850">Você é nossa cliente? Dê seu Depoimento!</h3>
            <p className="text-xs text-stone-500 leading-relaxed">Seu feedback aparecerá instantaneamente listado acima na nossa página inicial de luxo.</p>
          </div>

          <form onSubmit={handleFeedbackSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block">Seu Nome Lindo</label>
                <input
                  id="review-form-name"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ex: Gabriela Santos"
                  className="w-full px-4 py-2 text-xs border border-stone-200 rounded-xl focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block">Seu Vínculo / Cidade</label>
                <input
                  id="review-form-role"
                  type="text"
                  required
                  value={clientRole}
                  onChange={(e) => setClientRole(e.target.value)}
                  placeholder="Ex: Cliente há 1 ano ou Aluna"
                  className="w-full px-4 py-2 text-xs border border-stone-200 rounded-xl focus:outline-hidden"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block">Sua Avaliação</span>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setClientRating(star)}
                    className="p-1 cursor-pointer transition focus:outline-hidden shrink-0"
                  >
                    <Star 
                      className={`h-6 w-6 transition ${
                        star <= clientRating ? "fill-amber-400 text-amber-400 scale-110" : "text-stone-200"
                      }`} 
                    />
                  </button>
                ))}
                <span className="text-xs font-bold text-stone-600 self-center ml-2">({clientRating} de 5 Estrelas)</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-stone-500 uppercase tracking-widest block">Mensagem do seu Depoimento</label>
              <textarea
                id="review-form-comment"
                required
                rows={3}
                value={clientComment}
                onChange={(e) => setClientComment(e.target.value)}
                placeholder="Conte-nos como foi sua experiência com a fibra, o atendimento ou o curso..."
                className="w-full px-4 py-2.5 text-xs border border-stone-200 rounded-xl focus:outline-hidden leading-relaxed"
                maxLength={250}
              />
            </div>

            {successMsg && (
              <div className="p-3 bg-emerald-50 text-emerald-700 border border-emerald-150 rounded-xl text-xs text-center font-semibold">
                {successMsg}
              </div>
            )}

            <button
              id="review-submit-btn"
              type="submit"
              className="w-full py-3 text-white rounded-xl text-xs font-bold transition duration-200 hover:opacity-90 uppercase tracking-wider cursor-pointer"
              style={{ backgroundColor: branding.primaryColor }}
            >
              Publicar Feedback Instantâneo
            </button>
          </form>
        </div>
      </section>

      {/* About Section */}
      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative rounded-2xl overflow-hidden aspect-video md:aspect-square border shadow-md" style={{ borderColor: branding.secondaryColor }}>
          <img 
            src={branding.aboutImage || branding.profilePhoto} 
            alt={`${branding.designerName} Nail Designer Studio`} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent p-6 text-white">
            <p className="font-serif text-xl font-bold">{branding.designerName}</p>
            <p className="text-xs text-stone-300">Fundadora e Instrutora de {branding.studioName}</p>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="font-serif text-3xl font-bold text-stone-900 tracking-tight leading-tight">
            Elevando a manicure ao patamar de <span className="italic font-serif" style={{ color: branding.primaryColor }}>obra de arte.</span>
          </h2>
          <div className="text-stone-600 text-sm leading-relaxed space-y-4 font-medium">
            {branding.biography.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 text-stone-800 text-sm">
              <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: branding.primaryColor }} />
              <span>Géis importados rigorosamente homologados pela Anvisa</span>
            </div>
            <div className="flex items-center gap-3 text-stone-800 text-sm">
              <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: branding.primaryColor }} />
              <span>Estufa cirúrgica e autoclavagem de todos os instrumentos</span>
            </div>
            <div className="flex items-center gap-3 text-stone-800 text-sm">
              <CheckCircle2 className="h-5 w-5 shrink-0" style={{ color: branding.primaryColor }} />
              <span>Garantia estendida contra descolamentos ou quebras prematuras</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
