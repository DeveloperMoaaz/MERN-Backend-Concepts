const express = require('express');
const app = express();
// Requiring path package to use it
const path = require('path')


// To take form data in Json
app.use(express.json());
app.use(express.urlencoded({extended: true}));

// To use static files in backend which are inside the folder
// There should be a public folder in root level of main project folder
// and then the files can be accessed via below line:

 //                                  STRUCTURE:
//                app.use(express.static(path.join(dir_name, 'public')))

 app.use(express.static(path.join(__dirname,'Public')));
 // This above line is joing The Public folder

// Setting up EJS (Dynamic HTML)
app.set('view engine', 'ejs');

// Creating Route Main
app.get('/', (req, res)=>{
// res.send("Working")

// While working with EJS
res.render("index");
});

// This route was created manually via writing url in browser 
// putting : before route paths makes it a variable for holding route data
app.get('/profile/:username/:age', (req, res)=>{
res.send( `welcome ${req.params.username} of age ${req.params.age} `)
})

app.listen(4000, ()=>{
    console.log('Server Working');
})
  