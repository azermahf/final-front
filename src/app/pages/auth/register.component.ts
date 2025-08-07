import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MockAuthService } from '../../services/mock-auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  username: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  role: string = 'participant';
  acceptTerms: boolean = false;
  isLoading: boolean = false;
  registerError: string = '';
  registerSuccess: string = '';

  roles = [
    { value: 'participant', label: 'Participant' },
    { value: 'organizer', label: 'Organisateur' },
    { value: 'moderator', label: 'Modérateur' }
  ];

  constructor(private authService: MockAuthService) {}

  onRegister() {
    this.registerError = '';
    this.registerSuccess = '';

    if (!this.username || !this.email || !this.password || !this.confirmPassword) {
      this.registerError = 'Veuillez remplir tous les champs.';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.registerError = 'Les mots de passe ne correspondent pas.';
      return;
    }

    if (!this.acceptTerms) {
      this.registerError = 'Veuillez accepter les conditions d\'utilisation.';
      return;
    }

    if (this.password.length < 6) {
      this.registerError = 'Le mot de passe doit contenir au moins 6 caractères.';
      return;
    }

    // Vérifier si l'email existe déjà
    if (this.authService.isEmailRegistered(this.email)) {
      this.registerError = 'Cet email est déjà utilisé. Veuillez vous connecter ou utiliser un autre email.';
      return;
    }

    this.isLoading = true;

    this.authService.register({
      username: this.username,
      email: this.email,
      password: this.password,
      role: this.role
    }).subscribe({
      next: (success) => {
        this.isLoading = false;
        if (success) {
          this.registerSuccess = 'Inscription réussie ! Redirection vers votre tableau de bord...';
          // La redirection est gérée automatiquement par le service
        } else {
          this.registerError = 'Cet email est déjà utilisé. Veuillez vous connecter ou utiliser un autre email.';
        }
      },
      error: (error) => {
        this.isLoading = false;
        console.error('Erreur d\'inscription:', error);
        this.registerError = 'Une erreur est survenue lors de l\'inscription.';
      }
    });
  }
}
