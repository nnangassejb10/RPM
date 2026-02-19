

# 🏛️ Site Institutionnel RPM — Plan de réalisation

## Phase 1 : Site vitrine (priorité immédiate)

### 🏠 Page d'Accueil
- **Hero immersif** avec slogan du parti, dégradés bleus et logo RPM (la colombe)
- **Chiffres clés animés** (compteurs) : adhérents, villes couvertes, provinces (9), couverture nationale
- **Section Organisation** en carousel/bande défilante (mot du président, organigramme, valeurs, vision)
- **Actualités récentes** (3-4 cartes avec données fictives)
- **Call-to-action "Adhérer"** visible et attractif
- Animations au scroll, effets hover modernes, micro-interactions

### 📜 Page Historique
- Timeline verticale élégante avec dates clés du parti
- Sections visuelles avec images placeholders
- Archives présentées de manière chronologique

### 📢 Page Communiqués
- Liste de communiqués avec filtres (date, catégorie)
- Page détail de chaque communiqué
- Bouton de téléchargement PDF (simulé pour l'instant)

### 📰 Page Actualités
- Blog avec cartes d'articles
- Catégories, barre de recherche, pagination
- Page détail d'article

### 📋 Page Adhésion (formulaire frontend)
- Formulaire complet : nom, prénom, ville, province, téléphone, email, profession, motivation, NIP
- Upload demi-carte avec prévisualisation
- Upload document complémentaire (optionnel)
- Validation des champs (email, téléphone, format NIP)
- Message de confirmation après soumission (sans backend pour l'instant)

### 🦶 Footer
- Logo RPM, navigation rapide, contact, réseaux sociaux, mentions légales, copyright

### 🎨 Design & UX
- **Palette** : blanc, bleu ciel, bleu clair, dégradés bleus, gris très clair
- Style institutionnel moderne et premium
- Responsive complet (mobile, tablette, desktop)
- Carousel performant (Embla déjà installé)
- Animations scroll et compteurs animés
- SEO optimisé (meta tags, structure sémantique)

---

## Phase 2 : Backend & Authentification (Supabase / Lovable Cloud)

### 🔐 Authentification
- Connexion admin (email/mot de passe)
- Connexion membres (email/mot de passe)
- Rôles : admin et membre

### 👤 Espace Membres
- Tableau de bord personnel
- Profil membre (consultation/modification)
- Documents internes et annonces
- Historique des demandes

### ⚙️ Back-office Admin
- Gestion des adhésions (valider / refuser les demandes)
- Gestion des actualités et communiqués (créer, modifier, supprimer)
- Gestion de l'organisation du parti (textes, images)
- Mise à jour des chiffres clés (adhérents, villes, provinces)
- Gestion des membres

### 📦 Stockage & Données
- Upload sécurisé des fichiers (demi-cartes, documents)
- Base de données pour adhésions, articles, communiqués
- Chiffrement des données sensibles (NIP)

---

## Phase 3 : Notifications & Finalisation

### ✉️ Emails
- Notification à l'admin lors d'une nouvelle adhésion
- Confirmation email à l'adhérent
- Mise en place via Resend ou service similaire

### 🔮 Préparations futures
- Architecture pensée pour : app mobile, carte interactive, système de dons, événements, multilingue

