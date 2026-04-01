#! /usr/bin/env node
//this is a one time use script to populate the db.
const { Client } = require('pg');

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
   id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
   text VARCHAR ( 255 ),
   "user" VARCHAR ( 255 ),
   added TIMESTAMP DEFAULT NOW()
);

INSERT INTO messages (text, "user") 
VALUES ('Hi there!', 'Amando'), ('Hello mate', 'Charles');
`;

async function main() {
  console.log('seeding...');
  const client = new Client({
    connectionString: process.argv[2],
    ssl: { rejectUnauthorized: false },
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log('done');
}

main();
