import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { GestionPersonasService, Persona } from '../../../services/gestion-personas.service';

@Component({
  selector: 'app-personas-listado',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './personas-listado.html',
  styleUrls: ['./personas-listado.scss']
})
export class PersonasListadoComponent implements OnInit {

  personas: Persona[] = [];
  errorMessage: string = '';

  constructor(
    private gestionPersonasService: GestionPersonasService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarPersonas();
  }

  cargarPersonas(): void {
    this.gestionPersonasService.getPersonas().subscribe({
      next: (data: Persona[]) => {
        this.personas = data;
        this.errorMessage = '';
      },
      error: (err: any) => {
        console.error('Error al obtener las personas:', err);
        this.errorMessage = 'No se pudieron cargar las personas. Intente de nuevo más tarde.';
      }
    });
  }

  editarPersona(cedula: string): void {
    this.router.navigate(['/personas', cedula]);
  }

  eliminarPersona(cedula: string): void {
    if (confirm(`¿Estás seguro de que quieres eliminar la persona con cédula ${cedula}?`)) {
      this.gestionPersonasService.deletePersona(cedula).subscribe({
        next: () => {
          console.log(`Persona con cédula ${cedula} eliminada.`);
          this.cargarPersonas(); // Recargar la lista después de eliminar
        },
        error: (err: any) => {
          console.error('Error al eliminar persona:', err);
          this.errorMessage = 'Error al eliminar la persona. Verifique que no tenga relaciones activas.';
        }
      });
    }
  }

  nuevaPersona(): void {
    this.router.navigate(['/personas/nueva']);
  }
}
