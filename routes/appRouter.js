import { Router } from 'express';

import * as messageController from '../controllers/messageController.js';
import * as userController from '../controllers/userController.js';
import * as messageValidators from '../middleware/messageValidators.js';
import * as userValidators from '../middleware/userValidators.js';

const appRouter = Router();

appRouter.get('/', messageController.messageReadAllGet);

appRouter
  .route('/register')
  .get(userController.userCreateGet)
  .post(userValidators.validateRegister, userController.userCreatePost);

appRouter
  .route('/login')
  .get(userController.userLoginGet)
  .post(userValidators.validateLogin, userController.userLoginPost);

appRouter.post('/logout', userController.userLogoutPost);

appRouter
  .route('/new')
  .get(messageController.messageCreateGet)
  .post(
    messageValidators.validateCreateMessage,
    messageController.messageCreatePost,
  );

appRouter
  .route('/status')
  .get(userController.userStatusGet)
  .post(userValidators.validateStatusChange, userController.userStatusPost);

export default appRouter;
