import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MockAuthService } from '../../services/mock-auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  remember: boolean = false;
  isLoading: boolean = false;
  loginError: string = '';

  constructor(private authService: MockAuthService) {}

  onLogin() {
    if (!this.email || !this.password) {
      this.loginError = 'Veuillez remplir tous les champs.';
      return;
    }

    this.isLoading = true;
    this.loginError = '';

    this.authService.login(this.email, this.password).subscribe({
      next: (success) => {
        this.isLoading = false;
        if (!success) {
          this.loginError = 'Email ou mot de passe incorrect. Vérifiez vos identifiants ou créez un compte.';
        }
        // La redirection est gérée automatiquement par le service
      },
      error: (error) => {
        this.isLoading = false;
        console.error('Erreur de connexion:', error);
        this.loginError = 'Une erreur est survenue lors de la connexion.';
      }
    });
  }
}
