#! /usr/bin/env node

import { argv, loadEnvFile } from 'node:process';

import { Client } from 'pg';

const TABLES = [
  {
    name: 'users',
    sql: `
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
      email VARCHAR ( 255 ) UNIQUE NOT NULL,
      first_name VARCHAR ( 40 ) NOT NULL,
      last_name VARCHAR ( 40 ) NOT NULL,
      club_member BOOLEAN NOT NULL DEFAULT false,
      admin_rights BOOLEAN NOT NULL DEFAULT false,
      password TEXT NOT NULL
    )`,
  },
  {
    name: 'messages',
    sql: `
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
      user_id INTEGER REFERENCES users(id),
      title VARCHAR ( 40 ) NOT NULL,
      content VARCHAR ( 255 ) NOT NULL,
      added TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`,
  },
];

async function main() {
  loadEnvFile();
  const connectionString = argv[2] ?? process.env.CONNECTION_STRING;
  if (!connectionString) throw new Error('No connection string provided!');

  const client = new Client({ connectionString });
  try {
    await client.connect();
  } catch (error) {
    console.log('Connection error! Stopping the script');
    return;
  }

  try {
    console.log('Starting transaction...');
    await client.query('BEGIN');

    for (const table of TABLES) {
      console.log(`Creating table: ${table.name}...`);
      await client.query(table.sql);
    }

    await client.query('COMMIT');
    console.log('Transaction end. All tables created successfully!');
  } catch (error) {
    try {
      console.log('Transaction error! Reverting changes...');
      await client.query('ROLLBACK');
    } catch (rollbackError) {
      console.error(rollbackError.message);
    }
    throw error;
  } finally {
    await client.end();
  }
}

main();
