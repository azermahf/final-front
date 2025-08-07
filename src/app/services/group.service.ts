import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { MockAuthService } from './mock-auth.service';

export interface GroupMessage {
  id: string;
  userId: string;
  username: string;
  userAvatar?: string;
  message: string;
  timestamp: Date;
  type: 'text' | 'image' | 'proof';
  imageUrl?: string;
  challengeId?: number;
  challengeTitle?: string;
}

export interface ChallengeGroup {
  id: string;
  challengeId: number;
  challengeTitle: string;
  challengeIcon: string;
  challengeCategory: string;
  participants: number;
  messages: GroupMessage[];
  lastActivity: Date;
  isActive: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class GroupService {
  private groupsSubject = new BehaviorSubject<ChallengeGroup[]>([]);
  public groups$ = this.groupsSubject.asObservable();

  private mockGroups: ChallengeGroup[] = [
    {
      id: 'group-1',
      challengeId: 1,
      challengeTitle: "Défi zéro déchet d'une semaine",
      challengeIcon: '🌱',
      challengeCategory: 'Écologique',
      participants: 156,
      lastActivity: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      isActive: true,
      messages: [
        {
          id: 'msg-1',
          userId: 'user-1',
          username: 'Alice Martin',
          message: 'Salut tout le monde ! J\'ai commencé le défi hier. Première astuce : j\'ai remplacé mes bouteilles en plastique par une gourde en inox !',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
          type: 'text'
        },
        {
          id: 'msg-2',
          userId: 'user-2',
          username: 'Bob Dupont',
          message: 'Excellente idée Alice ! Moi j\'ai commencé par faire mes courses avec des sacs réutilisables.',
          timestamp: new Date(Date.now() - 1000 * 60 * 90), // 1.5 hours ago
          type: 'text'
        },
        {
          id: 'msg-3',
          userId: 'user-1',
          username: 'Alice Martin',
          message: 'Voici ma première preuve : mon déjeuner zéro déchet !',
          timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
          type: 'proof',
          imageUrl: 'assets/images/proof-lunch.jpg',
          challengeId: 1,
          challengeTitle: "Défi zéro déchet d'une semaine"
        }
      ]
    },
    {
      id: 'group-2',
      challengeId: 2,
      challengeTitle: "Aide aux personnes âgées",
      challengeIcon: '🤝',
      challengeCategory: 'Solidaire',
      participants: 89,
      lastActivity: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      isActive: true,
      messages: [
        {
          id: 'msg-4',
          userId: 'user-3',
          username: 'Claire Dubois',
          message: 'Bonjour ! J\'ai proposé mon aide à ma voisine de 85 ans pour faire ses courses. Elle était si reconnaissante !',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
          type: 'text'
        },
        {
          id: 'msg-5',
          userId: 'user-4',
          username: 'Marc Leroy',
          message: 'Super Claire ! Moi j\'aide mon voisin avec son ordinateur chaque semaine.',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
          type: 'text'
        }
      ]
    }
  ];

  constructor(private authService: MockAuthService) {
    this.loadGroupsFromStorage();
  }

  private loadGroupsFromStorage(): void {
    const groupsData = localStorage.getItem('challengeGroups');
    if (groupsData) {
      try {
        const groups = JSON.parse(groupsData);
        // Convertir les dates string en objets Date
        groups.forEach((group: any) => {
          group.lastActivity = new Date(group.lastActivity);
          group.messages.forEach((msg: any) => {
            msg.timestamp = new Date(msg.timestamp);
          });
        });
        this.mockGroups = groups;
      } catch (error) {
        console.error('Erreur lors du chargement des groupes:', error);
      }
    }
    this.groupsSubject.next(this.mockGroups);
  }

  private saveGroupsToStorage(): void {
    localStorage.setItem('challengeGroups', JSON.stringify(this.mockGroups));
  }

  getUserGroups(): Observable<ChallengeGroup[]> {
    return of(this.mockGroups.filter(group => group.isActive)).pipe(delay(300));
  }

  getGroupById(groupId: string): Observable<ChallengeGroup | null> {
    const group = this.mockGroups.find(g => g.id === groupId);
    return of(group || null).pipe(delay(200));
  }

  getGroupByChallengeId(challengeId: number): Observable<ChallengeGroup | null> {
    const group = this.mockGroups.find(g => g.challengeId === challengeId);
    return of(group || null).pipe(delay(200));
  }

  sendMessage(groupId: string, message: string): Observable<boolean> {
    return of(true).pipe(
      delay(500),
      map(() => {
        const group = this.mockGroups.find(g => g.id === groupId);
        const currentUser = this.authService.currentUser;
        
        if (group && currentUser) {
          const newMessage: GroupMessage = {
            id: `msg-${Date.now()}`,
            userId: currentUser.id,
            username: currentUser.username,
            message: message,
            timestamp: new Date(),
            type: 'text'
          };
          
          group.messages.push(newMessage);
          group.lastActivity = new Date();
          this.saveGroupsToStorage();
          this.groupsSubject.next([...this.mockGroups]);
          return true;
        }
        return false;
      })
    );
  }

  uploadProof(groupId: string, file: File, description: string): Observable<boolean> {
    return of(true).pipe(
      delay(1500), // Simuler l'upload
      map(() => {
        const group = this.mockGroups.find(g => g.id === groupId);
        const currentUser = this.authService.currentUser;
        
        if (group && currentUser) {
          // Simuler l'URL de l'image uploadée
          const imageUrl = URL.createObjectURL(file);
          
          const proofMessage: GroupMessage = {
            id: `proof-${Date.now()}`,
            userId: currentUser.id,
            username: currentUser.username,
            message: description || 'Preuve d\'accomplissement du défi',
            timestamp: new Date(),
            type: 'proof',
            imageUrl: imageUrl,
            challengeId: group.challengeId,
            challengeTitle: group.challengeTitle
          };
          
          group.messages.push(proofMessage);
          group.lastActivity = new Date();
          
          // Ajouter des points bonus pour la preuve
          this.authService.updateUserPoints(10);
          this.authService.addBadge('📸'); // Badge photographe
          
          this.saveGroupsToStorage();
          this.groupsSubject.next([...this.mockGroups]);
          return true;
        }
        return false;
      })
    );
  }

  joinGroup(challengeId: number): Observable<boolean> {
    return of(true).pipe(
      delay(800),
      map(() => {
        let group = this.mockGroups.find(g => g.challengeId === challengeId);
        
        if (!group) {
          // Créer un nouveau groupe pour ce challenge
          group = {
            id: `group-${challengeId}`,
            challengeId: challengeId,
            challengeTitle: `Challenge ${challengeId}`,
            challengeIcon: '🎯',
            challengeCategory: 'Général',
            participants: 1,
            lastActivity: new Date(),
            isActive: true,
            messages: []
          };
          this.mockGroups.push(group);
        } else {
          group.participants += 1;
        }
        
        this.saveGroupsToStorage();
        this.groupsSubject.next([...this.mockGroups]);
        return true;
      })
    );
  }

  getRecentActivity(): Observable<GroupMessage[]> {
    const allMessages = this.mockGroups
      .flatMap(group => group.messages)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, 10);
    
    return of(allMessages).pipe(delay(200));
  }
}
