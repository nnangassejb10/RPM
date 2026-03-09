import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoRpm from "@/assets/logo-rpm.png";

const navLinks = [
  { label: "Accueil", path: "/" },
  { label: "Historique", path: "/historique" },
  { label: "Communiqués", path: "/communiques" },
  { label: "Actualités", path: "/actualites" },
  { label: "Adhérer", path: "/adhesion" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoRpm} alt="Logo RPM" className="h-10 w-10 object-contain md:h-12 md:w-12" />
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold leading-tight text-foreground md:text-xl">Rassemblement pour la Patrie et la Modernité</span>
            <span className="hidden text-[10px] leading-tight text-muted-foreground md:block">Démocratie · Développement · Équité   — Ensemble bâtissons l'avenir de notre nation</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary hover:text-primary ${
                location.pathname === link.path
                  ? "bg-secondary text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="ml-4">
            <Link to="/adhesion">Rejoignez-nous</Link>
          </Button>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-foreground md:hidden"
          aria-label="Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="border-t bg-background md:hidden">
          <nav className="container flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? "bg-secondary text-primary"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="mt-2">
              <Link to="/adhesion" onClick={() => setMobileOpen(false)}>Rejoignez-nous</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
