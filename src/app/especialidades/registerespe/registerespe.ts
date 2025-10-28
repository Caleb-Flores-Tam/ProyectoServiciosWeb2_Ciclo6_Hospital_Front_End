import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { especialidadSerivice } from '../../service/especialidades-service';

@Component({
  selector: 'app-registerespe',
  imports: [ReactiveFormsModule],
  templateUrl: './registerespe.html',
  styleUrls: ['./registerespe.css'],
  standalone: true
})
export class Registerespe {

  espeForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private espe: especialidadSerivice,
    private http: HttpClient
  ) {
    this.espeForm = this.fb.group({
      especialidad: ['', [Validators.required]],
      descEspecialidad: ['', [Validators.required]],
    });
  }

 onSubmit(): void {
  if (this.espeForm.invalid) {
    alert("⚠️ Formulario inválido");
    return;
  }

  const nombre = this.espeForm.value.especialidad;

  //Verificar si ya existe antes de registrar
  this.espe.existeEspecialidad(nombre).subscribe({
    next: (existe) => {
      if (existe) {
        alert(`La especialidad "${nombre}" ya existe.`);
      } else {
        // 🔹 Registrar nueva especialidad
        this.espe.create(this.espeForm.value).subscribe({
          next: () => {
            alert("Especialidad registrada correctamente.");
            this.router.navigate(['/especialidades']);
          },
          error: (error) => {
            alert("Error al registrar especialidad: " + error.message);
          }
        });
      }
    },
    error: (err) => {
      alert("Error al verificar especialidad: " + err.message);
    }
  });
}
}
