import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { MedicoService } from '../../service/medico-service';
import { especialidadSerivice, IEspecialidades } from '../../service/especialidades-service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
  standalone: true
})
export class Register implements OnInit {
  listEspecialidades: IEspecialidades[] = [];
  medicoForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private medicoService: MedicoService,
    private especialidadService: especialidadSerivice
  ) {
    this.medicoForm = this.fb.group({
      nomDoctor: ['', [Validators.required]],
      idEspecialidad: ['', [Validators.required]],
      nacionalidad: ['', [Validators.required]],
      dni: ['', [Validators.required]],
      fecha: ['', [Validators.required]],
      correo: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    this.cargarEspecialidades();
  }

  cargarEspecialidades() {
    this.especialidadService.list().subscribe({
      next: (data) => {
        this.listEspecialidades = data;
      },
      error: (err) => {
        console.error('Error cargando especialidades', err);
      }
    });
  }

  onSubmit(): void {
    if (this.medicoForm.invalid) {
      alert("Formulario inválido");
      return;
    }

    this.medicoService.create(this.medicoForm.value).subscribe({
      next: () => {
        alert("Médico registrado correctamente");
        this.router.navigate(['/medico']);
      },
      error: (error) => {
        console.error(error);
        alert("Error al registrar médico");
      }
    });
  }
}
