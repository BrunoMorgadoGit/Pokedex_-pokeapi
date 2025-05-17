import { Component, OnInit } from '@angular/core';
import { PokeApiService } from '../../service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  imports: [CommonModule],
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  listaPokemons: any[] = [];
  private apiUrlImage = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';

  constructor(private pokeApiService: PokeApiService) {}

  ngOnInit(): void {
    this.getPokemons();
  }

  getPokemons(): void {
    this.pokeApiService.getPokemon().subscribe(response => {
      const results = response.results;

      // Para cada Pokémon, faz nova requisição com detalhes (tipos)
      const requests = results.map((pokemon: any, index: number) =>
        this.pokeApiService.getPokemonDetails(pokemon.url).toPromise().then((details: any) => ({
          id: index + 1,
          name: pokemon.name,
          types: details.types.map((t: any) => t.type.name)
        }))
      );

      // Espera todas as requisições terminarem
      Promise.all(requests).then((pokemonsComTipos) => {
        this.listaPokemons = pokemonsComTipos;
        console.warn("Pokémons com tipos => ", this.listaPokemons);
      });
    });
  }

  getPokemonImageUrl(id: number): string {
    return `${this.apiUrlImage}/${id}.png`;
  }

  searchTerm: string = '';

  handleSearch(term: string) {
  this.searchTerm = term;
}

get filteredPokemons() {
  if (!this.searchTerm.trim()) return this.listaPokemons;
  return this.listaPokemons.filter(pokemon =>
    pokemon.name.toLowerCase().includes(this.searchTerm.toLowerCase())
  );
}

visibleCount = 20;

get visiblePokemons() {
  return this.listaPokemons.slice(0, this.visibleCount);
}

loadMore() {
  this.visibleCount += 50;
}

}
