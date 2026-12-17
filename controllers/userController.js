import { matchedData, validationResult } from 'express-validator';
import passport from 'passport';

import * as userService from '../services/userService.js';

// ===== CREATE =====
export const userCreateGet = (req, res, next) => {
  if (req.user) return res.redirect('/');
  res.render('register', { pageTitle: 'Create new account' });
};

export const userCreatePost = async (req, res, next) => {
  if (req.user) return res.redirect('/');
  const { password, passwordConfirm, ...validUserInput } = matchedData(req);
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render('register', {
      pageTitle: 'Create new account',
      errors: errors.array(),
      ...validUserInput,
    });
  }
  try {
    await userService.createUser({ ...validUserInput, password });
    res.redirect('/login');
  } catch (error) {
    next(error);
  }
};

// ===== READ =====
export const userLoginGet = (req, res, next) => {
  if (req.user) return res.redirect('/');
  const errorMessages = req.session.messages || []; // because login on failure redirects here, we gotta show errors thrown by passport to the user, so we grab them...
  req.session.messages = []; // ...and reset them for subsequent attempts, as passport only appends and never clears session messages on its own.
  const errors = errorMessages.map((errorMessage) => ({ msg: errorMessage })); // passport error messages are plain strings, so we unify them with express-validator errors (which are objects with 'msg' property), so our view gets what it expects.
  const renderObj = { pageTitle: 'Log in' };
  if (errors.length) {
    renderObj.errors = errors;
    res.status(400);
  }
  res.render('login', renderObj);
};

export const userLoginPost = (req, res, next) => {
  if (req.user) return res.redirect('/');
  const { password, ...validUserInput } = matchedData(req);
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render('login', {
      pageTitle: 'Log in',
      errors: errors.array(),
      ...validUserInput,
    });
  }
  passport.authenticate('local', {
    successRedirect: '/',
    failureRedirect: '/login',
    failureMessage: true,
  })(req, res, next); // passport.authenticate is not a middleware, but higher-order function. Thus, it is mandatory to call it with express' arguments. (note that if it was called directly inside router's array, we do not need to add anything!)
};

export const userLogoutPost = (req, res, next) => {
  if (req.user) {
    return req.logout((err) => {
      if (err) return next(err);
      res.redirect('/');
    });
  }
  res.redirect('/');
};

// ===== UPDATE =====
export const userStatusGet = (req, res, next) => {
  if (req.user) {
    return res.render('status', { pageTitle: 'Account status' });
  }
  res.redirect('/login');
};

export const userStatusPost = async (req, res, next) => {
  if (req.user) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render('status', {
        pageTitle: 'Account status',
        errors: errors.array(),
      });
    }
    try {
      await userService.changeStatus(req.user.id);
      return res.redirect('/');
    } catch (error) {
      return next(error);
    }
  }
  res.redirect('/login');
};

// ===== DELETE ===== - unused
