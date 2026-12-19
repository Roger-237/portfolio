# Portfolio — Ntoko Roger Laurant

Portfolio de développeur, mise en page façon profil Behance, avec l'identité visuelle Emrys (couleurs, police Elmont, grain).

**En ligne** : https://roger-ntoko.vercel.app

**Stack** : Next.js 16 (App Router, pages statiques) · TypeScript · Tailwind CSS 4 · lucide-react

## Démarrage

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # vérifie que tout compile
```

## Modifier le contenu

Tout le texte du site est dans [`src/content/profile.ts`](src/content/profile.ts) : profil, bio, projets, distinctions, formation, certifications, compétences. Il suffit de modifier ce fichier.

- **Ajouter un projet** : ajouter une entrée dans `projects`. Pour l'image, placer une capture d'écran dans `public/projets/` et la référencer dans `cover` (et sa version 1200×630 du même nom, sans `-4k`, dans `public/projets/partage/`). Sans `cover`, une couverture est générée aux couleurs de la charte.
- **Texte de la bannière** : `bannerText`. Les `*mots*` entre astérisques s'affichent en orange.
- **Images** : tout est dans `public/`
  - `roger-costume.jpg` : photo de profil (aussi utilisée dans l'image d'aperçu des liens) ;
  - `projets/*-4k.jpg` : captures des applications ;
  - `projets/partage/*.jpg` : versions 1200×630 des captures pour les aperçus de liens des pages projet ;
  - `icons/` : icônes de l'application (écran d'accueil mobile, manifeste).

## Structure

| Chemin | Rôle |
| --- | --- |
| `src/app/page.tsx` | Page de profil : bannière, colonne de gauche, onglets |
| `src/app/projets/[slug]/page.tsx` | Page de chaque projet (générée au build) |
| `src/app/opengraph-image.tsx` | Image d'aperçu pour WhatsApp, LinkedIn, Facebook… |
| `src/components/` | Composants (bannière, onglets, grille de projets, formulaire de contact) |
| `src/content/profile.ts` | Tout le contenu |

Le formulaire « Me contacter » n'a pas besoin de serveur : il ouvre le message dans WhatsApp ou dans la messagerie e-mail du visiteur.

## Mise en ligne (Vercel)

Importer le dépôt GitHub sur [vercel.com/new](https://vercel.com/new), sans configuration particulière. Si le site a un nom de domaine, définir la variable d'environnement `SITE_URL` (ex. `https://roger.ga`) pour que les aperçus de liens utilisent la bonne adresse.

Le dossier `emrys.ga/` (identité visuelle et site d'exemple) reste en local et n'est pas versionné.
