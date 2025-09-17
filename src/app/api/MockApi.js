const mockMovies = [
  { id: 1, title: 'Inception', genre: 'Sci-Fi' },
  { id: 2, title: 'Interstellar', genre: 'Sci-Fi' },
  { id: 3, title: 'The Dark Knight', genre: 'Action' },
  { id: 4, title: 'Parasite', genre: 'Thriller' }
];

export const fetchMovies = () => {
    return new Promise(resolve => setTimeout(() => resolve(mockMovies), 500))
}