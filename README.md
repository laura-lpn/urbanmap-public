<img src="public/assets/favicon.svg" width="100">

# UrbanMap

UrbanMap est une application de cartographie interactive permettant d'explorer et d'analyser des données urbaines à Toulouse.

Le projet propose deux modes d'exploration :

Toulouse bâtie : découverte du patrimoine architectural à travers un corpus de maisons toulousaines.
Toulouse peinte : exploration du graffiti, du street-art et de leur inscription dans l'espace public toulousain.

L'objectif est de rendre accessibles des données issues de travaux de recherche universitaires et de les valoriser à travers une interface cartographique moderne et interactive.

[lien du site](https://urbanmap.lauralpn.fr)

---

## Fonctionnalités

1. Exploration des maisons toulousaines

    - Visualisation des maisons sur une carte interactive.
    - Consultation des caractéristiques architecturales :
        - Quartier
        - Nombre de niveaux
        - Présence d'oculi
        - Type de façade
        - Éléments architecturaux remarquables
    - Filtres multicritères.
    - Statistiques et regroupements cartographiques.

2. Exploration du graffiti et du street-art
    - Cartographie des œuvres recensées dans Toulouse.
    - Consultation des informations associées :
        - Artiste
        - Année
        - Type d'œuvre
        - Quartier
        - Description
    - Galerie photographique.
    - Recherche et filtrage des œuvres.

3. Cartographie interactive
    - Affichage des données sur une carte.
    - Clustering automatique des points.
    - Filtres dynamiques.
    - Panneau de détail contextuel.
    - Navigation fluide entre les différents modes d'exploration.

4. Valorisation de données de recherche

    Le projet s'appuie sur :
      - Un mémoire consacré aux maisons toulousaines.
      - Un mémoire consacré au graffiti à Toulouse.
      - Des corpus de données géolocalisées constitués dans le cadre de travaux universitaires.

---

## Technologies utilisées

- Angular
- TypeScript
- Tailwind CSS
- Leaflet
- OpenStreetMap

---

## Installation

1. Cloner le dépôt

    ```bash
    git clone https://github.com/votre-utilisateur/urbanmap.git
    cd urbanmap
    ```

2. Installer les dépendances

    ```bash
    npm install
    ```

3. Lancer le serveur de développement

    ```bash
    ng serve
    ```

L'application sera accessible à l'adresse :

    ```bash
    http://localhost:4200
    ```

4. Build de production

    ```bash
    ng build
    ```

---

## Sources des données

### Maisons toulousaines

Corpus architectural réalisé dans le cadre d'un mémoire universitaire portant sur l'évolution et les caractéristiques de la maison toulousaine.

### Graffiti toulousain

Corpus issu d'un travail de recherche consacré au graffiti à Toulouse, étudiant son évolution entre marginalisation et institutionnalisation.

---

## Aperçu du projet

### Carte des maisons toulousaines

<img src="public/screenshots/house.png" width="40%">

### Carte du graffiti toulousain

<img src="public/screenshots/graffiti.png" width="40%">

---

## Auteure

 👩‍💻 Laura Lepannetier

Projet réalisé en collaboration avec une étudiante en architecture.

[GitHub](https://github.com/laura-lpn)