import { Component, OnInit, ViewChild, ElementRef } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterModule } from "@angular/router"
import { FormsModule } from "@angular/forms"
import { HeaderComponent } from "../../components/header/header.component"
import { GroupService, ChallengeGroup, GroupMessage } from "../../services/group.service"
import { MockAuthService } from "../../services/mock-auth.service"

@Component({
  selector: "app-group",
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, HeaderComponent],
  templateUrl: "./group.component.html",
  styleUrls: ["./group.component.scss"],
})
export class GroupComponent implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  @ViewChild('messagesContainer') messagesContainer!: ElementRef<HTMLDivElement>;

  groups: ChallengeGroup[] = [];
  selectedGroup: ChallengeGroup | null = null;
  newMessage: string = '';
  proofDescription: string = '';
  selectedFile: File | null = null;
  isUploadingProof: boolean = false;
  isSendingMessage: boolean = false;
  showProofUpload: boolean = false;

  constructor(
    private groupService: GroupService,
    private authService: MockAuthService
  ) {}

  ngOnInit(): void {
    this.loadGroups();
  }

  private loadGroups(): void {
    this.groupService.getUserGroups().subscribe(groups => {
      this.groups = groups;
      if (groups.length > 0 && !this.selectedGroup) {
        this.selectGroup(groups[0]);
      }
    });
  }

  selectGroup(group: ChallengeGroup): void {
    this.selectedGroup = group;
    this.newMessage = '';
    this.showProofUpload = false;
    setTimeout(() => this.scrollToBottom(), 100);
  }

  sendMessage(): void {
    if (!this.newMessage.trim() || !this.selectedGroup || this.isSendingMessage) {
      return;
    }

    this.isSendingMessage = true;
    
    this.groupService.sendMessage(this.selectedGroup.id, this.newMessage).subscribe({
      next: (success) => {
        if (success) {
          this.newMessage = '';
          this.loadGroups(); // Recharger pour voir le nouveau message
          setTimeout(() => this.scrollToBottom(), 100);
        }
        this.isSendingMessage = false;
      },
      error: () => {
        this.isSendingMessage = false;
      }
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      this.selectedFile = file;
    } else {
      alert('Veuillez sélectionner une image valide.');
      this.selectedFile = null;
    }
  }

  uploadProof(): void {
    if (!this.selectedFile || !this.selectedGroup || this.isUploadingProof) {
      return;
    }

    this.isUploadingProof = true;

    this.groupService.uploadProof(
      this.selectedGroup.id, 
      this.selectedFile, 
      this.proofDescription
    ).subscribe({
      next: (success) => {
        if (success) {
          this.selectedFile = null;
          this.proofDescription = '';
          this.showProofUpload = false;
          this.fileInput.nativeElement.value = '';
          this.loadGroups(); // Recharger pour voir la nouvelle preuve
          setTimeout(() => this.scrollToBottom(), 100);
          
          // Notification de succès
          alert('Preuve uploadée avec succès ! Vous avez gagné 10 points bonus et le badge 📸');
        }
        this.isUploadingProof = false;
      },
      error: () => {
        this.isUploadingProof = false;
        alert('Erreur lors de l\'upload de la preuve.');
      }
    });
  }

  toggleProofUpload(): void {
    this.showProofUpload = !this.showProofUpload;
    if (!this.showProofUpload) {
      this.selectedFile = null;
      this.proofDescription = '';
      if (this.fileInput) {
        this.fileInput.nativeElement.value = '';
      }
    }
  }

  private scrollToBottom(): void {
    if (this.messagesContainer) {
      const container = this.messagesContainer.nativeElement;
      container.scrollTop = container.scrollHeight;
    }
  }

  formatTime(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'À l\'instant';
    if (minutes < 60) return `Il y a ${minutes} min`;
    if (hours < 24) return `Il y a ${hours}h`;
    if (days < 7) return `Il y a ${days}j`;
    
    return date.toLocaleDateString('fr-FR', { 
      day: 'numeric', 
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  isCurrentUser(message: GroupMessage): boolean {
    return this.authService.currentUser?.id === message.userId;
  }

  getUserInitials(username: string): string {
    return username.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }
}
