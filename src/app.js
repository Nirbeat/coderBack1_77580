import express from 'express';
import { engine } from 'express-handlebars';
import { __dirname } from './utils.js';

const app = express();
const PORT = 3000;

// Handlebars Configuration
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', __dirname + '/views');

// Middleware
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.render('index');
});

app.get('/chat', (req, res) => {
    const { user } = req.query;
    if (!user) {
        return res.redirect('/');
    }
    res.render('chat', { user });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
