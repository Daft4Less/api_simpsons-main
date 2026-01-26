import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { GestionProyectosService, Project } from '../../../services/gestion-proyectos.service';

@Component({
  selector: 'app-proyecto-detalle',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './proyecto-detalle.html',
  styleUrls: ['./proyecto-detalle.scss']
})
export class ProyectoDetalleComponent implements OnInit {

  proyectoForm!: FormGroup;
  idParam: string | null = null;
  isEditMode: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private gestionProyectosService: GestionProyectosService
  ) {}

  ngOnInit(): void {
    this.proyectoForm = this.fb.group({
      id: ['', Validators.required],
      name: ['', Validators.required],
      description: [''],
      section: ['', Validators.required],
      participationType: [''],
      repositoryLink: [''],
      deploymentLink: [''],
      technologies: [''], // Manejado como string separado por comas
      usuarioId: ['', Validators.required] // Campo para el ID del usuario
    });

    this.idParam = this.route.snapshot.paramMap.get('id');
    
    if (this.idParam) {
      this.isEditMode = true;
      this.proyectoForm.get('id')?.disable();
      this.cargarProyecto(this.idParam);
    }
  }

  cargarProyecto(id: string): void {
    this.gestionProyectosService.getProyecto(id).subscribe({
      next: (project: Project) => {
        // Adaptar el objeto del backend al formulario
        const projectForForm = {
          ...project,
          technologies: project.technologies.join(', '), // Convertir array a string
          usuarioId: project.usuario?.id || '' // Extraer el ID del usuario
        };
        this.proyectoForm.patchValue(projectForForm);
      },
      error: (err: any) => {
        console.error('Error al cargar el proyecto:', err);
        this.errorMessage = 'No se pudo cargar el proyecto.';
      }
    });
  }

  guardarProyecto(): void {
    if (this.proyectoForm.invalid) {
      this.proyectoForm.markAllAsTouched();
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    // Adaptar los datos del formulario al formato esperado por el backend
    const formValue = this.proyectoForm.getRawValue();
    const projectToSend: Project = {
      ...formValue,
      technologies: formValue.technologies.split(',').map((tech: string) => tech.trim()),
      usuario: { id: formValue.usuarioId }
    };
    // Eliminar el campo extra que no pertenece al modelo Project
    delete (projectToSend as any).usuarioId;

    const operation = this.isEditMode 
      ? this.gestionProyectosService.updateProyecto(projectToSend)
      : this.gestionProyectosService.createProyecto(projectToSend);

    operation.subscribe({
      next: () => {
        this.successMessage = `Proyecto ${this.isEditMode ? 'actualizado' : 'creado'} exitosamente.`;
        setTimeout(() => this.router.navigate(['/proyectos']), 2000);
      },
      error: (err: any) => {
        console.error(`Error al ${this.isEditMode ? 'actualizar' : 'crear'} proyecto:`, err);
        this.errorMessage = `Error al ${this.isEditMode ? 'actualizar' : 'crear'} el proyecto.`;
      }
    });
  }

  volver(): void {
    this.router.navigate(['/proyectos']);
  }
}
