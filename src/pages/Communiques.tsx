import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Download, Search } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { communiques } from "@/data/mockData";

const categories = ["Tous", ...Array.from(new Set(communiques.map((c) => c.category)))];

const Communiques = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tous");

  const filtered = communiques.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === "Tous" || c.category === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <Layout>
      <section className="gradient-hero py-16 md:py-24">
        <div className="container text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl font-bold text-white md:text-5xl">
            Communiqués du Parti
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mx-auto mt-4 max-w-xl text-white/80">
            Retrouvez les déclarations et prises de position officielles du RPM
          </motion.p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container">
          {/* Filters */}
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative max-w-sm flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Rechercher..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    activeCategory === cat ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* List */}
          <div className="space-y-4">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group flex flex-col gap-4 rounded-2xl border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-md md:flex-row md:items-center md:justify-between"
              >
                <div className="flex-1">
                  <span className="mb-2 inline-block rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                    {item.category}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.excerpt}</p>
                  <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar size={12} />
                    {new Date(item.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                  </div>
                </div>
                <Button variant="outline" size="sm" className="shrink-0">
                  <Download className="mr-2 h-4 w-4" /> PDF
                </Button>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="py-12 text-center text-muted-foreground">Aucun communiqué trouvé.</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Communiques;
