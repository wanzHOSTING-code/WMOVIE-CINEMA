const movies = [
  {
    title: "Agak Laen",
    poster: "https://i.imgur.com/3YnOB8M.jpg",
    cinema: "XXI",
    trailer: "https://www.youtube.com/embed/8GDBMCx9Zjc",
    showing: true,
    seats: 1
  },
  {
    title: "Kejar Waktu",
    poster: "https://i.imgur.com/Unt5LQr.jpg",
    cinema: "CGV",
    trailer: "https://www.youtube.com/embed/j5-yKhDd64s",
    showing: true,
    seats: 14
  },
  {
    title: "Zootopia+",
    poster: "https://i.imgur.com/NP62Wtb.jpg",
    cinema: "Cinépolis",
    trailer: "https://www.youtube.com/embed/jWM0ct-OLsM",
    showing: true,
    seats: 10
  }
];

const moviesContainer = document.getElementById('movies-container');
const filters = document.querySelectorAll('.filter');
const modal = document.getElementById('trailer-modal');
const trailerVideo = document.getElementById('trailer-video');
const closeBtn = document.querySelector('.close-btn');

function renderMovies(filterCinema = "all") {
  moviesContainer.innerHTML = '';

  let filteredMovies = movies.filter(m => m.showing);
  if (filterCinema !== "all") {
    filteredMovies = filteredMovies.filter(m => m.cinema === filterCinema);
  }

  filteredMovies.forEach((movie, index) => {
    const movieCard = document.createElement('div');
    movieCard.className = 'movie-card';
    movieCard.style.animationDelay = `${index * 0.1}s`;
    movieCard.innerHTML = `
      <img src="${movie.poster}" alt="Poster ${movie.title}" />
      <div class="badge">${movie.seats}</div>
      <h3>${movie.title}</h3>
    `;
    movieCard.addEventListener('click', () => {
      trailerVideo.src = movie.trailer + "?autoplay=1&rel=0";
      modal.classList.add('show');
      document.body.style.overflow = 'hidden'; // disable scroll bg
    });
    moviesContainer.appendChild(movieCard);
  });
}

filters.forEach(filter => {
  filter.addEventListener('click', () => {
    filters.forEach(f => {
      f.classList.remove('active');
      f.setAttribute('aria-selected', 'false');
    });
    filter.classList.add('active');
    filter.setAttribute('aria-selected', 'true');
    renderMovies(filter.dataset.cinema);
  });
});

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', e => {
  if (e.target === modal) closeModal();
});

function closeModal() {
  modal.classList.remove('show');
  trailerVideo.src = '';
  document.body.style.overflow = 'auto'; // re-enable scroll
}

renderMovies();
