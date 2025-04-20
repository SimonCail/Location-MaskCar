import {Component, inject} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {AuthService} from '../../services/auth.service';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    MatMenuTrigger,
    MatMenu,
    MatMenuItem
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  standalone: true
})
export class HeaderComponent {

  public authService = inject(AuthService);
  public router = inject(Router);

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  get user() {
    return this.authService.user();
  }

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  get isClient(): boolean {
    return this.user?.role === 'client';
  }

  get isAgentOrAdmin(): boolean {
    return ['agent', 'admin'].includes(this.user?.role);
  }


}
