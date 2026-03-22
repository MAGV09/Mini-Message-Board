const { Router } = require('express');
const indexRouter = Router();
const {
  getHomepage,
  getMessageForm,
  createMessage,
  getMessageDetails,
} = require('../controllers/indexController');

indexRouter.get('/', getHomepage);
indexRouter.get('/new', getMessageForm);
indexRouter.post('/new', createMessage);
indexRouter.get('/details/:id', getMessageDetails);
module.exports = indexRouter;
