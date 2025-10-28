import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MedicoService } from '../../service/medico-service';
import { CommonModule } from '@angular/common';
import { especialidadSerivice } from '../../service/especialidades-service';

@Component({
  selector: 'app-actualizar-medico',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './actualizar.html',
  styleUrls: ['./actualizar.css']
})
export class Actualizar implements OnInit {

  Router = inject(Router);

  medicoForm!: FormGroup;
  id!: number;

  // 🔹 Lista de especialidades
  especialidades: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private medicoService: MedicoService,
    private especialidadService: especialidadSerivice
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.medicoForm = this.fb.group({
      nomDoctor: ['', Validators.required],
      idEspecialidad: ['', Validators.required],
      nacionalidad: ['', Validators.required],
      dni: ['', Validators.required],
      fecha: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]]
    });

    this.cargarEspecialidades();
    this.cargarMedico();
  }

  // 🔹 Carga la lista de especialidades
  cargarEspecialidades() {
    this.especialidadService.list().subscribe({
      next: (data) => {
        this.especialidades = data;
        // Una vez cargadas, cargamos los datos del médico
        this.cargarMedico();
      },
      error: (err) => {
        console.error('Error al cargar especialidades:', err);
      }
    });
  }

  // 🔹 Carga los datos del médico actual
 cargarMedico() {
    this.medicoService.get(this.id).subscribe({
      next: (data) => {
        this.medicoForm.patchValue({
          nomDoctor: data.nomDoctor,
          idEspecialidad: data.idEspecialidad,
          nacionalidad: data.nacionalidad,
          dni: data.dni,
          fecha: data.fecha,
          correo: data.correo
        });
      },
      error: (err) => {
        alert('Error al cargar médico: ' + err.message);
      }
    });
  }

 onSubmit() {
    if (this.medicoForm.invalid) {
      alert('Formulario inválido');
      return;
    }

    this.medicoService.update(this.id, this.medicoForm.value).subscribe({
      next: () => {
        alert('Médico actualizado correctamente');
        this.router.navigate(['/medico']);
      },
      error: (err) => {
        alert('Error al actualizar: ' + err.message);
      }
    });
  }
}
