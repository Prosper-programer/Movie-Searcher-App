const API_KEY = "609820b3";
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=MOVIE_TITLE`;

// DOM Elements Selection
const searchInput = document.querySelector(".btn input");
const searchBtn = document.querySelector(".btn button");
const movieGrid = document.querySelector(".movie-card");
const movieDetail = document.querySelector(".movie-card-detail");
const closeBtn = document.querySelector(".close-btn");
const errorState = document.querySelector(".error_state");

// Initialize Lucide Icons on load
lucide.createIcons();
searchBtn.addEventListener("click", getMoveTitle);
searchInput.addEventListener("keypress", function(event){
  if(event.key === "Enter"){
    getMoveTitle();
  }
});
searchInput.addEventListener("input", function(){
  if(searchInput.value.trim()){
    getMoveTitle();
  }
});

function managedisplay(){
  movieDetail.classList.add("hide");
  movieDetail.classList.remove("show");
  errorState.classList.add("hide");
  errorState.classList.remove("show");
}
function showSkeletons() {
  managedisplay();
  movieGrid.classList.remove("hide");
  movieGrid.classList.add("show-card");
  movieGrid.innerHTML = "";
  
  for(let i = 0; i < 8; i++) {
    const skeletonCard = document.createElement("div");
    skeletonCard.classList.add("card", "skeleton");
    skeletonCard.innerHTML = `
      <div class="image"></div>
      <div class="content">
        <h2></h2>
        <p></p>
      </div>
    `;
    movieGrid.appendChild(skeletonCard);
  }
}
function getMoveTitle(){
  const movieTitle = searchInput.value.trim();
  if(movieTitle){
    getMovie(movieTitle);
  }
}
async function getMovie(movieTitle){
  showSkeletons();
  const url = API_URL.replace("MOVIE_TITLE", movieTitle);
  
  // Artificial delay so user can feel the shimmer animation
  await new Promise(resolve => setTimeout(resolve, 600));

  const response = await fetch(url);
  const data = await response.json();
  if(data.Response === "True"){
    console.log(data);
    displayMovie(data);
  }
  else{
    displayError()
  }
}
function displayMovie(movies){
  managedisplay();
  movieGrid.classList.remove("hide");
  movieGrid.classList.add("show-card");
  movieGrid.innerHTML = "";
  // console.log(movies);
  movies.Search.forEach(movie => {
    // Elegant default film reel photo placeholder if Poster is N/A
    const posterSrc = movie.Poster !== "N/A" 
      ? movie.Poster 
      : "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=300";

    const createCard = document.createElement('div');
    createCard.classList.add('card');
    createCard.innerHTML=`
    <div class="image">
      <img src="${posterSrc}" alt="${movie.Title}">
    </div>
    <div class="content">
      <h2>${movie.Title}</h2>
      <p>${movie.Year}</p>
    </div>
    `;
    createCard.addEventListener("click", function(){
      displayMovieDetail(movie.imdbID);
    });
    movieGrid.appendChild(createCard);
  });
}
function displayError(){
  managedisplay();
  movieGrid.classList.add("hide");
  movieGrid.classList.remove("show-card");
  errorState.classList.remove("hide");
  errorState.classList.add("show");
  lucide.createIcons();
}
async function displayMovieDetail(imdbID){
  movieDetail.innerHTML = "";
  const url = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}`;
  const response = await fetch(url);
  const data = await response.json();
  
  // Elegant default film reel photo placeholder if Poster is N/A
  const posterSrc = data.Poster !== "N/A" 
    ? data.Poster 
    : "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=300";

  const createMovieDetail = document.createElement('div');
  createMovieDetail.classList.add('card');
  createMovieDetail.innerHTML=`
  <div class="close-btn" onclick="closeMovieDetail()">
    <i data-lucide="x"></i>
  </div>
  <div class="image">
    <img src="${posterSrc}" alt="${data.Title}">
  </div>
  <div class="content">
    <h2>${data.Title}</h2>
    <p>${data.Year} • ${data.Runtime} • ${data.Genre}</p>
    <p class="movie-plot">${data.Plot}</p>
    <p class="movie-actors">${data.Actors}</p>
  </div>
  `;
  movieDetail.appendChild(createMovieDetail);
  movieDetail.classList.remove("hide");
  movieDetail.classList.add("show");
  lucide.createIcons();
}
function closeMovieDetail(){
  movieDetail.classList.add("hide");
  movieDetail.classList.remove("show");
}