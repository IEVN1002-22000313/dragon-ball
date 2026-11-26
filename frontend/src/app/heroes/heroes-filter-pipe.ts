import { Pipe, PipeTransform } from '@angular/core';
import { iHeroes } from './heroes';
@Pipe({name:'heroesFilter', standalone:false})
export class HeroesFilterPipe implements PipeTransform {
 transform(value:iHeroes[], search:string, race:string, affiliation:string):iHeroes[] {
  return value.filter(h=>h.name.toLowerCase().includes(search.trim().toLowerCase()) && (!race || h.race===race) && (!affiliation || h.affiliation===affiliation));
 }
}
