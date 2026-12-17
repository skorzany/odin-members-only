import './config/env.js';
import './config/passport.js';

import express from 'express';
import session from 'express-session';
import passport from 'passport';

import appRouter from './routes/appRouter.js';

const app = express();
const PORT = process.env.PORT || 8080;

app.set('view engine', 'ejs');

app.use(express.static(`${import.meta.dirname}/public`));
app.use(express.urlencoded({ extended: true }));
app.get('/favicon.ico', (req, res) => res.status(204).end());

app.use(
  session({
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
  }),
);
app.use(passport.session());
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});

app.use('/', appRouter);

app.use((req, res, next) => {
  const error = new Error('Not found.');
  error.statusCode = 404;
  next(error);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).send(err.message);
});

app.listen(PORT, (error) => {
  if (error) console.log(error);
  console.log(`Listening on port: ${PORT}!`);
});
