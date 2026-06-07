import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PokeApiService } from '../../service.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  searchTerm = '';

  constructor(private pokeApiService: PokeApiService) {}

  onSearch() {
    this.pokeApiService.setSearchTerm(this.searchTerm);
  }
}
