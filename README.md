# RestoEnLigne · Landing page V5.3

Version de révision basée sur l’archive V5.2. Le site est statique et utilise des chemins relatifs pour fonctionner à la racine ou dans un sous-répertoire GitHub Pages.

## Prévisualiser

Extrayez l’archive et servez son contenu avec un serveur statique. Par exemple, lancez `python3 -m http.server 8000` dans le dossier extrait, puis ouvrez `http://localhost:8000/`. La racine redirige vers le français. Les pages de services se trouvent sous `fr/` et `en/`. Le tableur et les fichiers JSON fournis avec la V5 sont conservés comme références éditoriales. Les textes affichés sont dans le HTML.

## Relier les formulaires et le calendrier

Dans `assets/site-config.js` :

- `bookingUrl` est le lien public Microsoft Bookings. Ajoutez `bookingEmbedUrl` si Microsoft fournit une URL intégrable. Le lien public demeure visible quand le calendrier s’ouvre.
- `leadEndpoint` est une URL HTTPS publique qui accepte un POST JSON avec les clés `language`, `first`, `email`, `restaurant`, `phone`, `need` et `message`. Le service doit valider les entrées, accepter l’origine du site si elle est différente et retourner un statut 2xx uniquement après avoir accepté la demande. Gardez les clés du CRM côté serveur.
- Sans point de collecte, le formulaire permet de copier la demande et d’ouvrir la page de contact officielle. Le calendrier propose alors de passer par le formulaire avec le sujet « Demander un appel de 15 minutes ».

## Mise en ligne

- Validez le nombre de restaurants répertoriés auprès de REL. Le chiffre de 26 000+ provient de la V5.2 et de l’audit. La métrique de visiteurs quotidiens est omise en attendant une définition.
- Les prix mensuels et annuels correspondent aux tarifs communiqués. Le prix de Le Tout Garni est sur devis. Confirmez les tarifs, le contenu de l’accompagnement annuel et les niveaux de soutien avant publication.
- Faites valider les parcours de réservation et d’envoi avec les intégrations réelles. Les exemples de fiche, de site et d’emploi ouvrent des pages publiques. Vérifiez périodiquement que l’offre d’emploi est encore disponible.
- Gardez `noindex` pour la révision. Au lancement, retirez les directives `noindex` et renseignez les URL absolues définitives des balises `canonical` et `hreflang` pour chaque page.
- Pour GitHub Pages, copiez `index.html`, `assets/`, `fr/` et `en/` à la racine de la source de publication. L’archive n’inclut aucun état de dépôt ni identifiant de déploiement.


## Version 5.4 (22 November 2026)

- Homepage rewritten (Québec positioning, Spotlight story, three benefits, visual client references, multi-site headline).
- Shared six-service micro-page template in FR and EN, each with three customer benefits; distinctive image placeholders except creator pilot image.
- Pricing table headings are now price-free; separate pricing strip retained. Rates are indicative and should be approved by REL.
- Brand palette from official outline: violet `#652D90`, orange `#F05A28`; licensed Sofia Pro Soft is not bundled.
- Popup and visible contact forms now collect first name, last name, restaurant name, location, phone, email and objective.
- IMPORTANT: `assets/site-config.js` still has blank `leadEndpoint`, `bookingUrl` and `bookingEmbedUrl`. Until configured, the form COPIES a request rather than sending it; the calendar shows a fallback. Do not claim live submissions or appointment booking.
- Client photography, logos and approved testimonial quotations remain labelled placeholders. Replace before final launch.
- Spotlight image for Derik and creator-pilot image currently reference verified external HTTPS image URLs; check permission and hosting sustainability before production.
- GitHub Pages: main branch, `/ (root)`; public French URL `https://chantastic514.github.io/REL-LP/fr/`.


## V5.4.2 — mise en scène et SEO

- Spotlight : visuel immersif pleine largeur, photo de Derik en arrière-plan et CTA sur panneau contrasté.
- Restaurants : trois cartes de présentation éditoriales, avec emplacements explicites pour de vraies photos/logos/témoignages. Aucun témoignage fictif.
- Six micro-pages FR/EN : grands titres, univers visuel propre à chaque service, trois bénéfices et blocs CTA harmonisés.
- Balises `title`, `og:title` et H1 alignées avec l’intention exprimée dans le menu Produits & Services (formulation naturelle plutôt que répétition forcée).
- Cache : liens CSS/JS versionnés `?v=5.4.2`.
- Les emplacements photographiques doivent être remplacés par de vraies images autorisées avant publication définitive. Les formulaires nécessitent toujours une intégration de destination CRM.


