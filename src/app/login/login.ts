import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { Auth } from '../services/authService/auth';
import { FormsModule } from '@angular/forms';
import { jwtDecode } from 'jwt-decode';


@Component({
  selector: 'app-login',
  imports: [RouterModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  username: string = '';    // Almacena el usuario del input
  password: string = '';    // Almacena la contraseña del input

  constructor(private authService: Auth, private router: Router) {}
  
  onLogin() {

     // 1. Toma los datos del formulario
    const data = {username: this.username, password: this.password};  

    // 2. Llama al servicio Auth para enviarlos al backend
     this.authService.login(data).subscribe({
      next: (response) => {
        console.log('Login exitoso:', response);

        const token = response.token; 

        // 3. Si el login es exitoso, guarda el token en localStorage
        localStorage.setItem('token', token);

        // Decodificar el token para obtener el rol del usuario
        const decoded: any = jwtDecode(token);
        console.log('TOKEN DECODIFICADO:', decoded);

        const role = decoded.role; 

        // 4. Redirige al usuario según su rol
        if (role === 'ROLE_ADMIN') {
          this.router.navigate(['/admin']);
        } else if (role === 'ROLE_USER') {
          this.router.navigate(['/user']);
        } else {
          this.router.navigate(['/']); // Redirige a home si el rol no es reconocido
        }

      },
      error: (err) => {
        // 5. Si hay error, muestra alerta
        console.error('Error login', err);
        alert('Credenciales incorrectas');
      }
    });
  }
}
