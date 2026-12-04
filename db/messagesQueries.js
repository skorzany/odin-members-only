import pool from './pool.js';

// ===== CREATE =====
export async function addMessage({ user_id, title, content }) {
  await pool.query(
    'INSERT INTO messages (user_id, title, content) VALUES ($1, $2, $3);',
    [user_id, title, content],
  );
}

// ===== READ =====
export async function getAllMessages() {
  const { rows } = await pool.query(`
    SELECT title
           ,content
           ,added
           ,user_id
           ,email
           ,first_name
           ,last_name
    FROM   messages
           JOIN users
           ON messages.user_id = users.id
    ORDER BY added;
  `);
  return rows;
}

// ===== UPDATE ===== - unused
// ===== DELETE ===== - unused
