import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {

  constructor(private router: Router) {}

  logout() {
    // Elimina el token del localStorage para cerrar sesión
    localStorage.removeItem('token');
    
    // Redirigir al home después de cerrar sesión 
    this.router.navigate(['/']);
  }
}
