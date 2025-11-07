const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const filmList = document.getElementById('filmList');

const NO_FILM_MSG = 'Введите название фильма';
const LOAD_MSG = '<p>Загрузка...</p>';
const LOAD_ERROR = `<p>Ошибка загрузки данных</p>`;
const NOTHING_FOUND = `<p>Ничего не найдено 😔</p>`;
const LOAD_INFO = '<p>Загрузка информации...</p>';
const NO_LOAD_DETALS = `<p>Не удалось загрузить детали фильма 😔</p>`;
const ERROR_LOAD_DETALS = `<p>Ошибка при загрузке подробностей</p>`;

const API_KEY = 'b36fadb';

searchBtn.addEventListener('click',() => {
    const query = searchInput.value;
    if(!query) {
        alert(NO_FILM_MSG)
        return
    };
    searchMovies(query);
});

// поиск фильмов 
async function searchMovies(query) {
    try {
       filmList.innerHTML = LOAD_MSG;
       const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`)
       const data = await res.json();

       if(data.Response === 'True') {
        renderFilms(data.Search);
       } else {
        filmList.innerHTML = NOTHING_FOUND;
       }
    } catch(error) {
      console.error('Ошибка API:', error);
      filmList.innerHTML = LOAD_ERROR;
    }
}
// отображение фильмов
function renderFilms(films) {
    filmList.innerHTML = '';

    films.forEach(film => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.dataset.id = film.imdbID;

        const poster = film.Poster ;
        
        card.innerHTML = `
        <img src="${poster}" alt="${film.Title}">
        <div class="movie-info">
           <h3>${film.Title}</h3>
           <p>Год: ${film.Year}</p>
           <p>Тип: ${film.Type}</p>
        </div>
        `;
        card.addEventListener('click',() => showDetails(film.imdbID));
        filmList.appendChild(card);
    });
}
// страница фильма
async function showDetails(imdbID) {
    filmList.innerHTML = LOAD_INFO;

    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`);
        const film = await response.json();

        if(film.Response === 'True') {
            filmList.innerHTML = `
               <div class="movie-details">
                  <button class="back-btn">⬅ Назад</button>
                   <div class="details-container">
                   <img src="${film.Poster}" alt="${film.Title}">
                   <div class="details-info">
                   <h2>${film.Title}</h2>
                   <p><strong>Год:</strong> ${film.Year}</p>
                   <p><strong>Жанр:</strong> ${film.Genre}</p>
                   <p><strong>Режиссёр:</strong> ${film.Director}</p>
                   <p><strong>Актёры:</strong> ${film.Actors}</p>
                   <p><strong>Рейтинг IMDb:</strong> ⭐ ${film.imdbRating}</p>
                   <p><strong>Описание:</strong> ${film.Plot}</p>
                   </div>
                  </div>
                </div>
            `;
            // кнопка назад
        document.querySelector('.back-btn').addEventListener('click', () => {
        const query = searchInput.value.trim();
        if (query) {
          searchMovies(query);
        } else {
          filmList.innerHTML = '';
        }
      });
    } else {
      filmList.innerHTML = NO_LOAD_DETALS;
    }
  } catch (error) {
    console.error('Ошибка загрузки деталей:', error);
    filmList.innerHTML = ERROR_LOAD_DETALS;
  }
}

    
 
