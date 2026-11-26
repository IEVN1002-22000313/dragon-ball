import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { iHeroes } from './heroes';
@Injectable({providedIn:'root'})
export class HeroesService {
  private http = inject(HttpClient);
  getHeroes() { return this.http.get<iHeroes[]>('/api/characters'); }
  getHero(id:number) { return this.http.get<iHeroes>(`/api/characters/${id}`); }
}
