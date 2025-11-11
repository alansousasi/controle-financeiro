import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Perfil } from '../models/perfil.model';

@Injectable({ providedIn: 'root' })
export class PerfilService {
   private baseUrl = 'http://localhost:3000/perfis';

  constructor(private http: HttpClient) {}

  buscarPorId(id: number): Observable<Perfil> {
    return this.http.get<Perfil>(`${this.baseUrl}/${id}`);
  }

  salvar(perfil: Perfil): Observable<Perfil> {
    return this.http.post<Perfil>(this.baseUrl, perfil);
  }

  atualizar(id: number, perfil: Perfil): Observable<Perfil> {
    return this.http.put<Perfil>(`${this.baseUrl}/${id}`, perfil);
  }

  listar(): Observable<Perfil[]> {
    return this.http.get<Perfil[]>(this.baseUrl);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
