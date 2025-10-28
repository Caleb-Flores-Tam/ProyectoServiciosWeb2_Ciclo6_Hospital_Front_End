import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MedicoService } from '../service/medico-service';

@Component({
  selector: 'app-medico',
  imports: [CommonModule , RouterLink],
  templateUrl: './medico.html',
  styleUrl: './medico.css',
  standalone: true
})

export class Medico implements OnInit{

  http = inject(HttpClient);
  userList: any[] = [];
  medicoSeleccionado: any = null;

  constructor(private medicoService: MedicoService) {}

  ngOnInit(): void {
    this.getMedicos();
  }

  getMedicos() {
    this.http.get("http://localhost:8080/ProyectoServicioWeb2_Ciclo6/Hospital/Medico/ListadoMedico")
    .subscribe((result:any)=>{
      this.userList = result;
    })
  }
    abrirModal(item: any) {
    this.medicoSeleccionado = item;
  }

  eliminarSeleccionado() {
    if (!this.medicoSeleccionado) return;

    this.medicoService.delete(this.medicoSeleccionado.cod_doc).subscribe({
      next: () => {
        alert('Médico eliminado correctamente');
        this.getMedicos(); // recargar tabla
      },
      error: (err) => alert('Error al eliminar médico: ' + err.message)
    });
  }
}
