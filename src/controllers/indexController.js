const { randomUUID } = require('crypto');
const createError = require('http-errors');

const messages = [
  { id: randomUUID(), text: 'Hi there!', user: 'Amando', added: new Date() },
  { id: randomUUID(), text: 'Hello World!', user: 'Charles', added: new Date() },
];
async function getHomepage(req, res) {
  res.render('index', { title: 'Mini Messageboard', messages });
}

async function getMessageForm(req, res) {
  res.render('form', { title: 'Message Form' });
}

async function createMessage(req, res) {
  const { text, user } = req.body;
  messages.push({ id: randomUUID(), text, user, added: new Date() });
  res.redirect('/');
}
async function getMessageDetails(req, res) {
  const { id } = req.params;
  const message = messages.find((message) => message.id === id);
  if (!message) {
    throw createError(404, 'Message not found');
  }
  res.render('details', { title: 'Message Details', message });
}
module.exports = { getHomepage, getMessageForm, createMessage, getMessageDetails };
