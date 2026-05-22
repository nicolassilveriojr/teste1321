/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calendar, Clock, Smile, Sparkles, MapPin, Phone, CheckCircle2, User, Mail, Scissors } from 'lucide-react';
import { TimeSlot, Appointment, Service, SiteBranding } from '../types';

interface BookingCalendarProps {
  slots: TimeSlot[];
  onBookSlot: (slotId: string, clientInfo: { name: string; phone: string; email: string; serviceType: string; price: number }) => void;
  selectedPreService: Service | null;
  onClearPreService: () => void;
  services: Service[];
  branding: SiteBranding;
}

export default function BookingCalendar({ slots, onBookSlot, selectedPreService, onClearPreService, services, branding }: BookingCalendarProps) {
  // Setup selected date (default to first available date in slots)
  const uniqueDates = Array.from(new Set(slots.map(s => s.date))).sort();
  const [selectedDate, setSelectedDate] = useState<string>(uniqueDates[0] || '');
  
  // Choose service (default to pre-selected if exists, otherwise first service)
  const [selectedService, setSelectedService] = useState<Service>(selectedPreService || services[0]);
  
  // Time slot selection state
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  // Client form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  // Finished booking ticket state
  const [confirmedBooking, setConfirmedBooking] = useState<Appointment | null>(null);

  // Filter slots for the active date
  const activeSlots = slots.filter(s => s.date === selectedDate);

  const getDayName = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', { weekday: 'short' });
  };

  const getDayNumber = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.getDate();
  };

  const getMonthName = (dateStr: string) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');
  };

  const handleSelectServiceChange = (serviceId: string) => {
    const found = services.find(s => s.id === serviceId);
    if (found) {
      setSelectedService(found);
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;

    if (!name.trim() || !phone.trim() || !email.trim()) {
      alert('Por favor, preencha todos os campos do formulário para agendar.');
      return;
    }

    // Book slot
    onBookSlot(selectedSlot.id, {
      name,
      phone,
      email,
      serviceType: selectedService.name,
      price: selectedService.price
    });

    // Create receipt ticket
    const ticket: Appointment = {
      id: `appt_${Date.now()}`,
      slotId: selectedSlot.id,
      date: selectedSlot.date,
      time: selectedSlot.time,
      clientName: name,
      clientPhone: phone,
      clientEmail: email,
      serviceType: selectedService.name,
      status: 'confirmed',
      price: selectedService.price
    };

    setConfirmedBooking(ticket);
    
    // Reset forms
    setName('');
    setPhone('');
    setEmail('');
    setSelectedSlot(null);
    onClearPreService();
  };

  if (confirmedBooking) {
    return (
      <div className="max-w-xl mx-auto bg-white rounded-2xl border border-[#E4CBC3]/50 shadow-lg overflow-hidden animate-fade-in">
        {/* Confirmed Header */}
        <div className="bg-stone-900 text-white p-8 text-center space-y-4 relative">
          <div className="absolute top-0 right-0 p-3 -mr-10 -mt-10 w-24 h-24 bg-white/5 rounded-full blur-xl" />
          <div className="h-14 w-14 bg-[#C08D7F] rounded-full flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="h-8 w-8 text-white" />
          </div>
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-bold">Agendamento Confirmado!</h2>
            <p className="text-stone-300 text-xs">{branding.designerName} já reservou este horário para você.</p>
          </div>
        </div>

        {/* Ticket Details */}
        <div className="p-8 space-y-6">
          <div className="border-b border-dashed border-stone-200 pb-6 space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-stone-400 text-xs">CLIENTE</p>
                <p className="font-semibold text-stone-800">{confirmedBooking.clientName}</p>
              </div>
              <div>
                <p className="text-stone-400 text-xs">SERVIÇO</p>
                <p className="font-semibold text-stone-800">{confirmedBooking.serviceType}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-stone-400 text-xs">DATA</p>
                <p className="font-semibold text-stone-800">
                  {new Date(confirmedBooking.date + 'T00:00:00').toLocaleDateString('pt-BR', { dateStyle: 'long' })}
                </p>
              </div>
              <div>
                <p className="text-stone-400 text-xs">HORÁRIO</p>
                <p className="font-semibold text-stone-900 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#C08D7F]" />
                  {confirmedBooking.time} hrs
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-stone-400 text-xs">INVESTIMENTO</p>
                <p className="font-mono text-base font-bold text-[#C08D7F]">
                  R$ {confirmedBooking.price.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-stone-400 text-xs">STATUS</p>
                <p className="inline-flex py-0.5 px-2 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-100">
                  Confirmado no Sistema
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#FAF6F4] p-4 text-xs text-stone-600 space-y-2.5">
            <p className="font-semibold text-stone-800 flex items-center gap-1.5 text-sm">
              <MapPin className="h-4 w-4 text-[#C08D7F]" />
              Local de Atendimento:
            </p>
            <p className="pl-5">
              Av. das Palmeiras, 1024, Edifício Business Class, Sala 204 <br />
              Centro - São Paulo, SP
            </p>
            <p className="text-stone-400 pl-5">
              *Pedimos tolerância de no máximo 10 minutos para não atrasar a próxima cliente. Caso queira reagendar, por favor avise com no mínimo 24h de antecedência.
            </p>
          </div>

          <div className="pt-2 text-center space-y-3">
            <a
              id="booking-whatsapp-btn"
              href={`https://api.whatsapp.com/send?phone=${branding.whatsappNumber}&text=${encodeURIComponent(`Olá! Gostaria de enviar o comprovante de pagamento do meu agendamento do serviço "${confirmedBooking.serviceType}" para o dia ${new Date(confirmedBooking.date + 'T00:00:00').toLocaleDateString('pt-BR')} às ${confirmedBooking.time}h.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-semibold transition duration-200 cursor-pointer w-full flex items-center justify-center gap-2 shadow-xs uppercase tracking-wider"
            >
              <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.411.0 11.991.0c3.193.02 6.195 1.25 8.454 3.473 2.259 2.224 3.513 5.185 3.514 8.384-.005 6.65-5.356 12.0-11.936 12.0-.02 0-.041.0-.061.0-2.023-.002-4.015-.534-5.759-1.543L0 24zm6.059-4.38a9.882 9.882 0 0 0 5.867 1.865c5.385.0 9.771-4.34 9.775-9.673a9.564 9.564 0 0 0-2.886-6.732c-1.849-1.82-4.306-2.823-6.918-2.824-5.382.0-9.768 4.34-9.771 9.673a9.697 9.697 0 0 0 1.517 5.109l-.993 3.626 3.73-.969zM18.01 15.35c-.328-.162-1.932-.937-2.231-1.045-.298-.108-.517-.162-.733.162-.218.324-.842 1.045-1.033 1.261-.19.215-.382.243-.71.081-.328-.162-1.386-.502-2.64-1.602-1.01-.887-1.691-1.983-1.888-2.311-.197-.328-.02-.505.143-.666.146-.145.328-.382.492-.572.164-.19.218-.324.328-.54.11-.217.054-.405-.027-.568-.082-.162-.733-1.728-.1.03-1.397-.291-.517-.54-.783-.1-.266-.1-.517-.054-.733.027-.217.218-.842 1.045-1.123 1.261-.282.215-.505.517-.505.783v-.001zm0 0"/>
              </svg>
              Enviar Comprovante via WhatsApp
            </a>
            <button
              id="booking-back-home-btn"
              onClick={() => setConfirmedBooking(null)}
              className="px-6 py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200 rounded-xl text-sm font-medium transition duration-200 cursor-pointer w-full uppercase tracking-wider"
            >
              Fazer outro agendamento
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Title */}
      <div className="text-center max-w-lg mx-auto space-y-3">
        <h2 className="font-serif text-3xl md:text-4xl text-stone-900 font-bold tracking-tight">Agendamento de Horários</h2>
        <div className="h-0.5 w-16 bg-[#C08D7F] mx-auto rounded-full" />
        <p className="text-stone-500 text-sm">
          Escolha o serviço desejado, a melhor data e selecione um dos horários vagos que a Brenda disponibilizou.
        </p>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-start">
        {/* Left column - Service Selection & Calendar Date Selection */}
        <div className="md:col-span-7 space-y-8 bg-white p-6 md:p-8 rounded-2xl border border-stone-100 shadow-3xs">
          
          {/* Service pick */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-stone-500 uppercase tracking-wider block">
              1. Escolha o Procedimento
            </label>
            <div className="relative">
              <select
                id="booking-service-select"
                value={selectedService.id}
                onChange={(e) => handleSelectServiceChange(e.target.value)}
                className="w-full pl-4 pr-10 py-3 bg-[#FAF6F4] hover:bg-[#F5E5E0]/60 border border-stone-200 focus:border-[#C08D7F] rounded-xl text-stone-800 text-sm font-medium focus:outline-hidden transition duration-200 cursor-pointer appearance-none"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — R$ {s.price.toFixed(2)} ({s.duration})
                  </option>
                ))}
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#C08D7F]">
                <Scissors className="h-4 w-4" />
              </div>
            </div>
            
            {/* Short Service Overview */}
            <div className="p-4 rounded-xl bg-[#FAF6F4] border border-[#E4CBC3]/20 flex gap-3 text-xs text-stone-600">
              <Sparkles className="h-5 w-5 text-[#C08D7F] shrink-0" />
              <div>
                <p className="font-semibold text-stone-800">{selectedService.name}</p>
                <p className="mt-0.5 text-stone-500 leading-relaxed">{selectedService.description}</p>
                <p className="mt-1 font-mono font-bold text-stone-950">
                  Duração estimada: {selectedService.duration} • Valor: R$ {selectedService.price.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {/* Calendar Picker Day Row */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-stone-500 uppercase tracking-wider block">
              2. Selecione o Dia do Atendimento
            </label>
            
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {uniqueDates.map((dateStr) => {
                const isSelected = selectedDate === dateStr;
                return (
                  <button
                    id={`date-pill-${dateStr}`}
                    key={dateStr}
                    type="button"
                    onClick={() => {
                      setSelectedDate(dateStr);
                      setSelectedSlot(null); // Clear selected slot when changing date
                    }}
                    className={`flex-1 min-w-[70px] aspect-square rounded-xl flex flex-col justify-center items-center p-2.5 transition duration-200 border cursor-pointer ${
                      isSelected 
                        ? 'bg-stone-900 border-stone-900 text-white shadow-md' 
                        : 'bg-white hover:bg-[#FAF4F2] border-stone-200 text-stone-800'
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-wide opacity-75">{getDayName(dateStr)}</span>
                    <span className="text-xl font-bold font-serif leading-tight">{getDayNumber(dateStr)}</span>
                    <span className="text-[9px] uppercase tracking-wider font-medium opacity-80">{getMonthName(dateStr)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Slots Selector GRID */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-stone-500 uppercase tracking-wider block">
              3. Horários Disponíveis p/ {new Date(selectedDate + 'T00:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}
            </label>

            {activeSlots.length === 0 ? (
              <p className="text-sm text-stone-400 italic py-4">Sem horários disponibilizados para este dia.</p>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {activeSlots.map((slot) => {
                  const isPendingSelected = selectedSlot?.id === slot.id;
                  
                  if (slot.isBooked) {
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        disabled
                        className="py-3 bg-stone-50 text-stone-300 border border-stone-100 rounded-xl text-sm font-semibold flex items-center justify-center cursor-not-allowed text-center"
                      >
                        Ocupado
                      </button>
                    );
                  }

                  return (
                    <button
                      id={`slot-btn-${slot.id}`}
                      key={slot.id}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-3 border rounded-xl text-sm font-mono font-semibold flex items-center justify-center gap-1.5 transition duration-200 cursor-pointer ${
                        isPendingSelected
                          ? 'bg-[#C08D7F] border-[#C08D7F] text-white shadow-xs'
                          : 'bg-white hover:bg-[#F5E5E0]/40 border-stone-200 text-stone-800'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5 opacity-70" />
                      {slot.time}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right column - Booking Input Form */}
        <div className="md:col-span-5 h-full">
          {selectedSlot ? (
            <div className="bg-stone-900 text-white rounded-2xl p-6 md:p-8 space-y-6 shadow-xl border border-stone-800">
              <div className="space-y-1">
                <span className="inline-flex text-[9px] bg-white/10 px-2 py-0.5 rounded-full uppercase tracking-wider font-bold text-[#ECD7D0]">
                  Etapa Final
                </span>
                <h3 className="font-serif text-xl font-bold">Confirme Seus Dados</h3>
                <p className="text-stone-400 text-xs">Insira informações autênticas para fins de notificação.</p>
              </div>

              <div className="h-px bg-stone-800" />

              {/* Booking slot brief summary */}
              <div className="space-y-2 text-xs text-stone-300 bg-white/5 p-4 rounded-xl border border-white/10">
                <p className="flex justify-between">
                  <span className="text-stone-400">Serviço:</span>
                  <span className="font-semibold text-white text-right">{selectedService.name}</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-stone-400">Data & Hora:</span>
                  <span className="font-semibold text-[#ECD7D0]">
                    {new Date(selectedSlot.date + 'T00:00:00').toLocaleDateString('pt-BR', { dateStyle: 'medium' })} às {selectedSlot.time}h
                  </span>
                </p>
                <p className="flex justify-between pt-1.5 border-t border-white/5 text-sm font-bold">
                  <span className="text-stone-400">Total:</span>
                  <span className="text-white">R$ {selectedService.price.toFixed(2)}</span>
                </p>
              </div>

              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider flex items-center gap-1.5">
                    <User className="h-3 w-3 text-[#C08D7F]" /> Nome Completo
                  </label>
                  <input
                    id="booking-input-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome no agendamento"
                    className="w-full px-4 py-3 bg-stone-800 border border-stone-700 rounded-xl text-white text-sm focus:outline-hidden focus:border-[#C08D7F] placeholder-stone-500 transition duration-200"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Phone className="h-3 w-3 text-[#C08D7F]" /> Telefone (Whatsapp)
                  </label>
                  <input
                    id="booking-input-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="w-full px-4 py-3 bg-stone-800 border border-stone-700 rounded-xl text-white text-sm focus:outline-hidden focus:border-[#C08D7F] placeholder-stone-500 transition duration-200"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-stone-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Mail className="h-3 w-3 text-[#C08D7F]" /> Endereço de E-mail
                  </label>
                  <input
                    id="booking-input-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@exemplo.com"
                    className="w-full px-4 py-3 bg-stone-800 border border-stone-700 rounded-xl text-white text-sm focus:outline-hidden focus:border-[#C08D7F] placeholder-stone-500 transition duration-200"
                  />
                </div>

                <button
                  id="booking-confirm-submit-btn"
                  type="submit"
                  className="w-full mt-4 py-4 bg-[#C08D7F] hover:bg-[#b07d70] text-white rounded-xl text-sm font-semibold transition duration-200 shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  Confirmar Agendamento R$ {selectedService.price.toFixed(2)}
                </button>
              </form>
            </div>
          ) : (
            <div className="bg-stone-50 text-stone-500 rounded-2xl p-8 border border-dashed border-stone-300 text-center space-y-4 flex flex-col justify-center items-center h-full min-h-[300px]">
              <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center shadow-xs text-[#C08D7F] border border-stone-100">
                <Clock className="h-5 w-5" />
              </div>
              <div className="space-y-1 max-w-[200px]">
                <p className="font-semibold text-stone-800 text-sm">Reserva de Horário</p>
                <p className="text-[11px] text-stone-400 leading-relaxed">Selecione um horário disponível ao lado para abrir o checkout de reserva.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
