import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Movie {
  id: number;
  title: string;
  year: number;
  language: string;
}

@Injectable({
  providedIn: 'root'
})
export class MovieengineservicesService {
  private apiUrl = 'https://localhost:7026/api/movies';

  constructor(private http: HttpClient) {}

  searchMovies(name: string): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.apiUrl}/search/${name}`);
  }
}
