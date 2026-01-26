import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

// Interfaz para el objeto Usuario que está anidado
export interface UsuarioSimple {
  id: string;
  // Añade otros campos si son necesarios para mostrar
  nombre?: string; 
}

// Interfaz para el objeto Project, basada en el modelo Java
export interface Project {
  id: string;
  name: string;
  description: string;
  section: string;
  participationType: string;
  repositoryLink: string;
  deploymentLink: string;
  technologies: string[];
  usuario: UsuarioSimple; // El usuario asociado
}

@Injectable({
  providedIn: 'root',
})
export class GestionProyectosService {

  private urlBase: string = 'http://localhost:8080/proyectos-0.0.1-SNAPSHOT/api/proyectos';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene todos los proyectos de la API.
   * @returns Un Observable con la lista de Proyectos.
   */
  getProyectos(): Observable<Project[]> {
    return this.http.get<Project[]>(this.urlBase);
  }

  /**
   * Obtiene un proyecto por su ID.
   * @param id El ID del proyecto a buscar.
   * @returns Un Observable con el Proyecto encontrado.
   */
  getProyecto(id: string): Observable<Project> {
    return this.http.get<Project>(`${this.urlBase}/${id}`);
  }

  /**
   * Crea un nuevo proyecto.
   * @param project El objeto Project a crear.
   * @returns Un Observable con el Proyecto creado.
   */
  createProyecto(project: Project): Observable<Project> {
    return this.http.post<Project>(this.urlBase, project);
  }

  /**
   * Actualiza un proyecto existente.
   * @param project El objeto Project a actualizar.
   * @returns Un Observable con el Proyecto actualizado.
   */
  updateProyecto(project: Project): Observable<Project> {
    return this.http.put<Project>(this.urlBase, project);
  }

  /**
   * Elimina un proyecto por su ID.
   * @param id El ID del proyecto a eliminar.
   * @returns Un Observable con la respuesta de la eliminación.
   */
  deleteProyecto(id: string): Observable<any> {
    return this.http.delete<any>(`${this.urlBase}/${id}`);
  }
}
