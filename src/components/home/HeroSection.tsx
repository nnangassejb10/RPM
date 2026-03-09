import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoRpm from "@/assets/logo-rpm.png";
import heroImage from "@/assets/RPM.jpg";

const HeroSection = () => {
  return (
    <section 
      className="relative overflow-hidden py-20 md:py-32 lg:py-40"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat",
        WebkitBackgroundAttachment: "fixed",
      }}
    >
      {/* Overlay avec dégradé pour la lisibilité */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/50" />
      
      {/* Effet 3D subtil */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            whileHover={{ scale: 1.05, filter: "drop-shadow(0 20px 40px rgba(255,255,255,0.3))" }}
            className="mb-8 flex justify-center"
          >
            <img
              src={logoRpm}
              alt="Logo RPM - Rassemblement pour la Patrie et la Modernité"
              className="h-24 w-24 object-contain drop-shadow-2xl md:h-32 md:w-32 transition-transform duration-300"
              loading="lazy"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="font-display text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl drop-shadow-lg"
            style={{
              textShadow: "0 10px 30px rgba(0,0,0,0.5)",
            }}
          >
            Rassemblement pour la Patrie et la Modernité
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/95 md:text-xl drop-shadow-md"
            style={{
              textShadow: "0 4px 15px rgba(0,0,0,0.4)",
            }}
          >
            Démocratie · Développement · Équité   — Ensemble bâtissons l'avenir de notre nation
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <motion.div
              whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="w-full sm:w-auto"
            >
              <Button asChild size="lg" className="w-full bg-white text-primary hover:bg-white/90 shadow-xl text-base px-8 transition-all duration-300">
                <Link to="/adhesion">
                  Rejoignez-nous <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(255,255,255,0.2)" }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="w-full sm:w-auto"
            >
              <Button asChild variant="outline" size="lg" className="w-full border-white/40 text-white hover:bg-white/10 text-base px-8 transition-all duration-300">
                <Link to="/historique">Découvrir le parti</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
