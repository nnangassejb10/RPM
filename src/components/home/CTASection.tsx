import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl overflow-hidden rounded-3xl gradient-hero p-10 text-center shadow-2xl md:p-16"
        >
          <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
            Rejoignez le mouvement
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/80 md:text-lg">
            Devenez membre du RPM et participez activement à la construction de l'avenir de notre nation.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 bg-white text-primary hover:bg-white/90 shadow-lg text-base px-10"
          >
            <Link to="/adhesion">
              Adhérer maintenant <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
