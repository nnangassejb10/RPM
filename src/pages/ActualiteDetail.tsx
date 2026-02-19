import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Share2 } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { newsArticles } from "@/data/mockData";

const ActualiteDetail = () => {
  const { id } = useParams();
  const article = newsArticles.find((a) => a.id === id);

  if (!article) {
    return (
      <Layout>
        <div className="container py-24 text-center">
          <h1 className="font-display text-2xl font-bold">Article non trouvé</h1>
          <Button asChild variant="outline" className="mt-4">
            <Link to="/actualites"><ArrowLeft className="mr-2 h-4 w-4" /> Retour</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="gradient-hero py-16 md:py-20">
        <div className="container">
          <Button asChild variant="ghost" className="mb-6 text-white/80 hover:text-white hover:bg-white/10">
            <Link to="/actualites"><ArrowLeft className="mr-2 h-4 w-4" /> Actualités</Link>
          </Button>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-sm text-white">{article.category}</span>
            <h1 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">{article.title}</h1>
            <div className="mt-4 flex items-center gap-4 text-sm text-white/70">
              <span className="flex items-center gap-1"><Calendar size={14} />{new Date(article.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 aspect-video overflow-hidden rounded-2xl bg-secondary/50">
              <img src={article.image} alt={article.title} className="h-full w-full object-cover" />
            </div>
            <div className="prose prose-lg max-w-none text-foreground">
              <p>{article.excerpt}</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
              <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
            </div>
            <div className="mt-8 flex items-center justify-between border-t pt-6">
              <Button asChild variant="outline">
                <Link to="/actualites"><ArrowLeft className="mr-2 h-4 w-4" /> Retour</Link>
              </Button>
              <Button variant="outline" size="sm"><Share2 className="mr-2 h-4 w-4" /> Partager</Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ActualiteDetail;
