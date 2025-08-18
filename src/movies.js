// import movies from "./data.js";

// ### Iteration 1: All directors

// We need to get the array of all directors. Since this is a warm up, we will give you a hint: you have to _map_ through the array of movies and get all the directors into one array as a final result. Go ahead and create a function named `getAllDirectors()` that receives an array of movies as an argument and returns a new (_mapped_) array.

function getAllDirectors(movies){
    const directors = movies.map(movie => movie.director);
    return directors;
}

// #### Bonus - Iteration 1.1: _Clean_ the array of directors

// It seems some of the directors had directed multiple movies so they will pop up multiple times in the array of directors. How could you "clean" a bit this array and make it unified (meaning, without duplicates)? _Don't prioritize the bonus part now, you can come back to it when you are done with the mandatory iterations._ :wink:

function getAllUniqueDirectors(movies){
    const uniqueDirectors = movies.map(movie => {
        if (directors.include(movie.director) === false) {
            return movie.director
        }
    });
    return uniqueDirectors;
}

// ### Iteration 2: Steven Spielberg. The best?

// One of the most famous directors in cinema is **[Steven Spielberg](https://en.wikipedia.org/wiki/Steven_Spielberg)**, and he has some really awesome drama movies that are on our list, but we want to know how many of them are there.

// Go ahead and create a `howManyMovies()` function that receives an array as a parameter and `filter` :eyes: the array so we can have only the **drama** movies where **Steven Spielberg** is the director.

function howManyMovies(array){
    let numberOfSpielbergDramas = 0;
    array.filter(movie => {
         if (movie.genre.includes('Drama') && movie.director === 'Steven Spielberg') {
            numberOfSpielbergDramas++
         }
    }) ;
    return numberOfSpielbergDramas;
}

// ### Iteration 3: All scores average

// These are the best movies based on their scores, so supposedly all of them have a remarkable score. In this iteration, we want to know the average score of all of them and display it on the console. Create a `scoresAverage()` function that receives an array as a parameter and solves the challenge.

// The score must be returned rounded to 2 decimals!

// **:bulb: Maybe you want to _"reduce"_ the data to a single value. :wink:**

function scoresAverage(movies){
    if (movies.length === 0) {return 0};
    
    total = movies.reduce((acc, movie) => {
        if (movie.score === "" || movie.score === undefined) {return acc + 0}
        else {return acc + movie.score}
    },0);
    average = total/movies.length;
    
    return Math.round(average*100)/100;
}

// ### Iteration 4: Drama movies

// Drama is the genre that repeats the most on our `array`. Apparently, people love drama! :eyes:

// Create a `dramaMoviesScore()` function that receives an array as a parameter to get the average score of all drama movies! Let's see if it is better than the general average.

// Again, rounded to 2 decimals!

function dramaMoviesScore(movies){
    const dramaMovies = movies.filter(movie => movie.genre.includes("Drama"));
    return scoresAverage(dramaMovies);
}

// ### Iteration 5: Order by year

// We need to sort the movies in ascending order by their release year. This should be easy using one of the **methods** we have just learned. :wink:
// Create a function `orderByYear()` that receives an array as a parameter and returns a _new sorted array_.

// ![](https://s3-eu-west-1.amazonaws.com/ih-materials/uploads/upload_3db351079827c0acba42cf1e397dd8a3.gif)

// If two movies have the same year, order them in alphabetical order by their title! :heavy_check_mark:

// :warning: **Important:** Your function should *return a new array*, containing the movies ordered by the year. Your function should not modify (mutate) the original array. You may need to do some research on how to make a "copy" or "clone" an array.

function orderByYear(movies){    
    const orderedMoviesByYear = [...movies].sort((a,b) => {
        if (a.year !== b.year) { return a.year-b.year };
        if (a.year === b.year) {return a.title.localeCompare(b.title)}
    });
    
    return orderedMoviesByYear;
};

// ### Iteration 6: Alphabetic order

// Another popular way to order the movies is to sort them alphabetically using the `title` key. However, in this case, we only need to print the title of the first 20. Easy peasy for an expert like you. :wink:

// Create an `orderAlphabetically()` function, that receives an array and returns an array of the first 20 titles, alphabetically ordered. Return only the title of each movie, and if the array you receive has less than 20 movies, return all of them.

function orderAlphabetically(movies){
    let titleArray = [];
    for (let movie of movies) { titleArray.push(movie.title) }
    const orderedMoviesByAlphabet = titleArray.sort();
    return orderedMoviesByAlphabet.length < 20 ? orderedMoviesByAlphabet : orderedMoviesByAlphabet.splice(0, 20);
};

// :warning: **Important:** Your function should *return a new array*, containing movie objects sorted alphabetically. Your function should not modify (mutate) the original array. You may need to do some research on how to make a "copy" or "clone" an array.

// <br>

// ### BONUS - Iteration 7: Time format

// We get the info from the **IMDB** web page, but the duration info was saved in a format that difficult us a lot to compare movies.

// Finding the longest movie is almost impossible using that format, so let's change it!

// - Create a `turnHoursToMinutes()` function that receives an array as a parameter, and with some _magic_ implemented by you - replaces the duration info of each of the movies for its equivalent in minutes. For example:

// ```javascript
// {
//   "title": "The Shawshank Redemption",
//   "year": 1994,
//   "director": "Frank Darabont",
//   "duration": "2h 22min",
//   "genre": ["Crime","Drama"],
//   "score" :9.3
// }
// ```

// Should be:

// ```javascript
// {
//   "title": "The Shawshank Redemption",
//   "year": 1994,
//   "director": "Frank Darabont",
//   "duration": 142,
//   "genre": ["Crime","Drama"],
//   "score": 9.3
// }
// ```

// <br>

// :warning: **Important:** Your function should *return a new array*, containing movie objects with the duration time in minutes. Your function should not modify (mutate) the original array.

// <br>

// ### BONUS - Iteration 8: Best yearly score average

// We always hear so much about classic movies, but we want to know which year has the best average score, so we can declare the **BEST YEAR FOR CINEMA** officially!

// Go ahead and find which year have the best average score for the movies that were released in that year!
// Create `bestYearAvg()` function that receives an array of movies and gives us an answer to which year was the best year for cinema and what was its average score. The `bestYearAvg()` should return a **string** with the following structure:
// <br>

// **The best year was \<YEAR\> with an average score of \<RATE\>**

// <br>

// ![](https://s3-eu-west-1.amazonaws.com/ih-materials/uploads/upload_dfc3fe557576abca4dba274e3aabe9a3.gif)

// <br>
