# 👥 Guide des Groupes de Défis - Micro-Challenges

## 🎯 Nouvelle fonctionnalité : Groupes avec messagerie et preuves

### 📋 **Fonctionnalités ajoutées :**

1. **Groupes automatiques** pour chaque défi
2. **Messagerie en temps réel** entre participants
3. **Upload de photos de preuves** d'accomplissement
4. **Système de points bonus** pour les preuves
5. **Interface de chat moderne** avec avatars

---

## 🚀 Comment utiliser les groupes

### **1. Rejoindre un groupe**

#### **Méthode 1 : Via un défi**
1. Aller sur la page d'un défi (`/challenge/:id`)
2. Cliquer sur "Participer au défi"
3. Vous rejoignez automatiquement le groupe du défi
4. Cliquer sur "Rejoindre le groupe" pour accéder au chat

#### **Méthode 2 : Directement**
1. Aller sur `/group`
2. Voir la liste de vos groupes dans la sidebar
3. Cliquer sur un groupe pour commencer à discuter

### **2. Envoyer des messages**

1. **Messages texte** :
   - Taper votre message dans le champ de saisie
   - Appuyer sur `Entrée` ou cliquer sur "Envoyer"
   - Les messages apparaissent instantanément

2. **Messages avec preuves** :
   - Cliquer sur le bouton 📸 "Ajouter une preuve"
   - Sélectionner une image depuis votre appareil
   - Ajouter une description (optionnel)
   - Cliquer sur "Publier la preuve"

### **3. Système de récompenses**

- **Message normal** : Aucun point
- **Preuve d'accomplissement** : +10 points bonus
- **Badge photographe** 📸 : Obtenu après la première preuve
- **Participation au défi** : Points du défi + accès au groupe

---

## 💬 Interface du chat

### **Sidebar gauche - Liste des groupes**
- **Nom du défi** avec icône de catégorie
- **Nombre de participants**
- **Dernière activité** (horodatage)
- **Indicateur visuel** du groupe sélectionné

### **Zone de chat principale**
- **Header** : Nom du défi, participants, catégorie
- **Messages** : Affichage chronologique avec avatars
- **Zone de saisie** : Texte + bouton preuve

### **Types de messages**
1. **Messages texte** :
   - Bulle bleue pour vos messages
   - Bulle grise pour les autres
   - Avatar avec initiales
   - Horodatage relatif

2. **Messages de preuve** :
   - Cadre spécial avec icône 📸
   - Texte "Preuve d'accomplissement"
   - Image en grand format
   - Description personnalisée

---

## 🎮 Scénarios d'utilisation

### **Scénario 1 : Premier utilisateur**
1. S'inscrire et se connecter
2. Aller sur `/dashboard`
3. Cliquer sur un défi actif
4. Participer au défi
5. Rejoindre le groupe automatiquement
6. Envoyer un premier message de présentation

### **Scénario 2 : Partager une preuve**
1. Accomplir une action du défi (ex: repas zéro déchet)
2. Prendre une photo
3. Aller dans le groupe du défi
4. Cliquer sur 📸 "Ajouter une preuve"
5. Uploader la photo avec description
6. Recevoir 10 points bonus + badge 📸

### **Scénario 3 : Discussion collaborative**
1. Lire les messages des autres participants
2. Poser des questions ou donner des conseils
3. Réagir aux preuves partagées
4. Créer une dynamique de groupe motivante

---

## 📊 Données et persistance

### **Stockage local (localStorage)**
- `challengeGroups` : Tous les groupes et messages
- `currentUser` : Utilisateur avec points mis à jour
- `registeredUsers` : Base de données des utilisateurs

### **Données de démonstration**
- **2 groupes pré-créés** avec messages d'exemple
- **Messages de différents types** (texte et preuves)
- **Participants fictifs** avec progression

### **Simulation réaliste**
- **Délais d'upload** (1.5 secondes pour les preuves)
- **Horodatage en temps réel**
- **Scroll automatique** vers les nouveaux messages
- **Validation des fichiers** (images uniquement)

---

## 🔧 Fonctionnalités techniques

### **Upload de fichiers**
- **Formats acceptés** : Images (jpg, png, gif, etc.)
- **Validation côté client** avec messages d'erreur
- **Prévisualisation** avant publication
- **URL temporaire** générée avec `URL.createObjectURL()`

### **Interface responsive**
- **Desktop** : Sidebar + chat côte à côte
- **Mobile** : Navigation adaptée (à améliorer)
- **Scroll automatique** vers les nouveaux messages
- **États de chargement** visuels

### **Gestion d'état**
- **BehaviorSubject** pour les groupes
- **Observable** pour les mises à jour temps réel
- **Synchronisation** avec localStorage
- **Gestion d'erreurs** avec fallbacks

---

## 🎯 Points d'amélioration futurs

### **Fonctionnalités avancées**
- **Notifications** de nouveaux messages
- **Réactions** aux messages (👍, ❤️, 😮)
- **Réponses** en thread
- **Recherche** dans l'historique
- **Modération** des contenus

### **Optimisations**
- **Pagination** des messages anciens
- **Compression** des images uploadées
- **Cache** intelligent des données
- **Synchronisation** multi-onglets

### **Intégration backend**
- **WebSockets** pour le temps réel
- **API REST** pour la persistance
- **Stockage cloud** pour les images
- **Authentification** JWT

---

## ✅ **Fonctionnalités complètes disponibles**

- ✅ **Groupes automatiques** par défi
- ✅ **Chat en temps réel** simulé
- ✅ **Upload de preuves** avec photos
- ✅ **Système de points** et badges
- ✅ **Interface moderne** et responsive
- ✅ **Persistance locale** des données
- ✅ **Validation** et gestion d'erreurs
- ✅ **Intégration** avec les défis existants

**L'application dispose maintenant d'un système complet de collaboration sociale !** 🎉
