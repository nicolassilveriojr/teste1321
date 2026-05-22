/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Trophy, Users, Calendar, ArrowRight, Instagram, Gift, CheckCircle, Smile, Phone } from 'lucide-react';
import { Giveaway, GiveawayParticipant, SiteBranding } from '../types';

interface GiveawayHubProps {
  giveaways: Giveaway[];
  participants: GiveawayParticipant[];
  onJoinGiveaway: (giveawayId: string, participantInfo: { name: string; phone: string; email: string; instagram: string }) => void;
  branding: SiteBranding;
}

export default function GiveawayHub({ giveaways, participants, onJoinGiveaway, branding }: GiveawayHubProps) {
  // Participant registration
  const [activeGiveaway, setActiveGiveaway] = useState<Giveaway | null>(giveaways[0] || null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [instagram, setInstagram] = useState('');

  // Local signup visual success confirmation
  const [justEnrolledTicket, setJustEnrolledTicket] = useState<string | null>(null);

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeGiveaway) return;

    if (!name.trim() || !phone.trim() || !email.trim() || !instagram.trim()) {
      alert('Por favor, digite todos os dados corretamente para participar do sorteio.');
      return;
    }

    onJoinGiveaway(activeGiveaway.id, {
      name,
      phone,
      email,
      instagram
    });

    const mockTicket = `AURA-SRT-${Math.floor(1000 + Math.random() * 9000)}`;
    setJustEnrolledTicket(mockTicket);
    
    // Reset forms
    setName('');
    setPhone('');
    setEmail('');
    setInstagram('');
  };

  // Safe blurring/masking function for phone and email privacy
  const maskEmail = (emailStr: string) => {
    const parts = emailStr.split('@');
    if (parts.length !== 2) return '******';
    const first = parts[0] || '';
    if (first.length <= 2) return `***@${parts[1]}`;
    return `${first.substring(0, 2)}***@${parts[1]}`;
  };

  const maskPhone = (phoneStr: string) => {
    if (phoneStr.length < 8) return '****-****';
    return `${phoneStr.substring(0, 5)}...****`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Title */}
      <div className="text-center max-w-lg mx-auto space-y-3">
        <h2 className="font-serif text-3xl md:text-4xl text-stone-900 font-bold tracking-tight">Sorteios & Brindes Aura</h2>
        <div className="h-0.5 w-16 bg-[#C08D7F] mx-auto rounded-full" />
        <p className="text-stone-500 text-sm">
          Agradecemos pelo carinho de todas as clientes e alunas. Participe de nossos sorteios sazonais extraordinários de forma simples e transparente!
        </p>
      </div>

      {giveaways.length === 0 ? (
        <div className="bg-white border rounded-2xl p-12 text-center text-stone-400 max-w-xl mx-auto space-y-3">
          <Trophy className="h-10 w-10 mx-auto text-stone-300" />
          <p className="text-sm font-semibold">Nenhum sorteio ativo no momento.</p>
          <p className="text-xs text-stone-400">Volte em breve ou confira atualizações no Instagram @{branding.instagramHandle}.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-12 gap-8 items-start">
          
          {/* Active Giveaways list column */}
          <div className="md:col-span-7 space-y-6">
            {giveaways.map((giveaway) => {
              const isActive = giveaway.status === 'active';
              const isSelected = activeGiveaway?.id === giveaway.id;
              const giveawayParticipants = participants.filter(p => p.giveawayId === giveaway.id);

              return (
                <div 
                  key={giveaway.id}
                  onClick={() => setActiveGiveaway(giveaway)}
                  className={`bg-white rounded-2xl border p-6 md:p-8 space-y-6 transition duration-200 cursor-pointer ${
                    isSelected ? 'border-[#C08D7F] ring-1 ring-[#C08D7F]/20 shadow-xs' : 'border-stone-150 hover:border-[#E4CBC3]/50'
                  }`}
                >
                  {/* Status header */}
                  <div className="flex justify-between items-center">
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                      isActive ? 'bg-[#C08D7F]/10 text-[#C08D7F]' : 'bg-stone-100 text-stone-500'
                    }`}>
                      {isActive ? '• Inscrições Abertas' : '✔ Realizado / Finalizado'}
                    </span>
                    <span className="text-[10px] text-stone-400 font-semibold font-mono">
                      Expira em: {new Date(giveaway.endDate + 'T00:00:00').toLocaleDateString('pt-BR')}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-bold text-stone-800 tracking-tight leading-snug">
                      {giveaway.name}
                    </h3>
                    <p className="text-stone-500 text-xs leading-relaxed">
                      {giveaway.description}
                    </p>
                  </div>

                  <div className="bg-[#FAF6F4] rounded-xl p-4 space-y-2 border border-[#E4CBC3]/20">
                    <p className="text-[10px] uppercase font-bold text-[#C08D7F] flex items-center gap-1">
                      <Gift className="h-3.5 w-3.5 shrink-0" />
                      Prêmio Sorteado:
                    </p>
                    <p className="text-stone-800 text-xs font-semibold leading-relaxed">
                      {giveaway.prize}
                    </p>
                  </div>

                  {/* Draw Winner Announcements if completed */}
                  {!isActive && giveaway.winnerName && (
                    <div className="bg-[#FAF4F2] border-2 border-dashed border-[#C08D7F] rounded-xl p-5 text-center space-y-3">
                      <Trophy className="h-8 w-8 text-amber-500 mx-auto fill-amber-300" />
                      <div className="space-y-0.5 animate-fade-in">
                        <p className="text-[10px] uppercase font-bold text-stone-500">GRANDE GANHADORA DO PRÊMIO</p>
                        <p className="font-serif text-lg font-black text-stone-900">{giveaway.winnerName}</p>
                        <p className="text-xs text-[#C08D7F] font-bold flex items-center justify-center gap-1">
                          <Instagram className="h-3.5 w-3.5" />
                          @ganhadora_sortuda
                        </p>
                      </div>
                      <p className="text-[10px] text-stone-400">Parabéns! Realize a retirada do prêmio agendando conosco pelo whatsapp.</p>
                    </div>
                  )}

                  {/* Quick stats */}
                  <div className="flex items-center gap-6 pt-4 border-t border-stone-50 text-xs text-stone-500">
                    <span className="flex items-center gap-1.5">
                      <Users className="h-4 w-4 text-stone-400" />
                      <strong>{giveawayParticipants.length}</strong> cadastradas
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-stone-400" />
                      Data do sorteio: {new Date(giveaway.endDate + 'T00:00:00').toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Registration Input form column */}
          <div className="md:col-span-5">
            {justEnrolledTicket ? (
              <div className="bg-stone-900 text-white rounded-2xl p-6 md:p-8 space-y-6 text-center border border-stone-800 shadow-xl animate-scale-up">
                <div className="h-14 w-14 bg-[#C08D7F] rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                
                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-bold">Boa sorte!</h3>
                  <p className="text-stone-400 text-xs">Sua inscrição no sorteio foi arquivada.</p>
                </div>

                <div className="border border-dashed border-stone-700 bg-stone-950 p-4 rounded-xl space-y-1">
                  <p className="text-[10px] uppercase text-stone-500 tracking-wider">CUPOM DA SORTE</p>
                  <p className="font-mono text-base font-extrabold text-[#ECD7D0]">{justEnrolledTicket}</p>
                </div>

                <p className="text-[11px] text-stone-400 leading-relaxed">
                  Mostraremos seu nome na lista oficial de participantes. A dona do site ({branding.designerName}) utilizará a mesa de sorteio randômica no painel dela para girar e eleger o cupom vencedor!
                </p>

                <button
                  id="giveaway-enrolled-ok-btn"
                  onClick={() => setJustEnrolledTicket(null)}
                  className="w-full py-2.5 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-xl text-xs font-semibold transition duration-200 cursor-pointer"
                >
                  Entendido / Voltar
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-6 md:p-8 space-y-6 shadow-3xs border border-stone-150">
                {activeGiveaway && activeGiveaway.status === 'active' ? (
                  <>
                    <div className="space-y-1">
                      <h4 className="font-serif text-lg font-bold text-stone-800">Participar do Sorteio</h4>
                      <p className="text-xs text-stone-500 leading-relaxed">
                        Preencha o formulário para adicionar seu cupom ao pote do sorteio: <strong>{activeGiveaway.name}</strong>
                      </p>
                    </div>

                    <form onSubmit={handleEnrollSubmit} className="space-y-4 pt-2">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Nome Completo</label>
                        <input
                          id="giveaway-input-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Ex: Amanda Silva"
                          className="w-full px-4 py-2.5 border border-stone-200 focus:border-[#C08D7F] rounded-xl text-sm focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">Seu @Instagram</label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C08D7F] text-sm font-semibold">@</span>
                          <input
                            id="giveaway-input-instagram"
                            type="text"
                            required
                            value={instagram}
                            onChange={(e) => setInstagram(e.target.value.replace('@', ''))}
                            placeholder="amanda_silva"
                            className="w-full pl-8 pr-4 py-2.5 border border-stone-200 focus:border-[#C08D7F] rounded-xl text-sm focus:outline-hidden"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block flex items-center gap-1">
                          <Phone className="h-3 w-3 text-[#C08D7F]" /> Telefone (Whatsapp)
                        </label>
                        <input
                          id="giveaway-input-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(11) 98765-4321"
                          className="w-full px-4 py-2.5 border border-stone-200 focus:border-[#C08D7F] rounded-xl text-sm focus:outline-hidden"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-stone-500 uppercase tracking-wider block">E-mail</label>
                        <input
                          id="giveaway-input-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="amanda@exemplo.com"
                          className="w-full px-4 py-2.5 border border-stone-200 focus:border-[#C08D7F] rounded-xl text-sm focus:outline-hidden"
                        />
                      </div>

                      <button
                        id="giveaway-submit-btn"
                        type="submit"
                        className="w-full py-3.5 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition duration-200 shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        Enviar Inscrição de Cupom
                        <ArrowRight className="h-4 w-4 text-[#C08D7F]" />
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-6 space-y-4">
                    <Trophy className="h-10 w-10 text-amber-500 mx-auto fill-amber-200" />
                    <div className="space-y-1">
                      <p className="font-semibold text-stone-800 text-sm">Sorteio Encerrado</p>
                      <p className="text-xs text-stone-400">Este sorteio já foi concluído pela administradora. Os resultados permanentes estão listados no cartão do prêmio.</p>
                    </div>
                  </div>
                )}
              </div>
            )}
            
            {/* Visual list of participants already in */}
            {activeGiveaway && (
              <div className="mt-6 bg-stone-50 p-6 rounded-2xl border border-stone-150 space-y-4">
                <p className="text-xs font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-stone-400" /> PARTICIPANTES ({participants.filter(p => p.giveawayId === activeGiveaway.id).length})
                </p>
                <div className="max-h-52 overflow-y-auto space-y-2 pr-1">
                  {participants.filter(p => p.giveawayId === activeGiveaway.id).length === 0 ? (
                    <p className="text-[11px] text-stone-400 italic">Ninguém cadastrado ainda. Seja a primeira!</p>
                  ) : (
                    participants
                      .filter(p => p.giveawayId === activeGiveaway.id)
                      .map((p) => (
                        <div key={p.id} className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-stone-100 text-[11px] text-stone-600 shadow-3xs">
                          <span className="font-medium text-stone-800 truncate max-w-[130px]">{p.name}</span>
                          <span className="text-[#C08D7F] font-semibold">@{p.instagram}</span>
                        </div>
                      ))
                  )}
                </div>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
