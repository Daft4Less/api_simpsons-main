import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { GestionUsuariosService, Usuario } from '../../../services/gestion-usuarios.service';

@Component({
  selector: 'app-usuarios-listado',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './usuarios-listado.html',
  styleUrls: ['./usuarios-listado.scss']
})
export class UsuariosListadoComponent implements OnInit {

  usuarios: Usuario[] = [];
  errorMessage: string = '';

  constructor(
    private gestionUsuariosService: GestionUsuariosService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.gestionUsuariosService.getUsuarios().subscribe({
      next: (data: Usuario[]) => {
        this.usuarios = data;
        this.errorMessage = '';
      },
      error: (err: any) => {
        console.error('Error al obtener los usuarios:', err);
        this.errorMessage = 'No se pudieron cargar los usuarios. Intente de nuevo más tarde.';
      }
    });
  }

  editarUsuario(uid: string): void {
    this.router.navigate(['/usuarios', uid]);
  }

  eliminarUsuario(uid: string): void {
    if (confirm(`¿Estás seguro de que quieres eliminar el usuario con UID ${uid}?`)) {
      this.gestionUsuariosService.deleteUsuario(uid).subscribe({
        next: () => {
          console.log(`Usuario con UID ${uid} eliminado.`);
          this.cargarUsuarios();
        },
        error: (err: any) => {
          console.error('Error al eliminar usuario:', err);
          this.errorMessage = 'Error al eliminar el usuario.';
        }
      });
    }
  }

  nuevoUsuario(): void {
    this.router.navigate(['/usuarios/nuevo']);
  }
}
