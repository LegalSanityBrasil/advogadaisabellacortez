import Image from "next/image";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white/50 py-14 border-t border-white/5">
      <div className="container-xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <span className="flex items-center gap-4"><Image src="/logo-round.webp" alt="Isabella Cortez Advocacia" width={76} height={76} className="rounded-full" /><span className="leading-none text-left"><span className="block font-display text-3xl text-white">Isabella Cortez</span><span className="block text-[0.65rem] uppercase tracking-[0.4em] text-gold mt-2">Advocacia</span><span className="block text-[0.6rem] uppercase tracking-[0.2em] text-white/50 mt-2">Empresarial · Trabalhista · Previdenciária</span></span></span>
          <p className="text-xs text-center md:text-left max-w-xs">
            Soluções Jurídicas para Pessoas e Empresas
            <br />
            <span className="text-gold-light/80">OAB/SP 525.315</span>
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="hover:text-gold-light transition-colors"
          >
            <MessageCircle size={19} />
          </a>
          <a
            href="https://instagram.com/advogadaisabellacortez"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:text-gold-light transition-colors"
          >
            <Instagram size={19} />
          </a>
          <a
            href="mailto:isabellacortez@legalsanitybrasil.com.br"
            aria-label="E-mail"
            className="hover:text-gold-light transition-colors"
          >
            <Mail size={19} />
          </a>
        </div>

        <div className="text-xs text-center md:text-right space-y-2">
          <p>
            WhatsApp comercial:{" "}
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-light/80 hover:text-gold-light transition-colors"
            >
              (16) 99263-1754
            </a>
          </p>
          <p>
            Também atua com consultoria sanitária na{" "}
            <a
              href="https://www.legalsanitybrasil.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-light transition-colors underline underline-offset-2"
            >
              Legal Sanity Brasil
            </a>
            .
          </p>
          <p>
            © {year} Isabella Cortez Advocacia.
            <br className="hidden md:block" /> Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
