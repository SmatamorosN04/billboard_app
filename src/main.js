const api = axios.create({
    baseURL: 'https://api.themoviedb.org/3/',
    headers: {
        'Content-Type': 'application/json'
    },
    params: {
      'api_key': API_MOVIE_KEY,
    },
});


async function getTrendingMoviePreview(){
    const { data } = await api('trending/movie/week');

    const movies = data.results;
    movies.forEach(movie => {
                    const trendingPreviewMoviesContainer = document.querySelector('#trendingPreview .trendingPreview-movieList');

        const movieContainer = document.createElement('div');
        movieContainer.classList.add('movie-container');

        const movieiMG = document.createElement('img');
        movieiMG.classList.add('movie-img');
        movieiMG.setAttribute('alt',movie.title);
        movieiMG.setAttribute('src','https://image.tmdb.org/t/p/w300/'+
            movie.poster_path,
        );
        movieContainer.appendChild(movieiMG);
trendingPreviewMoviesContainer.appendChild(movieContainer);
    });

}
async function getCategoriesMoviePreview(){
    const { data } = await api('genre/movie/list');

    const categories = data.genres;
    categories.forEach(category => {
     const PreviewCategoryContainer = document.querySelector('#categoriesPreview .categoriesPreview-list');

        const categoryContainer = document.createElement('div');
        categoryContainer.classList.add('category-container');

        const categoryTitle= document.createElement('h3');
        categoryTitle.classList.add('category-title');
        categoryTitle.setAttribute('id','id'+ category.id);
        const categoryTitleText = document.createTextNode(category.name);


        categoryTitle.appendChild(categoryTitleText);
        categoryContainer.appendChild(categoryTitle);
        PreviewCategoryContainer.appendChild(categoryContainer);
    });

}


getCategoriesMoviePreview()
getTrendingMoviePreview(); 