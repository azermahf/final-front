import { Component, OnInit, OnDestroy } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterModule } from "@angular/router"
import { FormsModule } from "@angular/forms"
import { MockAuthService, User } from "../../services/mock-auth.service"
import { Subscription } from "rxjs"

@Component({
  selector: "app-header",
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <header class="bg-white shadow-sm border-b">
      <div class="w-full px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 flex items-center justify-center">
              <img
                [src]="logoPath"
                alt="Taian Logo"
                class="w-10 h-10 object-contain"
                (error)="onImageError()"
                [style.display]="showImage ? 'block' : 'none'"
              >
              <div
                class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center"
                [style.display]="showImage ? 'none' : 'flex'"
              >
                <span class="text-white font-bold text-lg">MC</span>
              </div>
            </div>
            <div>
              <h1 class="text-xl font-bold font-display text-gray-900 tracking-tight">Micro-Challenges</h1>
              <p class="text-sm font-modern text-gray-500 tracking-wide">Positive innovation</p>
            </div>
          </div>

          <!-- Search Bar -->
          <div class="flex-1 max-w-lg mx-8">
            <input
              type="search"
              placeholder="Rechercher un défi..."
              [(ngModel)]="searchQuery"
              class="w-full px-4 py-2 bg-yellow-100 border border-yellow-200 rounded-lg focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400"
            >
          </div>

          <!-- Navigation -->
          <nav class="flex items-center space-x-6">
            <a routerLink="/" routerLinkActive="text-blue-600 font-medium border-b-2 border-blue-600 pb-1" [routerLinkActiveOptions]="{exact: true}" class="text-gray-600 hover:text-gray-900">
              Accueil
            </a>
            <a routerLink="/dashboard" routerLinkActive="text-blue-600 font-medium border-b-2 border-blue-600 pb-1" class="text-gray-600 hover:text-gray-900">
              Mes Défis
            </a>
            <a routerLink="/calendar" routerLinkActive="text-blue-600 font-medium border-b-2 border-blue-600 pb-1" class="text-gray-600 hover:text-gray-900">
              Calendrier
            </a>
            <a routerLink="/group" routerLinkActive="text-blue-600 font-medium border-b-2 border-blue-600 pb-1" class="text-gray-600 hover:text-gray-900">
              Mon Groupe
            </a>
            <a routerLink="/rewards" routerLinkActive="text-blue-600 font-medium border-b-2 border-blue-600 pb-1" class="text-gray-600 hover:text-gray-900">
              Récompenses
            </a>
            
            <!-- Notifications -->
            <div class="relative">
              <button class="relative p-2 text-gray-600 hover:text-gray-900">
                🔔
                <span class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  3
                </span>
              </button>
            </div>
            
            <!-- Auth Section -->
            <div class="flex items-center space-x-2">
              <!-- Non-authenticated users -->
              <div *ngIf="!currentUser" class="flex items-center space-x-2">
                <a routerLink="/register" class="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
                  </svg>
                  <span class="text-sm font-medium">Inscription</span>
                </a>

                <a routerLink="/login" class="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path>
                  </svg>
                  <span class="text-sm font-medium">Connexion</span>
                </a>
              </div>

              <!-- Authenticated users -->
              <div *ngIf="currentUser" class="flex items-center space-x-4">
                <!-- User info -->
                <div class="flex items-center space-x-3">
                  <div class="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span class="text-white text-sm font-semibold">{{ getUserInitials() }}</span>
                  </div>
                  <div class="hidden md:block">
                    <p class="text-sm font-medium text-gray-900">{{ currentUser.username }}</p>
                    <p class="text-xs text-gray-500 capitalize">{{ currentUser.role }}</p>
                  </div>
                </div>

                <!-- Logout button -->
                <button
                  (click)="logout()"
                  class="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Se déconnecter"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                  </svg>
                  <span class="text-sm font-medium hidden md:inline">Déconnexion</span>
                </button>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  `,
  styleUrls: ["./header.component.scss"],
})
export class HeaderComponent implements OnInit, OnDestroy {
  searchQuery = ""
  logoPath = "assets/images/taian-logo.png"
  showImage = true
  currentUser: User | null = null
  private subscription: Subscription = new Subscription()

  constructor(private authService: MockAuthService) {}

  ngOnInit(): void {
    this.subscription.add(
      this.authService.currentUser$.subscribe(user => {
        this.currentUser = user
      })
    )
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe()
  }

  onImageError(): void {
    this.showImage = false
    console.log("Logo image failed to load, falling back to text logo")
  }

  getUserInitials(): string {
    if (!this.currentUser) return ''
    return this.currentUser.username.charAt(0).toUpperCase()
  }

  logout(): void {
    this.authService.logout()
  }
}
