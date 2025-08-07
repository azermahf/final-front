import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Router } from '@angular/router';
import { delay } from 'rxjs/operators';

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'participant' | 'organizer' | 'moderator';
  avatar?: string;
  points?: number;
  badges?: string[];
}

@Injectable({
  providedIn: 'root'
})
export class MockAuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  
  private redirectUrl: string | null = null;

  // Base de données locale des utilisateurs inscrits
  private registeredUsers: User[] = [];

  constructor(private router: Router) {
    this.loadUserFromStorage();
    this.loadRegisteredUsers();
  }

  private loadUserFromStorage(): void {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      try {
        const user = JSON.parse(userData);
        this.currentUserSubject.next(user);
      } catch (error) {
        localStorage.removeItem('currentUser');
      }
    }
  }

  private loadRegisteredUsers(): void {
    const usersData = localStorage.getItem('registeredUsers');
    if (usersData) {
      try {
        this.registeredUsers = JSON.parse(usersData);
      } catch (error) {
        localStorage.removeItem('registeredUsers');
        this.registeredUsers = [];
      }
    }
  }

  private saveRegisteredUsers(): void {
    localStorage.setItem('registeredUsers', JSON.stringify(this.registeredUsers));
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  get isAuthenticated(): boolean {
    return this.currentUser !== null;
  }

  login(email: string, password: string): Observable<boolean> {
    return of(null).pipe(
      delay(800),
      map(() => {
        // Chercher l'utilisateur dans la base de données locale
        const user = this.registeredUsers.find(u => u.email === email);

        if (user) {
          // Vérifier le mot de passe (dans une vraie app, il serait hashé)
          const storedPassword = localStorage.getItem(`password_${user.id}`);

          if (storedPassword === password) {
            this.currentUserSubject.next(user);
            localStorage.setItem('currentUser', JSON.stringify(user));

            const redirectUrl = this.getRedirectUrl() || '/dashboard';
            this.setRedirectUrl('');
            this.router.navigate([redirectUrl]);

            return true;
          }
        }

        return false;
      })
    );
  }

  register(userData: { username: string; email: string; password: string; role: string }): Observable<boolean> {
    return of(null).pipe(
      delay(1000),
      map(() => {
        // Vérifier si l'email existe déjà
        const existingUser = this.registeredUsers.find(u => u.email === userData.email);

        if (existingUser) {
          return false; // Email déjà utilisé
        }

        const newUser: User = {
          id: Date.now().toString(),
          username: userData.username,
          email: userData.email,
          role: userData.role as 'participant' | 'organizer' | 'moderator',
          points: 0,
          badges: ['🎉'] // Badge de bienvenue
        };

        // Ajouter l'utilisateur à la base de données locale
        this.registeredUsers.push(newUser);
        this.saveRegisteredUsers();

        // Sauvegarder le mot de passe (dans une vraie app, il serait hashé)
        localStorage.setItem(`password_${newUser.id}`, userData.password);

        // Connecter automatiquement l'utilisateur
        this.currentUserSubject.next(newUser);
        localStorage.setItem('currentUser', JSON.stringify(newUser));

        this.router.navigate(['/dashboard']);
        return true;
      })
    );
  }

  logout(): void {
    this.currentUserSubject.next(null);
    localStorage.removeItem('currentUser');
    this.router.navigate(['/home']);
  }

  setRedirectUrl(url: string): void {
    this.redirectUrl = url;
  }

  getRedirectUrl(): string | null {
    return this.redirectUrl;
  }

  // Méthodes utilitaires
  updateUserPoints(points: number): void {
    const user = this.currentUser;
    if (user) {
      user.points = (user.points || 0) + points;
      this.currentUserSubject.next(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
    }
  }

  addBadge(badge: string): void {
    const user = this.currentUser;
    if (user && !user.badges?.includes(badge)) {
      user.badges = [...(user.badges || []), badge];
      this.currentUserSubject.next(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
    }
  }

  // Méthodes utilitaires
  getRegisteredUsersCount(): number {
    return this.registeredUsers.length;
  }

  isEmailRegistered(email: string): boolean {
    return this.registeredUsers.some(u => u.email === email);
  }
}

// Import nécessaire pour map
import { map } from 'rxjs/operators';
