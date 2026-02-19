import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Upload, X } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { provinces } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

const Adhesion = () => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [cardPreview, setCardPreview] = useState<string | null>(null);

  const handleCardUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setCardPreview(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const phone = formData.get("phone") as string;
    const email = formData.get("email") as string;
    const nip = formData.get("nip") as string;

    if (!/^[+]?\d{8,15}$/.test(phone.replace(/\s/g, ""))) {
      toast({ title: "Erreur", description: "Numéro de téléphone invalide", variant: "destructive" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast({ title: "Erreur", description: "Adresse email invalide", variant: "destructive" });
      return;
    }
    if (nip.length < 5) {
      toast({ title: "Erreur", description: "Le NIP doit contenir au moins 5 caractères", variant: "destructive" });
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Layout>
        <section className="py-24 md:py-32">
          <div className="container">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto max-w-lg text-center">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-secondary text-primary">
                <CheckCircle size={40} />
              </div>
              <h1 className="font-display text-3xl font-bold text-foreground">Demande envoyée !</h1>
              <p className="mt-4 text-muted-foreground">
                Votre demande d'adhésion a bien été enregistrée. Vous recevrez une confirmation par email après validation par notre équipe.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">Statut : <span className="font-medium text-rpm-gold">En attente de validation</span></p>
            </motion.div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="gradient-hero py-16 md:py-24">
        <div className="container text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl font-bold text-white md:text-5xl">
            Adhérer au RPM
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mx-auto mt-4 max-w-xl text-white/80">
            Remplissez le formulaire ci-dessous pour rejoindre notre mouvement
          </motion.p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="mx-auto max-w-2xl space-y-6 rounded-2xl border bg-card p-8 shadow-lg"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="nom">Nom *</Label>
                <Input id="nom" name="nom" required placeholder="Votre nom" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="prenom">Prénom *</Label>
                <Input id="prenom" name="prenom" required placeholder="Votre prénom" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input id="email" name="email" type="email" required placeholder="email@exemple.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone *</Label>
                <Input id="phone" name="phone" required placeholder="+223 00 00 00 00" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="ville">Ville *</Label>
                <Input id="ville" name="ville" required placeholder="Votre ville" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="province">Province *</Label>
                <Select name="province" required>
                  <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                  <SelectContent>
                    {provinces.map((p) => (
                      <SelectItem key={p} value={p}>{p}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="profession">Profession *</Label>
                <Input id="profession" name="profession" required placeholder="Votre profession" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nip">NIP (Numéro d'Identification) *</Label>
                <Input id="nip" name="nip" required placeholder="Votre NIP" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="motivation">Motivation *</Label>
              <Textarea id="motivation" name="motivation" required placeholder="Pourquoi souhaitez-vous rejoindre le RPM ?" rows={4} />
            </div>

            {/* Card upload */}
            <div className="space-y-2">
              <Label>Demi-carte (photo ou scan) *</Label>
              <div className="relative flex items-center gap-4">
                <label className="flex cursor-pointer items-center gap-2 rounded-lg border-2 border-dashed border-border px-6 py-4 transition-colors hover:border-primary hover:bg-secondary/50">
                  <Upload size={20} className="text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Choisir un fichier</span>
                  <input type="file" accept="image/*,.pdf" onChange={handleCardUpload} className="hidden" required />
                </label>
                {cardPreview && (
                  <div className="relative h-20 w-20 overflow-hidden rounded-lg border">
                    <img src={cardPreview} alt="Prévisualisation" className="h-full w-full object-cover" />
                    <button type="button" onClick={() => setCardPreview(null)} className="absolute right-1 top-1 rounded-full bg-destructive p-0.5 text-destructive-foreground">
                      <X size={12} />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Optional doc */}
            <div className="space-y-2">
              <Label>Document complémentaire (optionnel)</Label>
              <label className="flex cursor-pointer items-center gap-2 rounded-lg border-2 border-dashed border-border px-6 py-4 transition-colors hover:border-primary hover:bg-secondary/50">
                <Upload size={20} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Ajouter un document</span>
                <input type="file" accept="image/*,.pdf,.doc,.docx" className="hidden" />
              </label>
            </div>

            <Button type="submit" size="lg" className="w-full text-base">
              Soumettre ma demande d'adhésion
            </Button>
          </motion.form>
        </div>
      </section>
    </Layout>
  );
};

export default Adhesion;
