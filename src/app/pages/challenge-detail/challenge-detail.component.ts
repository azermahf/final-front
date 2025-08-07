import { Component, OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterModule, ActivatedRoute, Router } from "@angular/router"
import { FormsModule } from "@angular/forms"
import { HeaderComponent } from "../../components/header/header.component"
import { Challenge } from "../../models/challenge.interface"
import { MockChallengeService } from "../../services/mock-challenge.service"
import { MockAuthService } from "../../services/mock-auth.service"
import { GroupService } from "../../services/group.service"

@Component({
  selector: "app-challenge-detail",
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, HeaderComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <app-header></app-header>

      <div class="w-full px-4 sm:px-6 lg:px-8 py-8" *ngIf="challenge">
        <!-- Breadcrumb -->
        <div class="flex items-center gap-2 mb-6">
          <a routerLink="/dashboard" class="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            ← Retour aux défis
          </a>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Main Content -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Challenge Header -->
            <div class="bg-white rounded-lg shadow-md p-6">
              <div class="flex items-start justify-between mb-4">
                <div class="flex-1">
                  <div class="flex items-center gap-2 mb-3">
                    <span [class]="'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ' + challenge.categoryColor">
                      <span class="mr-1">{{ challenge.categoryIcon }}</span>
                      {{ challenge.category }}
                    </span>
                    <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                      🕒 {{ challenge.timeLeft }}
                    </span>
                    <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">
                      🏆 {{ challenge.points }} points
                    </span>
                  </div>
                  <h1 class="text-3xl font-display font-bold mb-2 tracking-tight text-gradient">{{ challenge.title }}</h1>
                  <p class="text-gray-600">{{ challenge.description }}</p>
                </div>
                <div class="flex gap-2">
                  <button class="p-2 text-gray-600 hover:text-gray-900 border border-gray-300 rounded">
                    📤
                  </button>
                  <button class="p-2 text-gray-600 hover:text-gray-900 border border-gray-300 rounded">
                    ❤️
                  </button>
                </div>
              </div>

              <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div class="text-center">
                  <div class="text-gray-500 mb-1">📅</div>
                  <div class="text-sm font-medium">Début</div>
                  <div class="text-xs text-gray-600">{{ challenge.startDate | date:'dd MMM yyyy' }}</div>
                </div>
                <div class="text-center">
                  <div class="text-gray-500 mb-1">📅</div>
                  <div class="text-sm font-medium">Fin</div>
                  <div class="text-xs text-gray-600">{{ challenge.endDate | date:'dd MMM yyyy' }}</div>
                </div>
                <div class="text-center">
                  <div class="text-gray-500 mb-1">👥</div>
                  <div class="text-sm font-medium">Participants</div>
                  <div class="text-xs text-gray-600">{{ challenge.participants }}</div>
                </div>
                <div class="text-center">
                  <div class="text-gray-500 mb-1">🎯</div>
                  <div class="text-sm font-medium">Difficulté</div>
                  <div class="text-xs text-gray-600">{{ challenge.difficulty }}</div>
                </div>
              </div>

              <div *ngIf="challenge.progress" class="mb-6">
                <div class="flex justify-between text-sm mb-2">
                  <span>Progression globale</span>
                  <span>{{ challenge.progress }}%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-3">
                  <div class="bg-blue-600 h-3 rounded-full transition-all duration-300" [style.width.%]="challenge.progress"></div>
                </div>
              </div>

              <div class="flex gap-3">
                <button
                  (click)="continueChallenge()"
                  class="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg"
                >
                  Continuer le défi
                </button>
                <button class="bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-50 py-2 px-4 rounded-lg">
                  Inviter des collègues
                </button>
              </div>
            </div>

            <!-- Challenge Details -->
            <div class="bg-white rounded-lg shadow-md p-6">
              <h2 class="text-2xl font-display font-bold mb-4 tracking-tight">Description détaillée</h2>
              <div class="prose prose-sm max-w-none">
                <p class="whitespace-pre-line">{{ challenge.longDescription }}</p>
              </div>

              <div *ngIf="challenge.organizer" class="mt-6 p-4 bg-blue-50 rounded-lg">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center">
                    👤
                  </div>
                  <div>
                    <div class="font-medium">{{ challenge.organizer.name }}</div>
                    <div class="text-sm text-gray-600">{{ challenge.organizer.role }}</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Comments Section -->
            <div class="bg-white rounded-lg shadow-md p-6">
              <h2 class="text-2xl font-display font-bold mb-4 flex items-center gap-2 tracking-tight">
                💬 Commentaires ({{ comments.length }})
              </h2>

              <!-- Add Comment Form -->
              <div class="mb-6 p-4 bg-gray-50 rounded-lg">
                <div class="flex items-start gap-3">
                  <div class="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center flex-shrink-0">
                    👤
                  </div>
                  <div class="flex-1">
                    <textarea
                      [(ngModel)]="newComment"
                      placeholder="Partagez votre expérience, posez une question ou encouragez les autres participants..."
                      class="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      rows="3"
                    ></textarea>
                    <div class="flex justify-between items-center mt-3">
                      <span class="text-xs text-gray-500">{{ newComment.length }}/500 caractères</span>
                      <button
                        (click)="addComment()"
                        [disabled]="!newComment.trim() || newComment.length > 500"
                        class="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm font-medium"
                      >
                        Publier
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Comments List -->
              <div class="space-y-4">
                <div *ngFor="let comment of comments; trackBy: trackByCommentId" class="border-b border-gray-100 pb-4 last:border-b-0">
                  <div class="flex items-start gap-3">
                    <div class="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                      👤
                    </div>
                    <div class="flex-1">
                      <div class="flex items-center gap-2 mb-2">
                        <span class="font-medium text-sm">{{ comment.author }}</span>
                        <span class="text-xs text-gray-500">{{ comment.date | date:'dd MMM yyyy à HH:mm' }}</span>
                        <span *ngIf="comment.isOrganizer" class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          Organisateur
                        </span>
                      </div>
                      <p class="text-sm text-gray-700 whitespace-pre-line">{{ comment.content }}</p>

                      <!-- Comment Actions -->
                      <div class="flex items-center gap-4 mt-2">
                        <button
                          (click)="toggleLike(comment)"
                          [class]="'flex items-center gap-1 text-xs hover:text-blue-600 ' + (comment.isLiked ? 'text-blue-600' : 'text-gray-500')"
                        >
                          <span>{{ comment.isLiked ? '❤️' : '🤍' }}</span>
                          {{ comment.likes }}
                        </button>
                        <button class="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600">
                          💬 Répondre
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Empty State -->
                <div *ngIf="comments.length === 0" class="text-center py-8">
                  <div class="text-gray-400 mb-2">💬</div>
                  <p class="text-gray-500 text-sm">Aucun commentaire pour le moment.</p>
                  <p class="text-gray-400 text-xs">Soyez le premier à partager votre expérience !</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="space-y-6">
            <!-- Participants -->
            <div class="bg-white rounded-lg shadow-md p-6">
              <h3 class="text-lg font-bold mb-4 flex items-center gap-2">
                👥 Participants ({{ challenge.participants }})
              </h3>
              <div class="space-y-3">
                <div *ngFor="let participant of participants" class="flex items-center gap-3">
                  <div class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    👤
                  </div>
                  <div class="flex-1">
                    <div class="text-sm font-medium">{{ participant.name }}</div>
                    <div class="flex items-center gap-2">
                      <div class="flex-1 bg-gray-200 rounded-full h-1">
                        <div class="bg-blue-600 h-1 rounded-full" [style.width.%]="participant.progress"></div>
                      </div>
                      <span class="text-xs text-gray-500">{{ participant.progress }}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Quick Stats -->
            <div class="bg-white rounded-lg shadow-md p-6">
              <h3 class="text-lg font-bold mb-4">Statistiques</h3>
              <div class="space-y-4">
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600">Temps estimé</span>
                  <span class="text-sm font-medium">{{ challenge.estimatedTime }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600">Points à gagner</span>
                  <span class="text-sm font-medium">{{ challenge.points }} pts</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-sm text-gray-600">Difficulté</span>
                  <span class="text-sm font-medium">{{ challenge.difficulty }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ["./challenge-detail.component.scss"],
})
export class ChallengeDetailComponent implements OnInit {
  challenge: Challenge | undefined
  newComment = ""

  participants = [
    { name: "Alice Martin", progress: 80 },
    { name: "Thomas Leroy", progress: 60 },
    { name: "Sophie Chen", progress: 90 },
    { name: "Lucas Bernard", progress: 45 },
    { name: "Emma Rousseau", progress: 70 },
  ]

  comments = [
    {
      id: 1,
      author: "Alice Martin",
      content: "Super défi ! J'ai déjà commencé à trier mes déchets et c'est plus facile que je pensais. Quelqu'un a des conseils pour le compostage ?",
      date: new Date(2024, 0, 15, 14, 30),
      likes: 5,
      isLiked: false,
      isOrganizer: false
    },
    {
      id: 2,
      author: "Thomas Leroy",
      content: "Excellente initiative ! Pour le compostage, je recommande de commencer petit avec un bac à compost d'appartement. Ça marche très bien pour les épluchures.",
      date: new Date(2024, 0, 15, 16, 45),
      likes: 3,
      isLiked: true,
      isOrganizer: true
    },
    {
      id: 3,
      author: "Sophie Chen",
      content: "Merci pour ce défi motivant ! J'ai réussi à réduire mes déchets de 40% cette semaine. Le plus dur c'est de penser aux alternatives réutilisables quand on fait les courses.",
      date: new Date(2024, 0, 16, 9, 15),
      likes: 8,
      isLiked: false,
      isOrganizer: false
    }
  ]

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private challengeService: MockChallengeService,
    private authService: MockAuthService,
    private groupService: GroupService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get("id"))
    this.challengeService.getChallengeById(id).subscribe((challenge) => {
      this.challenge = challenge || undefined
    })
  }

  participateInChallenge(): void {
    if (!this.challenge) return;

    this.challengeService.participateInChallenge(this.challenge.id).subscribe(() => {
      // Ajouter des points à l'utilisateur
      this.authService.updateUserPoints(this.challenge?.points || 0);

      // Ajouter un badge si c'est le premier challenge
      if (this.authService.currentUser?.points === (this.challenge?.points || 0)) {
        this.authService.addBadge('🎯'); // Badge premier challenge
      }

      // Rejoindre automatiquement le groupe du défi
      this.groupService.joinGroup(this.challenge!.id).subscribe(() => {
        alert(`Félicitations ! Vous participez maintenant au défi "${this.challenge?.title}". Vous avez gagné ${this.challenge?.points} points et rejoint le groupe de discussion !`);
      });
    });
  }

  goToGroup(): void {
    if (this.challenge) {
      this.router.navigate(['/group']);
    }
  }

  addComment(): void {
    if (!this.newComment.trim() || this.newComment.length > 500) {
      return
    }

    const newCommentObj = {
      id: this.comments.length + 1,
      author: "Vous", // En réalité, cela viendrait du service d'authentification
      content: this.newComment.trim(),
      date: new Date(),
      likes: 0,
      isLiked: false,
      isOrganizer: false
    }

    this.comments.unshift(newCommentObj) // Ajouter en haut de la liste
    this.newComment = "" // Réinitialiser le champ
  }

  continueChallenge(): void {
    // Rediriger vers la page group avec l'ID du challenge
    this.router.navigate(['/group'], {
      queryParams: { challengeId: this.challenge?.id }
    })
  }

  toggleLike(comment: any): void {
    comment.isLiked = !comment.isLiked
    comment.likes += comment.isLiked ? 1 : -1
  }

  trackByCommentId(_index: number, comment: any): number {
    return comment.id
  }
}
