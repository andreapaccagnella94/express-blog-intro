/*
Creiamo il nostro blog personale e giorno dopo giorno lo potremo arricchire con nuove funzionalità sulla base di quello che impareremo. 

- Creiamo il progetto base con una rotta / che ritorna un testo semplice con scritto ”Server del mio blog”
- Creiamo un array dove inserire una lista di almeno 5 post, per ognuno indicare titolo, contenuto, immagine e tags (tags è un array di stringhe)
- Creiamo poi una rotta /bacheca che restituisca un oggetto json con la lista dei post.
- Configuriamo gli asset statici sull’applicazione in modo che si possano visualizzare le immagini associate ad ogni post.
- Testare su postman

*/
const express = require('express');
const { log } = require('node:console');
const { title } = require('node:process');
const app = express();
const PORT = 3000;

// creo il mio array di 5 post
const foodPosts = [
    {
        title: 'mattino',
        content: 'faccio la ricetta del ciambellone',
        img: 'imgs/ciambellone.jpeg',
        tags: ['ciambellone', 'breackfast', 'homemade']
    },
    {
        title: 'pranzo',
        content: 'faccio la ricetta del cracker barbabietola',
        img: 'imgs/cracker_barbabietola.jpeg',
        tags: ['cracker', 'lunch', 'homemade', 'barbabietola']
    },
    {
        title: 'merenda',
        content: 'faccio la ricetta del pane fritto dolce',
        img: 'imgs/pane_fritto_dolce.jpeg',
        tags: ['pane fritto', 'snack', 'homemade', 'fried']
    },
    {
        title: 'cena',
        content: 'faccio la ricetta della pasta alla barbabietola',
        img: 'imgs/pasta_barbabietola.jpeg',
        tags: ['pasta', 'dinner', 'homemade', 'barbabietola']
    },
    {
        title: 'spuntino',
        content: 'faccio la ricetta della torta paesana',
        img: 'imgs/torta_paesana.jpeg',
        tags: ['torta', 'snack', 'homemade', 'sweet']
    }
];

// cartella per contenuto statico
app.use(express.static('public'))

// listen collegato al link della nostra porta 3000
app.listen(PORT, () => {
    console.log(`Server is runnig on http://localhost:${PORT}`);
})

// porta primaria del mio server blog
app.get('/', (req, res) => {
    res.send('Server del mio blog')
})

// rotta che restituisce in 'bacheca' il mio array di ricette 
app.get('/bacheca', (req, res) => {
    res.json(foodPosts);
})