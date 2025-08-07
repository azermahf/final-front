import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Challenge } from '../models/challenge.interface';

@Injectable({
  providedIn: 'root'
})
export class MockChallengeService {
  private challengesSubject = new BehaviorSubject<Challenge[]>([]);
  public challenges$ = this.challengesSubject.asObservable();

  private mockChallenges: Challenge[] = [
    {
      id: 1,
      title: "Défi zéro déchet d'une semaine",
      description: "Relevez le défi de réduire vos déchets au maximum pendant une semaine complète.",
      longDescription: `Ce défi vous invite à repenser votre consommation et à adopter des gestes simples mais efficaces pour réduire votre empreinte écologique.

Voici quelques idées pour vous aider :
• Utilisez une gourde réutilisable au lieu de bouteilles en plastique
• Apportez votre déjeuner dans des contenants réutilisables
• Refusez les sacs plastiques et utilisez un sac réutilisable
• Compostez vos déchets organiques
• Réparez au lieu de jeter
• Privilégiez les produits avec moins d'emballage

Partagez vos astuces, vos difficultés et vos réussites avec la communauté !`,
      category: "Écologique",
      categoryColor: "bg-green-100 text-green-700",
      categoryIcon: "🌱",
      startDate: new Date("2024-01-15"),
      endDate: new Date("2024-01-22"),
      participants: 156,
      status: "En cours",
      points: 50,
      timeLeft: "3 jours",
    },
    {
      id: 2,
      title: "Aide aux personnes âgées",
      description: "Proposez votre aide à une personne âgée de votre quartier.",
      longDescription: `Ce défi solidaire vous encourage à créer du lien social avec les personnes âgées de votre communauté.

Quelques idées d'actions :
• Faire les courses pour une personne à mobilité réduite
• Proposer une promenade ou une sortie
• Aider avec les nouvelles technologies
• Simplement passer du temps à discuter
• Proposer de l'aide pour les tâches ménagères
• Accompagner lors de rendez-vous médicaux

L'objectif est de briser l'isolement et de créer des liens intergénérationnels durables.`,
      category: "Solidaire",
      categoryColor: "bg-blue-100 text-blue-700",
      categoryIcon: "🤝",
      startDate: new Date("2024-01-10"),
      endDate: new Date("2024-01-31"),
      participants: 89,
      status: "En cours",
      points: 75,
      timeLeft: "2 semaines",
    },
    {
      id: 3,
      title: "Création artistique collaborative",
      description: "Participez à une œuvre d'art collective avec d'autres participants.",
      longDescription: `Rejoignez cette aventure créative où chaque participant contribue à une œuvre d'art collective unique.

Le projet :
• Chaque participant crée une partie de l'œuvre selon un thème donné
• Les créations sont ensuite assemblées pour former une œuvre finale
• Tous les médiums sont acceptés : dessin, peinture, photo, sculpture, numérique...
• L'œuvre finale sera exposée virtuellement et physiquement

C'est l'occasion de découvrir de nouveaux talents, de collaborer et de faire partie de quelque chose de plus grand !`,
      category: "Créatif",
      categoryColor: "bg-purple-100 text-purple-700",
      categoryIcon: "🎨",
      startDate: new Date("2024-01-20"),
      endDate: new Date("2024-02-20"),
      participants: 234,
      status: "À venir",
      points: 100,
      timeLeft: "5 jours",
    },
    {
      id: 4,
      title: "Marathon de lecture",
      description: "Lisez le plus de livres possible en un mois.",
      longDescription: `Défi littéraire pour tous les amoureux des livres !

Règles du défi :
• Lire autant de livres que possible en 30 jours
• Tous les genres sont acceptés
• Partager vos impressions et recommandations
• Créer une liste de lecture collaborative
• Organiser des discussions virtuelles sur les livres lus

Que vous soyez lecteur occasionnel ou dévoreur de livres, ce défi s'adapte à votre rythme !`,
      category: "Créatif",
      categoryColor: "bg-purple-100 text-purple-700",
      categoryIcon: "📚",
      startDate: new Date("2024-02-01"),
      endDate: new Date("2024-02-29"),
      participants: 67,
      status: "À venir",
      points: 80,
      timeLeft: "2 semaines",
    },
    {
      id: 5,
      title: "Jardinage urbain",
      description: "Créez un petit jardin dans votre espace urbain.",
      longDescription: `Transformez votre balcon, terrasse ou rebord de fenêtre en oasis verte !

Ce que vous pouvez faire :
• Planter des herbes aromatiques
• Cultiver des légumes en pots
• Créer un mini-jardin vertical
• Faire pousser des fleurs pour les pollinisateurs
• Composter vos déchets organiques
• Partager vos récoltes avec vos voisins

Documentez votre progression et inspirez d'autres citadins à verdir leur environnement !`,
      category: "Écologique",
      categoryColor: "bg-green-100 text-green-700",
      categoryIcon: "🌿",
      startDate: new Date("2024-03-01"),
      endDate: new Date("2024-05-31"),
      participants: 123,
      status: "À venir",
      points: 120,
      timeLeft: "1 mois",
    },
    {
      id: 6,
      title: "Atelier cuisine collaborative",
      description: "Organisez un atelier de cuisine avec des ingrédients locaux et de saison.",
      category: "Solidaire",
      categoryColor: "bg-pink-100 text-pink-700",
      categoryIcon: "❤️",
      startDate: new Date(2024, 1, 5),
      endDate: new Date(2024, 1, 12),
      participants: 45,
      status: "Terminé",
      points: 60,
      timeLeft: "Terminé",
    }
  ];

