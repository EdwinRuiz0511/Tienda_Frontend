import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {

   private apiUrl = 'http://localhost:8080/auth/login'; // Enpoint de autenticación en el backend

   constructor(private http: HttpClient) {}

   login(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);   // Envía usuario/contraseña al backend
  }
}
