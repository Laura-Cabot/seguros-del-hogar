import { Linkedin, Mail } from "lucide-react";
import { FaXTwitter, FaInstagram } from "react-icons/fa6";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-cyan-800/40 bg-gradient-to-b from-[#0a1118]/90 to-[#0b1f26]/90 backdrop-blur-sm py-12 px-4 sm:px-6 lg:px-8 mt-20 text-center overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10">
        <h3 className="text-xl font-semibold text-cyan-400 mb-2 tracking-wide">
          Seguros del Hogar
        </h3>
        <p className="text-sm text-muted-foreground mb-6">
          Protegiendo lo que más importa, con tecnología y confianza.
        </p>

        <div className="h-px w-32 mx-auto mb-6 bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent" />

        <div className="flex justify-center gap-6 mb-8">
          {[
            { href: "#", icon: FaXTwitter, label: "X (Twitter)" },
            { href: "#", icon: FaInstagram, label: "Instagram" },
            { href: "#", icon: Linkedin, label: "LinkedIn" },
            { href: "#", icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="p-2 rounded-full border border-white/10 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all duration-300 hover:scale-110"
            >
              <Icon className="text-white/80 hover:text-cyan-400 transition-colors duration-300" />
            </a>
          ))}
        </div>

        <p className="text-xs text-muted-foreground/80">
          © {year} Seguros del Hogar — Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};
