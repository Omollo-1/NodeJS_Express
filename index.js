require('dotenv').config();


//server js
const express = require('express');
const app = express();

const port = process.env.PORT || 3000;


//JSON parsing middleware
app.use(express.json());





app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date()}`);
  next();
});

app.use('/home', express.static('public'));
//routes
//GET
app.get('/', (req, res) => {
    res.send('My Week 2 API!');

});
//POST
app.post('/user', (req, res) => {
    
    const {name, email} = req.body  || {} ;
    name = "Gerry";
    email = "gerry@gmail.com";

    if (!name || !email){
        return res.status(400).json({
            error: 'Name and email are required'
        });
    }

    res.send(`Hello, ${name}!`);
});

app.get('/user/:id', (req, res) => {
    const id = req.params.id;
    console.log(id);
    res.send(`User ${id} profile`);
});



//Error handling
app.use((req, res) =>{
    res.status(404).json({error: 'Not found'});

});

//catching all errors
app.use((err, req, res, next)=>{
    console.error(err.stack);
    res.status(500).json({error: 'something went wrong'});
});

app.listen(port, () =>{
    console.log(`App running  at http://localhost:${port}`);
});