## V5.4.3 — UX / visual refresh
- Removed all visible comparison prices; only the home hero mentions plans from $29/month.
- Product pages FR/EN share an additional SaaS-style illustrated mockup section; these are deliberately labeled illustrative placeholders, not real screenshots.
- Updated service images/placeholders, responsive sections and cache-busting version strings.
- Important: for true form submission, configure `window.REL_SITE.leadEndpoint` in `assets/site-config.js` with an HTTPS endpoint owned by RestoEnLigne. Until configured, the button honestly reads Prepare my request / Préparer ma demande and copies the request instead of claiming it was sent. Likewise configure `bookingUrl` or `bookingEmbedUrl` to enable real call booking.
- Do not publish testimonial quotes or customer logos without approval.


## V5.4.4 — Price-free plan comparison and CTA consistency
- All displayed prices removed from plan/comparison sections; only the main hero retains “29 $/mois” / “$29/month”. Spotlight still described as free.
- Removed numeric fee percentages from visible pages, including FR/EN micro-page FAQ and structured FAQ data. General language still notes possible service and setup fees. Detailed terms must be disclosed before any purchase or agreement.
- Every FR/EN page now uses “Contactez-nous” / “Contact us” in the top-right navigation and at the bottom of both forms (including popup). Hero CTA labels remain specific to their services.
- IMPORTANT: no lead receiver is configured. Pressing the contact form button COPIES the request; it does not send anything. The page explicitly says to complete submission using RestoEnLigne's official form. To enable genuine one-click submission, set leadEndpoint in assets/site-config.js to a functioning authorized HTTPS endpoint.
- HTML CSS/JS assets use ?v=5.4.4 to reduce stale-cache issues.


## V5.4.5 — comparateur

- Quatre colonnes : Spotlight, Essentiel, Visibilité, Le Tout Garni / All Dressed.
- Pages promotionnelles comprises dès Essentiel.
- Commandes en ligne disponibles en solution autonome; intégrées au forfait Le Tout Garni / All Dressed.
- Colonne Performance retirée, sans suppression de la micro-page Commandes en ligne.
- Aucun prix affiché dans le comparateur. L’offre de départ à 29 $/mois demeure dans le hero.
- Déploiement : téléverser le contenu des dossiers à la racine de la branche main du dépôt REL-LP.


## V5.4.6 — Hero price positioning
Moved the starting-price reference into the hero subtitle on FR/EN homepages; removed the separate price label beneath the hero actions.


## V5.4.7 — Hero clarification
- FR/EN home hero headlines now explain concrete results: guests, hiring and online orders.
- Hero subtitles state the website/visibility/job-posting services and preserve starting monthly price.
- Hero primary CTA standardized to Contactez-nous / Contact us.
- Removed redundant origin subtitle below the Québec restaurateur-led positioning.


## V5.4.8 — hero marketing

- Hero FR : « Vous gérez votre restaurant. On vous aide à le faire grandir. » ; sous-titre axé sur visibilité, recrutement, création de site et ventes en ligne.
- Hero EN : « You run your restaurant. We help it grow. » ; équivalent anglais du sous-titre.
- Mention « À partir de 29 $/mois » conservée à la fin du sous-titre uniquement.
- CTA « Contactez-nous / Contact us » inchangé ; libellé supérieur modifié pour supprimer la répétition avec la section historique.


## V5.4.9 — creator image and standalone ordering
- Hero image on food creator micro-pages FR and EN uses the official pilot visual `https://restoenligne.com/content/images/pilot/creator-hero.jpg` (already present in V5.4.8). Remote hosting and use authorization should be checked before public launch.
- Added a new distinctive visual section on ordering pages FR and EN: already have a website? Keep it and add a link to an independent ordering page. Includes a clearly marked image placeholder; replace it with an approved product screenshot.
- Products & Services navigation stays intentionally concise (service names only) and details live on the corresponding micro-pages; no extra redundant product cards were added to the homepage.
- Québec business section updated to 'Créé par des restaurateurs, pour les restaurateurs.' with matching English copy.
- All other sections and the unconfigured CRM/booking integrations remain unchanged.


## V5.4.10 — Creator hero image
- Photo créateurs fournie : `assets/creator-hero.jpg` (copie locale, plus de dépendance à l’URL externe).
- Les pages `fr/influenceurs-food-restaurant/` et `en/restaurant-food-creators/` utilisent `../../assets/creator-hero.jpg`.
- Téléverser le contenu du ZIP à la racine de `REL-LP` sur `main`.
