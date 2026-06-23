# AI Visual Explanation Engine

## Vision

Créer un moteur capable de transformer n'importe quel concept, processus, documentation ou système complexe en une vidéo explicative visuelle de haute qualité.

L'objectif n'est pas de concurrencer Sora, Runway ou les générateurs vidéo généralistes.

L'objectif est de répondre à une question simple :

> Comment transformer automatiquement un sujet complexe en une explication visuelle claire et éditable ?

---

# Le problème

Les outils actuels génèrent des vidéos.

Ils ne comprennent pas réellement le sujet.

Ils produisent souvent :

* des vidéos génériques
* des animations peu pertinentes
* des explications superficielles
* des vidéos difficiles à modifier

Nous voulons construire un moteur qui :

1. Comprend le sujet
2. Comprend les relations importantes
3. Choisit la meilleure manière de l'expliquer
4. Génère une vidéo éditable

---

# Positionnement

Nous ne construisons pas :

* un générateur vidéo IA
* un concurrent de Runway
* un concurrent de Sora

Nous construisons :

> Un moteur d'explication visuelle.

---

# Architecture

## Input

L'utilisateur fournit :

* un sujet
* un texte
* une documentation
* un PDF
* un article
* une procédure métier

Exemples :

* How Uber Works
* How Stripe Works
* How MCP Works
* How SAP MRP Works
* How Customs Auditing Works

---

## Étape 1 - Concept Mapper

Objectif :

Comprendre le sujet.

Le moteur extrait :

* les entités
* les acteurs
* les actions
* les relations
* les dépendances
* l'idée principale

Exemple Uber :

* Rider
* Driver
* Uber
* Payment
* Rating

Relations :

* Rider requests ride
* Uber matches driver
* Driver completes trip
* Rider pays and rates

Cette couche est la plus importante du système.

---

## Étape 2 - Visual Planner

Objectif :

Déterminer la meilleure stratégie d'explication.

Exemples de catégories :

* User Journey
* Marketplace
* Process Flow
* System Architecture
* Financial Flow
* Data Flow
* Comparison
* Timeline

Exemple :

Uber :

* User Journey
* Marketplace

MCP :

* System Architecture
* Tool Flow

SAP MRP :

* Process Flow
* Dependency Network

---

## Étape 3 - Scene Selector

Objectif :

Sélectionner les meilleures scènes.

Le moteur choisit parmi une bibliothèque de scènes réutilisables.

Exemples :

* Title Scene
* Route Scene
* Marketplace Scene
* Architecture Scene
* Timeline Scene
* Comparison Scene
* Value Proposition Scene

---

## Étape 4 - Prop Generator

Objectif :

Remplir automatiquement les scènes.

Exemple :

Route Scene

* title
* labels
* route
* icons
* colors
* animation style

---

## Étape 5 - Remotion Renderer

Objectif :

Générer la vidéo finale.

Le moteur produit :

* vidéo
* storyboard
* configuration éditable

---

# Bibliothèque visuelle

La vraie valeur du produit n'est pas l'IA.

La vraie valeur est la bibliothèque de composants visuels.

Exemples :

## Motion Components

* Route Animation
* Connection Network
* Card Stack
* Flow Arrows
* Floating Icons
* KPI Counter
* Timeline
* Camera Controller
* Background Systems

---

## Scenes

Les scènes sont composées de plusieurs composants.

Exemples :

### Marketplace Scene

Combine :

* Network
* Connections
* Matching
* Cards
* Text

### Route Scene

Combine :

* Map
* Route
* Vehicle
* Camera Movement
* Text

### Architecture Scene

Combine :

* Services
* Databases
* APIs
* Data Flow
* Labels

---

# Variants

Pour éviter de générer toujours la même vidéo :

Chaque scène possède plusieurs variantes.

Exemple :

Route Scene

* City Map
* Minimal Route
* Logistics Route
* Mobile App Route
* Premium Route

Marketplace Scene

* Network Style
* Card Style
* Platform Style
* Economic Loop Style

Le moteur choisit automatiquement la meilleure variante.

---

# Différenciation

Le principal différenciateur n'est pas la vidéo.

Le principal différenciateur est :

> La compréhension du sujet.

Le système doit comprendre :

* qui agit
* qui échange quoi
* dans quel ordre
* pourquoi

Puis choisir automatiquement la meilleure représentation visuelle.

---

# Édition utilisateur

L'utilisateur ne doit jamais voir :

* concept graph
* storyboard graph
* scene graph

Ces éléments restent internes.

L'expérience utilisateur doit rester simple.

---

## Workflow utilisateur

Sujet

↓

Vidéo générée

↓

Modifier ce que je n'aime pas

↓

Exporter

---

## Modifications possibles

Modifier :

* le texte
* les couleurs
* le rythme
* les transitions
* les icônes
* la durée
* les scènes

---

## Fonction clé

L'utilisateur doit pouvoir dire :

* Regenerate this scene
* Make it more premium
* Make it faster
* Reduce the text
* Use a different style
* Replace this scene

Sans regénérer toute la vidéo.

---

# Vision long terme

Input

↓

Concept Understanding

↓

Visual Strategy

↓

Storyboard

↓

Editable Video

↓

Remotion Project

L'objectif final est de créer le premier moteur capable de transformer automatiquement des concepts complexes en explications visuelles de qualité professionnelle tout en restant entièrement éditables.
