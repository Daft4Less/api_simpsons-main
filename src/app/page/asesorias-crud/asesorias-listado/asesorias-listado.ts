import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { GestionAsesoriasService, Asesoria } from '../../../services/gestion-asesorias.service';

@Component({
  selector: 'app-asesorias-listado',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './asesorias-listado.html',
  styleUrls: ['./asesorias-listado.scss']
})
export class AsesoriasListadoComponent implements OnInit {

  asesorias: Asesoria[] = [];
  errorMessage: string = '';

  constructor(
    private gestionAsesoriasService: GestionAsesoriasService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarAsesorias();
  }

  cargarAsesorias(): void {
    this.gestionAsesoriasService.getAsesorias().subscribe({
      next: (data: Asesoria[]) => {
        this.asesorias = data;
        this.errorMessage = '';
      },
      error: (err: any) => {
        console.error('Error al obtener las asesorías:', err);
        this.errorMessage = 'No se pudieron cargar las asesorías. Intente de nuevo más tarde.';
      }
    });
  }

  editarAsesoria(id: string): void {
    this.router.navigate(['/asesorias', id]);
  }

  eliminarAsesoria(id: string): void {
    if (confirm(`¿Estás seguro de que quieres eliminar la asesoría con ID ${id}?`)) {
      this.gestionAsesoriasService.deleteAsesoria(id).subscribe({
        next: () => {
          console.log(`Asesoría con ID ${id} eliminada.`);
          this.cargarAsesorias();
        },
        error: (err: any) => {
          console.error('Error al eliminar asesoría:', err);
          this.errorMessage = 'Error al eliminar la asesoría.';
        }
      });
    }
  }

  nuevaAsesoria(): void {
    this.router.navigate(['/asesorias/nueva']);
  }
}
