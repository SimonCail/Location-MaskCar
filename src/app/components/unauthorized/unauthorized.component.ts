import {Component, inject} from '@angular/core';
import {Router} from '@angular/router';

@Component({
  selector: 'app-unauthorized',
  imports: [],
  templateUrl: './unauthorized.component.html',
  standalone: true,
  styleUrl: './unauthorized.component.css'
})
export class UnauthorizedComponent {

  private router = inject(Router);

  goHome() {
    return this.router.navigate(['/']);
  }
}
