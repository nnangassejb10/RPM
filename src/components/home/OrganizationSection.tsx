import { motion } from "framer-motion";
import { Quote, Network, Heart, Eye, BookOpen } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { organizationSlides } from "@/data/mockData";

const iconMap: Record<string, React.ElementType> = { Quote, Network, Heart, Eye, BookOpen };

const OrganizationSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Notre <span className="text-gradient">Organisation</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Découvrez la structure, les valeurs et la vision qui animent notre parti
          </p>
        </motion.div>

        <Carousel opts={{ align: "start", loop: true }} className="mx-auto max-w-5xl">
          <CarouselContent className="-ml-4">
            {organizationSlides.map((slide, i) => {
              const Icon = iconMap[slide.icon] || Quote;
              return (
                <CarouselItem key={i} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group flex h-full flex-col rounded-2xl border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon size={24} />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{slide.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{slide.description}</p>
                  </motion.div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="-left-4 md:-left-12" />
          <CarouselNext className="-right-4 md:-right-12" />
        </Carousel>
      </div>
    </section>
  );
};

export default OrganizationSection;
