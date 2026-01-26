import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { GestionUsuariosService, Usuario } from '../../../services/gestion-usuarios.service';

@Component({
  selector: 'app-usuario-detalle',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './usuario-detalle.html',
  styleUrls: ['./usuario-detalle.scss']
})
export class UsuarioDetalleComponent implements OnInit {

  usuarioForm!: FormGroup;
  uidParam: string | null = null;
  isEditMode: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private gestionUsuariosService: GestionUsuariosService
  ) {}

  ngOnInit(): void {
    this.usuarioForm = this.fb.group({
      uid: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      displayName: ['', Validators.required],
      photoURL: [''],
      role: ['', Validators.required],
      especialidad: [''],
      descripcion: ['']
    });

    this.uidParam = this.route.snapshot.paramMap.get('uid');
    
    if (this.uidParam) {
      this.isEditMode = true;
      this.usuarioForm.get('uid')?.disable();
      this.cargarUsuario(this.uidParam);
    }
  }

  cargarUsuario(uid: string): void {
    this.gestionUsuariosService.getUsuario(uid).subscribe({
      next: (usuario: Usuario) => {
        this.usuarioForm.patchValue(usuario);
      },
      error: (err: any) => {
        console.error('Error al cargar el usuario:', err);
        this.errorMessage = 'No se pudo cargar el usuario.';
      }
    });
  }

  guardarUsuario(): void {
    if (this.usuarioForm.invalid) {
      this.usuarioForm.markAllAsTouched();
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    const usuarioToSend: Usuario = this.usuarioForm.getRawValue();

    const operation = this.isEditMode 
      ? this.gestionUsuariosService.updateUsuario(usuarioToSend)
      : this.gestionUsuariosService.createUsuario(usuarioToSend);

    operation.subscribe({
      next: () => {
        this.successMessage = `Usuario ${this.isEditMode ? 'actualizado' : 'creado'} exitosamente.`;
        setTimeout(() => this.router.navigate(['/usuarios']), 2000);
      },
      error: (err: any) => {
        console.error(`Error al ${this.isEditMode ? 'actualizar' : 'crear'} usuario:`, err);
        this.errorMessage = `Error al ${this.isEditMode ? 'actualizar' : 'crear'} el usuario.`;
      }
    });
  }

  volver(): void {
    this.router.navigate(['/usuarios']);
  }
}
