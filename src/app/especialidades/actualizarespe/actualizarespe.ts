import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { especialidadSerivice } from '../../service/especialidades-service';

@Component({
  selector: 'app-actualizarespe',
  imports: [ReactiveFormsModule],
  templateUrl: './actualizarespe.html',
  styleUrls: ['./actualizarespe.css'],
  standalone: true
})
export class Actualizarespe {
espeForm: FormGroup;
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private espe: especialidadSerivice
  ) {
    this.espeForm = this.fb.group({
      idEspecialidad: ['', [Validators.required]],
      especialidad: ['', [Validators.required]],
      descEspecialidad: ['', [Validators.required]],
    });
  }



    onSubmit(): void {
    if (this.espeForm.invalid) {
      alert("Formulario Invalido");
      return;
    }
    this.espe.update(this.espeForm.value.idEspecialidad,this.espeForm.value).subscribe({
      next: (result) => {
        alert("Especialidad Actualizada");
        this.router.navigate(['/especialidades']);
      },
      error: (error) => {
        alert("Error al actualizar especialidad" + error);
      }
    });
  }

}
