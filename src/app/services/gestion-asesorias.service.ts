import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

// Interfaz para el objeto Usuario que está anidado
export interface UsuarioSimple {
  id: string;
  nombre?: string; 
}

// Interfaz para el objeto Asesoria, basada en el modelo Java
export interface Asesoria {
  id: string;
  comentario: string;
  estado: string;
  fecha: string;
  programador: UsuarioSimple;
  solicitante: UsuarioSimple;
}

@Injectable({
  providedIn: 'root',
})
export class GestionAsesoriasService {

  private urlBase: string = 'http://localhost:8080/proyectos-0.0.1-SNAPSHOT/api/asesorias';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene todas las asesorías de la API.
   */
  getAsesorias(): Observable<Asesoria[]> {
    return this.http.get<Asesoria[]>(this.urlBase);
  }

  /**
   * Obtiene una asesoría por su ID.
   */
  getAsesoria(id: string): Observable<Asesoria> {
    return this.http.get<Asesoria>(`${this.urlBase}/${id}`);
  }

  /**
   * Crea una nueva asesoría.
   */
  createAsesoria(asesoria: Asesoria): Observable<Asesoria> {
    return this.http.post<Asesoria>(this.urlBase, asesoria);
  }

  /**
   * Actualiza una asesoría existente.
   */
  updateAsesoria(asesoria: Asesoria): Observable<Asesoria> {
    return this.http.put<Asesoria>(this.urlBase, asesoria);
  }

  /**
   * Elimina una asesoría por su ID.
   */
  deleteAsesoria(id: string): Observable<any> {
    return this.http.delete<any>(`${this.urlBase}/${id}`);
  }
}
