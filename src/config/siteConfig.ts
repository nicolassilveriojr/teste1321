/**
 * AURA NAILS - CONFIGURAÇÃO GERAL DO SITE PARA DESENVOLVEDORES (DEV CONFIG)
 * 
 * Se você é o programador do site, você pode alterar qualquer valor padrão abaixo 
 * (Cores primárias, secundárias, fotos de capa, foto de perfil da Brenda, textos, 
 * número de WhatsApp, link do Instagram e avaliações iniciais) para efetuar qualquer 
 * alteração imediata em todo o sistema.
 * 
 * Brenda Cavalcante também consegue alterar tudo isso VISUALMENTE através da área logada,
 * onde as alterações dela serão salvas no cache do navegador (localStorage).
 */

import { SiteBranding, ClientReview } from '../types';

// 1. CONFIGURAÇÕES VISUAIS E DE MARCA DO SITE (BRANDING)
export const DEFAULT_BRANDING: SiteBranding = {
  // Configurações Textuais principais
  studioName: "AURA",
  studioSubtitle: "Nail Studio",
  designerName: "Fabiana Aparecida",
  
  // Biografias e Textos de Introdução
  shortBioIntro: "Especializada em alongamentos de Fibra de Vidro Premium e Nail Art de alta costura com alta durabilidade e acabamento ultrafino natural.",
  biography: "Com mais de 5 anos de atuação profissional e centenas de clientes satisfeitas, sou obcecada por detalhes, anatomia e cuidados profundos com a unha. Meu laboratório de beleza emprega apenas materiais certificados, géis hipoalergênicos e ferramentas de altíssimo padrão estéril. Além dos atendimentos em estúdio, hoje ministro mentorias digitais para profissionais iniciantes que buscam atingir o faturamento dos sonhos dominando a fibra de vidro sem complicações ou segredismos.",
  
  // Contatos de Atendimento do Estúdio
  whatsappNumber: "5543999013541", // Altere aqui o número padrão (DDI 55 + DDD 43 + Número 999013541)
  instagramHandle: "auranails_fabiana", // Altere aqui o usuário do instagram oficial
  
  // Links de Fotos (A Fabiana pode alterar colando novos links na Área da Profissional)
  profilePhoto: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
  heroImage: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800",
  aboutImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
  
  // Paleta de Cores Dinâmicas em Hexadecimal (Suporta qualquer cor HEX!)
  primaryColor: "#C08D7F",   // Rosa Ouro / Rose Gold elegante principal
  secondaryColor: "#E4CBC3", // Rosa Pele secundário sutil
  darkBgColor: "#1C1917",    // Preto Stone 900 fosco profissional para menus, cabeçalho e rodapé
  adminPin: "963852",
  adminEmail: "fabianaaparecidasilverio1234@gmail.com",
  recoveryCode: "AURARECOVER99",
};

// 2. DEPOIMENTOS / FEEDBACKS INICIAIS EXIBIDOS NA PÁGINA INICIAL
// Deixado totalmente limpo/vazio para o estúdio iniciar do completo zero
export const INITIAL_REVIEWS: ClientReview[] = [];
