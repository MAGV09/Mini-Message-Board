const pool = require('../db/pool');

async function getAllMessages() {
  const { rows } = await pool.query('SELECT * FROM messages');
  return rows;
}
async function insertMessage(text, user) {
  await pool.query('INSERT INTO messages (text, "user") VALUES ($1,$2)', [text, user]);
}
async function getMessage(param) {
  const { rows } = await pool.query('SELECT text,"user",added FROM messages WHERE id = ($1)', [
    param,
  ]);
  return rows;
}
module.exports = {
  getAllMessages,
  insertMessage,
  getMessage,
};
