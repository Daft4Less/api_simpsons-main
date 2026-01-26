import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

// Interfaz para el objeto Usuario, basada en el modelo Java
export interface Usuario {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string; // Opcional
  role: string;
  especialidad?: string; // Opcional
  descripcion?: string; // Opcional
}

@Injectable({
  providedIn: 'root',
})
export class GestionUsuariosService {

  private urlBase: string = 'http://localhost:8080/proyectos-0.0.1-SNAPSHOT/api/usuarios';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene todos los usuarios de la API.
   */
  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.urlBase);
  }

  /**
   * Obtiene un usuario por su UID.
   */
  getUsuario(uid: string): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.urlBase}/${uid}`);
  }

  /**
   * Crea un nuevo usuario.
   */
  createUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.urlBase, usuario);
  }

  /**
   * Actualiza un usuario existente.
   */
  updateUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.put<Usuario>(this.urlBase, usuario);
  }

  /**
   * Elimina un usuario por su UID.
   */
  deleteUsuario(uid: string): Observable<any> {
    return this.http.delete<any>(`${this.urlBase}/${uid}`);
  }
}
