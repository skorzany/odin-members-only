import { Router } from 'express';

import * as messageController from '../controllers/messageController.js';
import * as userController from '../controllers/userController.js';
import * as auth from '../middleware/auth.js';
import * as messageValidators from '../middleware/messageValidators.js';
import * as userValidators from '../middleware/userValidators.js';

const appRouter = Router();

appRouter.get('/', messageController.messageReadAllGet);

appRouter
  .route('/register')
  .get(auth.redirectUser('/'), userController.userCreateGet)
  .post(
    auth.redirectUser('/'),
    userValidators.validateRegister,
    userController.userCreatePost,
  );

appRouter
  .route('/login')
  .get(auth.redirectUser('/'), userController.userLoginGet)
  .post(
    auth.redirectUser('/'),
    userValidators.validateLogin,
    userController.userLoginPost,
  );

appRouter.post(
  '/logout',
  auth.redirectGuest('/'),
  userController.userLogoutPost,
);

appRouter
  .route('/new')
  .get(auth.redirectGuest('/login'), messageController.messageCreateGet)
  .post(
    auth.redirectGuest('/login'),
    messageValidators.validateCreateMessage,
    messageController.messageCreatePost,
  );

appRouter
  .route('/status')
  .get(auth.redirectGuest('/login'), userController.userStatusGet)
  .post(
    auth.redirectGuest('/login'),
    userValidators.validateStatusChange,
    userController.userStatusPost,
  );

appRouter.post(
  '/delete/:messageId',
  auth.redirectGuest('/'),
  messageValidators.validateDeleteMessage,
  messageController.messageDeletePost,
);

export default appRouter;
