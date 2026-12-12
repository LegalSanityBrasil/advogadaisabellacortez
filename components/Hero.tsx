"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CalendarCheck, MessageCircle, Check, Scale } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/constants";

const TRUST_ITEMS = [
  "Atendimento personalizado",
  "Atendimento online em todo o Brasil",
  "Transparência",
  "Segurança jurídica",
];

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950" />
        <div className="absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute bottom-0 -left-40 w-[420px] h-[420px] rounded-full bg-navy-500/20 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      </div>
      <div className="container-xl relative grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center pt-36 pb-20 md:pt-44 md:pb-28">
        <div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex items-center gap-4 mb-8">
            <Image src="/logo-round.webp" alt="Monograma Isabella Cortez Advocacia" width={58} height={58} className="rounded-full" priority />
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] text-gold-light">
              <Scale size={14} /> OAB/SP 525.315
            </span>
          </motion.div>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 }} className="eyebrow text-gold mb-6">
            Trabalhista e Previdenciário
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="font-display leading-[1.02] text-5xl sm:text-6xl lg:text-[4.4rem]">
            Aposentadorias e benefícios do INSS,{" "}
            <span className="italic gold-text">com estratégia</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="text-lg text-white/70 max-w-lg mt-7 mb-10 leading-relaxed">
            Advocacia previdenciária, trabalhista e empresarial com atendimento humanizado para pessoas e empresas — online, de onde você estiver.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 mb-12">
            <a href={buildWhatsAppLink("Olá, Dra. Isabella. Gostaria de agendar um atendimento.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold text-navy-950 text-sm font-semibold px-7 py-4 hover:bg-gold-light hover:-translate-y-0.5 transition-all shadow-[0_16px_40px_-12px_rgba(201,168,106,0.55)]">
              <CalendarCheck size={17} /> Agendar atendimento
            </a>
            <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center justify-center gap-2 rounded-full text-white text-sm font-medium px-7 py-4 hover:border-gold/60 hover:-translate-y-0.5 transition-all">
              <MessageCircle size={17} /> Falar pelo WhatsApp
            </a>
          </motion.div>
          <motion.ul initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.5 } } }} className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 max-w-lg">
            {TRUST_ITEMS.map((item) => (
              <motion.li key={item} variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0 } }} className="flex items-center gap-2 text-sm text-white/75">
                <Check size={15} className="text-gold shrink-0" /> {item}
              </motion.li>
            ))}
          </motion.ul>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }} className="relative mx-auto lg:mx-0 lg:justify-self-end">
          <div className="absolute -inset-4 border border-gold/40 rounded-[2rem] rotate-2" />
          <div className="relative w-[300px] h-[400px] sm:w-[370px] sm:h-[490px] rounded-[1.75rem] overflow-hidden shadow-soft bg-navy-900 ring-1 ring-gold/30">
            <Image src="/foto-hero.jpg" alt="Dra. Isabella Cortez, advogada previdenciária e trabalhista — OAB/SP 525.315" fill sizes="(min-width: 640px) 370px, 300px" className="object-cover" style={{ objectPosition: "50% 15%" }} priority />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-navy-950/95 via-navy-950/40 to-transparent">
              <p className="text-white font-display italic text-xl">Dra. Isabella Cortez</p>
              <p className="text-gold-light text-xs tracking-[0.2em] uppercase mt-1">OAB/SP 525.315</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
