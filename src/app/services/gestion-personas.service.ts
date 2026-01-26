import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

// Definimos una interfaz para el objeto Persona, basada en el modelo Java
export interface Persona {
  cedula: string;
  nombre: string;
  direccion: string;
}

@Injectable({
  providedIn: 'root',
})
export class GestionPersonasService {

  private urlBase: string = 'http://localhost:8080/proyectos-0.0.1-SNAPSHOT/api/personas';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene todas las personas de la API.
   * @returns Un Observable con la lista de Personas.
   */
  getPersonas(): Observable<Persona[]> {
    return this.http.get<Persona[]>(this.urlBase);
  }

  /**
   * Obtiene una persona por su cédula.
   * @param cedula La cédula de la persona a buscar.
   * @returns Un Observable con la Persona encontrada.
   */
  getPersona(cedula: string): Observable<Persona> {
    return this.http.get<Persona>(`${this.urlBase}/${cedula}`);
  }

  /**
   * Crea una nueva persona.
   * @param persona El objeto Persona a crear.
   * @returns Un Observable con la Persona creada.
   */
  createPersona(persona: Persona): Observable<Persona> {
    return this.http.post<Persona>(this.urlBase, persona);
  }

  /**
   * Actualiza una persona existente.
   * @param persona El objeto Persona a actualizar.
   * @returns Un Observable con la Persona actualizada.
   */
  updatePersona(persona: Persona): Observable<Persona> {
    return this.http.put<Persona>(this.urlBase, persona);
  }

  /**
   * Elimina una persona por su cédula.
   * @param cedula La cédula de la persona a eliminar.
   * @returns Un Observable con la respuesta de la eliminación.
   */
  deletePersona(cedula: string): Observable<any> {
    return this.http.delete<any>(`${this.urlBase}/${cedula}`);
  }
}
