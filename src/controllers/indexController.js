const createError = require('http-errors');
const db = require('../db/queries');
const { body, validationResult, matchedData } = require('express-validator');

const validateUser = [
  body('user')
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage(`username must be between 3 and 20 characters.`),

  body('text')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage(`message must be between 1 and 500 characters.`),
];

async function getHomepage(req, res) {
  const messages = await db.getAllMessages();
  res.render('index', { title: 'Mini Messageboard', messages });
}

async function getMessageForm(req, res) {
  res.render('form', { title: 'Message Form' });
}

const createMessage = [
  validateUser,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render('form', {
        title: 'Create user',
        errors: errors.array(),
      });
    }
    const { text, user } = matchedData(req);
    await db.insertMessage(text, user);
    res.redirect('/');
  },
];

async function getMessageDetails(req, res) {
  const { id } = req.params;
  const messages = await db.getMessage(id);
  if (!messages) {
    throw createError(404, 'Message not found');
  }
  res.render('details', { title: 'Message Details', messages });
}
module.exports = { getHomepage, getMessageForm, createMessage, getMessageDetails };
