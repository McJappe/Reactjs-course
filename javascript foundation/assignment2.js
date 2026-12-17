// Use object destructuring to extract title and year in App.js

// Now use destructed object to print out  // The movie "Inception" was released in 2010.

const movie = { title: "Inception", year: 2010, director: "Nolan" };

const { title, year } = movie;

console.log(`The movie "${title}" was released in ${year}.`);