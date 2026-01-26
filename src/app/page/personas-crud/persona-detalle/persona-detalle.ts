import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { GestionPersonasService, Persona } from '../../../services/gestion-personas.service';

@Component({
  selector: 'app-persona-detalle',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './persona-detalle.html',
  styleUrls: ['./persona-detalle.scss']
})
export class PersonaDetalleComponent implements OnInit {

  personaForm!: FormGroup;
  cedulaParam: string | null = null;
  isEditMode: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private gestionPersonasService: GestionPersonasService
  ) {}

  ngOnInit(): void {
    this.personaForm = this.fb.group({
      cedula: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      nombre: ['', Validators.required],
      direccion: ['', Validators.required]
    });

    this.cedulaParam = this.route.snapshot.paramMap.get('cedula');
    
    if (this.cedulaParam) {
      this.isEditMode = true;
      this.personaForm.get('cedula')?.disable(); // Cédula no editable en modo edición
      this.cargarPersona(this.cedulaParam);
    }
  }

  cargarPersona(cedula: string): void {
    this.gestionPersonasService.getPersona(cedula).subscribe({
      next: (persona: Persona) => {
        this.personaForm.patchValue(persona);
      },
      error: (err: any) => {
        console.error('Error al cargar la persona:', err);
        this.errorMessage = 'No se pudo cargar la persona. Verifique la cédula.';
        this.router.navigate(['/personas']); // Redirigir si no se encuentra
      }
    });
  }

  guardarPersona(): void {
    if (this.personaForm.invalid) {
      this.personaForm.markAllAsTouched();
      this.errorMessage = 'Por favor, complete todos los campos requeridos y válidos.';
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    const persona: Persona = this.personaForm.getRawValue(); // Usa getRawValue para incluir campos deshabilitados

    if (this.isEditMode) {
      this.gestionPersonasService.updatePersona(persona).subscribe({
        next: () => {
          this.successMessage = 'Persona actualizada exitosamente.';
          setTimeout(() => this.router.navigate(['/personas']), 2000);
        },
        error: (err: any) => {
          console.error('Error al actualizar persona:', err);
          if (err.error && typeof err.error === 'object' && err.error.message) {
            this.errorMessage = `Error: ${err.error.message}. ${err.error.detail || ''}`;
          } else {
            this.errorMessage = 'Error al actualizar la persona. Intente de nuevo.';
          }
        }
      });
    } else {
      this.gestionPersonasService.createPersona(persona).subscribe({
        next: () => {
          this.successMessage = 'Persona creada exitosamente.';
          setTimeout(() => this.router.navigate(['/personas']), 2000);
        },
        error: (err: any) => {
          console.error('Error al crear persona:', err);
          if (err.error && typeof err.error === 'object' && err.error.message) {
            this.errorMessage = `Error: ${err.error.message}. ${err.error.detail || ''}`;
          } else {
            this.errorMessage = 'Error al crear la persona. Asegúrese que la cédula no exista.';
          }
        }
      });
    }
  }

  volver(): void {
    this.router.navigate(['/personas']);
  }
}
