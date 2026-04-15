export class Movie {
  id: string;
  title: string;
  year: string;
  type: string;
  poster: string;
  rating: number;

  constructor(id: string, title: string, year: string, type: string, poster: string, rating: number) {
    this.id = id;
    this.title = title;
    this.year = year;
    this.type = type;
    this.poster = poster;
    this.rating = rating;
  }
}

