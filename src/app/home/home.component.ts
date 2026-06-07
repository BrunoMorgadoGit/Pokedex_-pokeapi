import { Component, OnInit, OnDestroy } from '@angular/core';
import { PokeApiService } from '../../service.service';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  imports: [CommonModule],
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {

  listaPokemons: any[] = [];
  searchTerm: string = '';
  private searchSub!: Subscription;
  private apiUrlImage = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';

  constructor(private pokeApiService: PokeApiService) {}

  ngOnInit(): void {
    this.getPokemons();
    this.searchSub = this.pokeApiService.searchTerm$.subscribe(term => {
      this.searchTerm = term;
    });
  }

  ngOnDestroy(): void {
    if (this.searchSub) {
      this.searchSub.unsubscribe();
    }
  }

  getPokemons(): void {
    this.pokeApiService.getPokemon().subscribe(response => {
      const results = response.results;

      // Para cada Pokémon, faz nova requisição com detalhes (tipos e ID real)
      const requests = results.map((pokemon: any) =>
        this.pokeApiService.getPokemonDetails(pokemon.url).toPromise().then((details: any) => ({
          id: details.id,
          name: pokemon.name,
          types: details.types.map((t: any) => t.type.name)
        }))
      );

      // Espera todas as requisições terminarem
      Promise.all(requests).then((pokemonsComTipos) => {
        // Ordena por ID para garantir a ordem correta
        this.listaPokemons = pokemonsComTipos.sort((a, b) => a.id - b.id);
        console.warn("Pokémons com tipos => ", this.listaPokemons);
      });
    });
  }

  getPokemonImageUrl(id: number): string {
    return `${this.apiUrlImage}/${id}.png`;
  }

  get filteredPokemons() {
    if (!this.searchTerm.trim()) return this.listaPokemons;
    return this.listaPokemons.filter(pokemon =>
      pokemon.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

}
