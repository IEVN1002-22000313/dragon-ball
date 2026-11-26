import { Component, OnInit, inject, signal } from '@angular/core';
import { iHeroes } from '../heroes';
import { HeroesService } from '../heroes.service';
@Component({selector:'app-heroes-list', standalone:false, templateUrl:'./heroes-list.html', styleUrl:'./heroes-list.css'})
export class HeroesList implements OnInit {
 private service=inject(HeroesService);
 heroes=signal<iHeroes[]>([]); loading=signal(true); error=signal('');
 selected=signal<iHeroes|null>(null); detailLoading=signal(false); detailError=signal('');
 search=''; race=''; affiliation=''; private requestId=0;
 get races(){return [...new Set(this.heroes().map(h=>h.race))].sort();}
 get affiliations(){return [...new Set(this.heroes().map(h=>h.affiliation))].sort();}
 ngOnInit(){this.load();}
 load(){this.loading.set(true);this.error.set('');this.service.getHeroes().subscribe({next:data=>{this.heroes.set(data);this.loading.set(false);},error:()=>{this.error.set('No fue posible consultar la API. Verifica Flask e internet.');this.loading.set(false);}});}
 open(h:iHeroes){const token=++this.requestId;this.selected.set(h);this.detailLoading.set(true);this.detailError.set('');this.service.getHero(h.id).subscribe({next:data=>{if(token===this.requestId){this.selected.set(data);this.detailLoading.set(false);}},error:()=>{if(token===this.requestId){this.detailError.set('No se pudieron cargar los detalles.');this.detailLoading.set(false);}}});}
 close(){++this.requestId;this.selected.set(null);}
 reset(){this.search='';this.race='';this.affiliation='';}
}
