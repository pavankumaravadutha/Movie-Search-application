import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MovieengineservicesService, Movie } from '../services/movieengineservices.service';

@Component({
  selector: 'app-compo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './compo.component.html',
  styleUrls: ['./compo.component.css']
})
export class CompoComponent {
  searchTerm: string = '';
  movies: Movie[] = [];

  constructor(private movieService: MovieengineservicesService) {}

  search() {
    if (!this.searchTerm.trim()) return;
    this.movieService.searchMovies(this.searchTerm).subscribe(
      data => this.movies = data,
      error => console.error('API Error', error)
    );
  }
}