  constructor() {
    this.challengesSubject.next(this.mockChallenges);
  }

  getAllChallenges(): Observable<Challenge[]> {
    return of(this.mockChallenges).pipe(delay(500));
  }

  getActiveChallenges(): Observable<Challenge[]> {
    return of(this.mockChallenges.filter(c => c.status === "En cours")).pipe(delay(300));
  }

  getUpcomingChallenges(): Observable<Challenge[]> {
    return of(this.mockChallenges.filter(c => c.status === "À venir")).pipe(delay(300));
  }

  getCompletedChallenges(): Observable<Challenge[]> {
    return of(this.mockChallenges.filter(c => c.status === "Terminé")).pipe(delay(300));
  }

  getFeaturedChallenges(): Observable<Challenge[]> {
    return of(this.mockChallenges.slice(0, 3)).pipe(delay(400));
  }

  getChallengeById(id: number): Observable<Challenge | null> {
    const challenge = this.mockChallenges.find(c => c.id === id);
    return of(challenge || null).pipe(delay(200));
  }

  getChallengesByCategory(category: string): Observable<Challenge[]> {
    return of(this.mockChallenges.filter(c => c.category === category)).pipe(delay(300));
  }

  searchChallenges(query: string): Observable<Challenge[]> {
    const filtered = this.mockChallenges.filter(challenge =>
      challenge.title.toLowerCase().includes(query.toLowerCase()) ||
      challenge.description.toLowerCase().includes(query.toLowerCase())
    );
    return of(filtered).pipe(delay(200));
  }

  participateInChallenge(challengeId: number): Observable<boolean> {
    return of(true).pipe(
      delay(800),
      map(() => {
        const challenge = this.mockChallenges.find(c => c.id === challengeId);
        if (challenge) {
          challenge.participants += 1;
          this.challengesSubject.next([...this.mockChallenges]);
        }
        return true;
      })
    );
  }

  submitChallenge(challengeId: number, submission: any): Observable<boolean> {
    return of(true).pipe(delay(1000));
  }

  addComment(challengeId: number, comment: string): Observable<boolean> {
    return of(true).pipe(delay(500));
  }
}
