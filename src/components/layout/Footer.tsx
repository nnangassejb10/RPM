import { Link } from "react-router-dom";
import { Facebook, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import logoRpm from "@/assets/logo-rpm.png";

const Footer = () => {
  return (
    <footer className="border-t bg-accent text-accent-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={logoRpm} alt="Logo RPM" className="h-12 w-12 object-contain brightness-0 invert" />
              <div>
                <h3 className="font-display text-xl font-bold">RPM</h3>
                <p className="text-xs opacity-80">Rassemblement pour le Mali</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed opacity-80">
              Unité, Justice, Progrès — Ensemble pour bâtir l'avenir de notre nation.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Accueil", path: "/" },
                { label: "Historique", path: "/historique" },
                { label: "Communiqués", path: "/communiques" },
                { label: "Actualités", path: "/actualites" },
                { label: "Adhérer", path: "/adhesion" },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="opacity-80 transition-opacity hover:opacity-100">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 opacity-80">
                <MapPin size={14} /> Bamako, Mali
              </li>
              <li className="flex items-center gap-2 opacity-80">
                <Phone size={14} /> +223 00 00 00 00
              </li>
              <li className="flex items-center gap-2 opacity-80">
                <Mail size={14} /> contact@rpm-mali.org
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider">Réseaux sociaux</h4>
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: "Facebook" },
                { icon: Twitter, label: "Twitter" },
                { icon: Youtube, label: "YouTube" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 transition-colors hover:bg-background/20"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-background/10 pt-6 text-center text-xs opacity-60">
          <p>© {new Date().getFullYear()} RPM — Rassemblement pour le Mali. Tous droits réservés.</p>
          <p className="mt-1">Mentions légales · Politique de confidentialité</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
