import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { especialidadSerivice } from '../service/especialidades-service';

export interface IEspecialidades {
  idEspecialidad: number;
  especialidad: string;
  descEspecialidad: string;
}
@Component({
  selector: 'app-especialidades',
  imports: [CommonModule, RouterLink],
  templateUrl: './especialidades.html',
  styleUrl: './especialidades.css',
  standalone: true
})

export class Especialidades implements OnInit{
  espeList: IEspecialidades[] = [];
  especialidadSeleccionada: IEspecialidades | null = null;
  constructor(private http: HttpClient, private espeservi : especialidadSerivice) {

  }

  ngOnInit(): void {
    this.getEspecialidades();
  }

  getEspecialidades() {
    this.espeservi.list()
      .subscribe((data: any) => {
        this.espeList = data;
      });
  }

  abrirModal(item: IEspecialidades) {
    this.especialidadSeleccionada = item;
  }

  eliminarSeleccionada() {
    if (!this.especialidadSeleccionada) return;

    this.espeservi.delete(this.especialidadSeleccionada.idEspecialidad).subscribe({
      next: () => {
        alert('Especialidad eliminada correctamente');
        this.getEspecialidades();
      },
      error: (err) => alert('Error al eliminar especialidad: ' + err),
    });
  }
}
