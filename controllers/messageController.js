import { matchedData, validationResult } from 'express-validator';

import * as messageService from '../services/messageService.js';

// ===== CREATE =====
export const messageCreateGet = (req, res, next) => {
  return res.render('newMessage', { pageTitle: 'Add new message' });
};

export const messageCreatePost = async (req, res, next) => {
  const validUserInput = matchedData(req);
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).render('newMessage', {
      pageTitle: 'Add new message',
      errors: errors.array(),
      ...validUserInput,
    });
  }
  try {
    await messageService.createMessage({
      user_id: req.user.id,
      ...validUserInput,
    });
    return res.redirect('/');
  } catch (error) {
    return next(error);
  }
};

// ===== READ =====
export const messageReadAllGet = async (req, res, next) => {
  const userData = { id: -1, club_member: false, ...req.user };
  try {
    const messages = await messageService.getAllMessages(userData);
    res.render('index', { pageTitle: 'Exclusive Message Club', messages });
  } catch (error) {
    next(error);
  }
};

// ===== UPDATE ===== - unused
// ===== DELETE =====
export const messageDeletePost = async (req, res, next) => {
  if (!req.user.admin_rights) return res.redirect('/');
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    try {
      return res.status(400).render('index', {
        pageTitle: 'Exclusive Message Club',
        errors: errors.array(),
        messages: await messageService.getAllMessages(req.user),
      });
    } catch (error) {
      return next(error);
    }
  }
  try {
    await messageService.deleteMessage(req.params.messageId);
    res.redirect('/');
  } catch (error) {
    next(error);
  }
};
