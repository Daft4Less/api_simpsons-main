import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { GestionProyectosService, Project } from '../../../services/gestion-proyectos.service';

@Component({
  selector: 'app-proyectos-listado',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './proyectos-listado.html',
  styleUrls: ['./proyectos-listado.scss']
})
export class ProyectosListadoComponent implements OnInit {

  proyectos: Project[] = [];
  errorMessage: string = '';

  constructor(
    private gestionProyectosService: GestionProyectosService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarProyectos();
  }

  cargarProyectos(): void {
    this.gestionProyectosService.getProyectos().subscribe({
      next: (data: Project[]) => {
        this.proyectos = data;
        this.errorMessage = '';
      },
      error: (err: any) => {
        console.error('Error al obtener los proyectos:', err);
        this.errorMessage = 'No se pudieron cargar los proyectos. Intente de nuevo más tarde.';
      }
    });
  }

  editarProyecto(id: string): void {
    this.router.navigate(['/proyectos', id]);
  }

  eliminarProyecto(id: string): void {
    if (confirm(`¿Estás seguro de que quieres eliminar el proyecto con ID ${id}?`)) {
      this.gestionProyectosService.deleteProyecto(id).subscribe({
        next: () => {
          console.log(`Proyecto con ID ${id} eliminado.`);
          this.cargarProyectos(); // Recargar la lista después de eliminar
        },
        error: (err: any) => {
          console.error('Error al eliminar proyecto:', err);
          this.errorMessage = 'Error al eliminar el proyecto.';
        }
      });
    }
  }

  nuevoProyecto(): void {
    this.router.navigate(['/proyectos/nuevo']);
  }
}
