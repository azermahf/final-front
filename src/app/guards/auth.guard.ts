import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { MockAuthService } from '../services/mock-auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private authService: MockAuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    if (this.authService.isAuthenticated) {
      return true;
    }

    // Sauvegarder l'URL que l'utilisateur tentait d'accéder
    this.authService.setRedirectUrl(state.url);
    
    // Rediriger vers la page de login
    this.router.navigate(['/login']);
    return false;
  }
}
