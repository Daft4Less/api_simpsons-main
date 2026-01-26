import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { GestionAsesoriasService, Asesoria } from '../../../services/gestion-asesorias.service';

@Component({
  selector: 'app-asesoria-detalle',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './asesoria-detalle.html',
  styleUrls: ['./asesoria-detalle.scss']
})
export class AsesoriaDetalleComponent implements OnInit {

  asesoriaForm!: FormGroup;
  idParam: string | null = null;
  isEditMode: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private gestionAsesoriasService: GestionAsesoriasService
  ) {}

  ngOnInit(): void {
    this.asesoriaForm = this.fb.group({
      id: ['', Validators.required],
      comentario: [''],
      estado: ['', Validators.required],
      fecha: ['', Validators.required],
      programadorId: ['', Validators.required],
      solicitanteId: ['', Validators.required]
    });

    this.idParam = this.route.snapshot.paramMap.get('id');
    
    if (this.idParam) {
      this.isEditMode = true;
      this.asesoriaForm.get('id')?.disable();
      this.cargarAsesoria(this.idParam);
    }
  }

  cargarAsesoria(id: string): void {
    this.gestionAsesoriasService.getAsesoria(id).subscribe({
      next: (asesoria: Asesoria) => {
        const asesoriaForForm = {
          ...asesoria,
          programadorId: asesoria.programador?.id || '',
          solicitanteId: asesoria.solicitante?.id || ''
        };
        this.asesoriaForm.patchValue(asesoriaForForm);
      },
      error: (err: any) => {
        console.error('Error al cargar la asesoría:', err);
        this.errorMessage = 'No se pudo cargar la asesoría.';
      }
    });
  }

  guardarAsesoria(): void {
    if (this.asesoriaForm.invalid) {
      this.asesoriaForm.markAllAsTouched();
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    const formValue = this.asesoriaForm.getRawValue();
    const asesoriaToSend: Asesoria = {
      ...formValue,
      programador: { id: formValue.programadorId },
      solicitante: { id: formValue.solicitanteId }
    };
    delete (asesoriaToSend as any).programadorId;
    delete (asesoriaToSend as any).solicitanteId;

    const operation = this.isEditMode 
      ? this.gestionAsesoriasService.updateAsesoria(asesoriaToSend)
      : this.gestionAsesoriasService.createAsesoria(asesoriaToSend);

    operation.subscribe({
      next: () => {
        this.successMessage = `Asesoría ${this.isEditMode ? 'actualizada' : 'creada'} exitosamente.`;
        setTimeout(() => this.router.navigate(['/asesorias']), 2000);
      },
      error: (err: any) => {
        console.error(`Error al ${this.isEditMode ? 'actualizar' : 'crear'} asesoría:`, err);
        this.errorMessage = `Error al ${this.isEditMode ? 'actualizar' : 'crear'} la asesoría.`;
      }
    });
  }

  volver(): void {
    this.router.navigate(['/asesorias']);
  }
}
