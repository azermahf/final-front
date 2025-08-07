# 🎯 Guide d'utilisation - Micro-Challenges

## 🚀 Comment tester l'application

### 1. **Démarrer l'application**
```bash
npm start
```
L'application sera accessible sur `http://localhost:4200`

### 2. **Créer un compte**
1. Aller sur la page d'accueil
2. Cliquer sur "Se connecter" ou aller directement sur `/register`
3. Remplir le formulaire d'inscription :
   - **Nom d'utilisateur** : Votre nom complet
   - **Email** : Votre adresse email (sera votre identifiant)
   - **Mot de passe** : Au moins 6 caractères
   - **Confirmer le mot de passe**
   - **Rôle** : Choisir entre Participant, Organisateur, ou Modérateur
   - **Accepter les conditions**
4. Cliquer sur "Créer mon compte"
5. Vous serez automatiquement connecté et redirigé vers le dashboard

### 3. **Se connecter**
1. Aller sur `/login`
2. Saisir votre email et mot de passe
3. Cliquer sur "Se connecter"
4. Redirection automatique vers le dashboard

### 4. **Explorer l'application**

#### 🏠 **Page d'accueil** (`/home`)
- Présentation des challenges
- Boutons pour rejoindre (redirection vers login si non connecté)

#### 📊 **Dashboard** (`/dashboard`) - *Nécessite une connexion*
- Vue d'ensemble de vos challenges
- Challenges actifs, à venir, et terminés
- Statistiques personnelles

#### 🎯 **Détail d'un challenge** (`/challenge/:id`) - *Nécessite une connexion*
- Description complète du challenge
- Bouton "Participer" qui :
  - Ajoute des points à votre compte
  - Vous donne des badges
  - Augmente le nombre de participants

#### 📅 **Calendrier** (`/calendar`) - *Nécessite une connexion*
- Interface calendrier (à développer)

#### 👥 **Groupe** (`/group`) - *Nécessite une connexion*
- Page groupe (à développer)

#### 🏆 **Récompenses** (`/rewards`) - *Nécessite une connexion*
- Système de points et badges (à développer)

## 🔧 Fonctionnalités disponibles

### ✅ **Authentification complète**
- **Inscription** avec validation des données
- **Connexion** avec vérification des identifiants
- **Déconnexion** depuis le header
- **Protection des routes** (redirection automatique vers login)
- **Persistance de session** (reste connecté après refresh)

### ✅ **Gestion des challenges**
- **5 challenges de démonstration** avec données complètes
- **Participation aux challenges** avec gain de points
- **Système de badges** automatique
- **Catégories** : Écologique, Solidaire, Créatif
- **Statuts** : En cours, À venir, Terminé

### ✅ **Interface utilisateur**
- **Design responsive** avec Tailwind CSS
- **Navigation dynamique** (affichage différent selon l'état de connexion)
- **Messages d'erreur** informatifs
- **Animations de chargement**
- **Avatar utilisateur** avec initiales

### ✅ **Données persistantes**
- **Comptes utilisateurs** sauvegardés dans localStorage
- **Mots de passe** stockés localement (non hashés pour la démo)
- **Points et badges** mis à jour en temps réel
- **Session utilisateur** maintenue entre les visites

## 🎮 Scénarios de test

### **Scénario 1 : Nouvel utilisateur**
1. Aller sur `/register`
2. Créer un compte avec email `test@example.com`
3. Vérifier la redirection vers dashboard
4. Explorer les challenges disponibles
5. Participer à un challenge et voir les points augmenter

### **Scénario 2 : Utilisateur existant**
1. Essayer de créer un compte avec le même email
2. Voir le message d'erreur "Email déjà utilisé"
3. Aller sur `/login`
4. Se connecter avec les identifiants créés
5. Vérifier que les données sont conservées

### **Scénario 3 : Navigation protégée**
1. Se déconnecter
2. Essayer d'accéder à `/dashboard`
3. Vérifier la redirection vers `/login`
4. Se reconnecter
5. Vérifier la redirection vers la page demandée

### **Scénario 4 : Gestion des erreurs**
1. Essayer de se connecter avec un email inexistant
2. Voir le message d'erreur approprié
3. Essayer de s'inscrire sans accepter les conditions
4. Voir les validations en temps réel

## 📊 Données de test

### **Challenges disponibles :**
1. **Défi zéro déchet** (En cours) - 50 points
2. **Aide aux personnes âgées** (En cours) - 75 points  
3. **Création artistique** (À venir) - 100 points
4. **Marathon de lecture** (À venir) - 80 points
5. **Jardinage urbain** (À venir) - 120 points
6. **Atelier cuisine** (Terminé) - 60 points

### **Système de points :**
- Participation à un challenge = Points du challenge
- Premier challenge = Badge 🎯
- Badge de bienvenue = 🎉

### **Rôles disponibles :**
- **Participant** : Utilisateur standard
- **Organisateur** : Peut créer des challenges (futur)
- **Modérateur** : Administration (futur)

## 🔄 Persistance des données

Toutes les données sont stockées dans le **localStorage** du navigateur :
- `currentUser` : Utilisateur connecté
- `registeredUsers` : Liste de tous les utilisateurs
- `password_[userId]` : Mots de passe (non hashés pour la démo)

**Note** : Les données sont perdues si vous videz le cache du navigateur.

---

**L'application est maintenant entièrement fonctionnelle en mode frontend !** 🎉
