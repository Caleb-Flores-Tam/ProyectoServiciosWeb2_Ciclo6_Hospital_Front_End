import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface IMedico {
  cod_doc: number;
  nomDoctor: string;
  idEspecialidad: number;
  especialidadNombre: string;
  nacionalidad: string;
  dni: string;
  fecha: string;
  correo: string;
}

@Injectable({providedIn: 'root'})
export class MedicoService {
  constructor(private http: HttpClient) { }

    list(): Observable<IMedico[]> {
      return this.http.get<IMedico[]>('http://localhost:8080/ProyectoServicioWeb2_Ciclo6/Hospital/Medico/ListadoMedico');
    }

    get(id: number): Observable<IMedico> {
      return this.http.get<IMedico>(`http://localhost:8080/ProyectoServicioWeb2_Ciclo6/Hospital/Medico/BuscarMedico/${id}`);
    }

    create(client: IMedico): Observable<IMedico> {
      return this.http.post<IMedico>('http://localhost:8080/ProyectoServicioWeb2_Ciclo6/Hospital/Medico/RegistrarMedico', client);
    }

    update(id: number, client: IMedico): Observable<IMedico> {
      return this.http.put<IMedico>(`http://localhost:8080/ProyectoServicioWeb2_Ciclo6/Hospital/Medico/ActualizarMedico/${id}`, client);
    }

    delete(id: number): Observable<IMedico> {
      return this.http.delete<IMedico>(`http://localhost:8080/ProyectoServicioWeb2_Ciclo6/Hospital/Medico/EliminarMedico/${id}`);
    }
}
