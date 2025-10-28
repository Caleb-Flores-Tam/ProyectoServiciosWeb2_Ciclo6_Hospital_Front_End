import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


export interface IEspecialidades {
  idEspecialidad: number;
  especialidad: string;
  descEspecialidad: string;
}

@Injectable({providedIn: 'root'})
export class especialidadSerivice {
  constructor(private http: HttpClient) { }

  list(): Observable<IEspecialidades[]> {
    return this.http.get<IEspecialidades[]>('http://localhost:8080/ProyectoServicioWeb2_Ciclo6/Hospital/Especialidad/ListadoEspecialidad');
  }

  existeEspecialidad(nombre: string) {
    return this.http.get<boolean>(`http://localhost:8080/ProyectoServicioWeb2_Ciclo6/Hospital/Especialidad/Existe/${nombre}`);
  }


  get(nomespe: string): Observable<IEspecialidades> {
    return this.http.get<IEspecialidades>(`http://localhost:8080/ProyectoServicioWeb2_Ciclo6/Hospital/Especialidad/ListadoEspecialidad/${nomespe}`);
  }

  create(client: IEspecialidades): Observable<IEspecialidades> {
    return this.http.post<IEspecialidades>('http://localhost:8080/ProyectoServicioWeb2_Ciclo6/Hospital/Especialidad/RegistrarEspecialidad', client);
  }

  update(id: number,client: IEspecialidades): Observable<IEspecialidades> {
    return this.http.put<IEspecialidades>(`http://localhost:8080/ProyectoServicioWeb2_Ciclo6/Hospital/Especialidad/ActualizarEspecialidad/${id}`, client);
  }

  delete(id: number): Observable<IEspecialidades> {
    return this.http.delete<IEspecialidades>(`http://localhost:8080/ProyectoServicioWeb2_Ciclo6/Hospital/Especialidad/EliminarEspecialidad/${id}`);
  }
}
