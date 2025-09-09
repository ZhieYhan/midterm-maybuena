const express = require('express');  
const app = express();  
const port = 3000;

const data = {
    "movies":[
        {id:301,title:"Inception",director:"Christopher Nolan",genre:"Science Fiction",release_year:"2010",runtime_min:"148",rating:"8.8"},
        {id:302,title:"The Shawshank Redemption",director:"Frank Darabont",genre:"Drama",release_year:"1994",runtime_min:"142",rating:"9.3"},
        {id:303,title:"Pulp Fiction",director:"Quentin Tarantino",genre:"Crime",release_year:"1994",runtime_min:"154",rating:"8.9"},
        {id:304,title:"The Dark Knight",director:"Christopher Nolan",genre:"Superhero",release_year:"2008",runtime_min:"152",rating:"9.0"},
        {id:305,title:"Forest Gump",director:"Robert Zemeckis",genre:"Drama",release_year:"1994",runtime_min:"142",rating:"8.8"},
        {id:306,title:"the Matrix",director:"Lana and Lilly Wachowski",genre:"Science Fiction",release_year:"1999",runtime_min:"136",rating:"8.7"},
        {id:307,title:"Fight Club",director:"David Fincher",genre:"Drama",release_year:"1999",runtime_min:"139",rating:"8.8"},
        {id:308,title:"Intersellar",director:"Christopher Nolan",genre:"Science Fiction",release_year:"2014",runtime_min:"169",rating:"8.7"},
        {id:309,title:"Goodfellas",director:"Martin Scorsese",genre:"Crime",release_year:"1990",runtime_min:"146",rating:"8.7"},

    ]
}

app.use(express.json);

//Basic Routes
app.get("/api/developer", (req, res) => {  
  res.json({developer:"Analiza Maybuena"});  
});

app.get("/api/movies", (req, res) => {  
  res.json({movies});  
});

app.get("/api/movies/genre/:genre", (req, res) => {
    const genre = req.params.genre.toLowerCase() ;
    const filtered = movies.filter(m=> m.genre.toLowerCase() === genre);  
    res.json({filtered});  
});

app.get("/api/movies/:id", (req, res) => {
    const id = id.parseInt(req.params.id);
    const movies = movies.find(m=> m.id === id);
    if(!movies)return res.status(404).json({message: "Movies Not Found"});
    res.json(movies);
});

app.post("/api/movies/add", (req, res) => {
    const newMovie = req.body;
    movies.push(newMovie);  
    res.json({message:"New Movie is Successfully Added!"});  
});

app.put("/api/movies/:id", (req, res) => {
   const id = id.parseInt(req.params.id);
    const index = movies.findIndex(m=> m.id === id);

    if(index === -1)return res.status(404).json({message: "Movies Not Found"});

    movies[index] = {...movies[index],...req.body};
    res.json({message: "movies Updated Successfully", movies: movies[index]});  
});

// Start the server  
app.listen(port, () => {  
  console.log(`Server is running at http://localhost:${port}`);  
});  