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
    SELECT messages.id
           ,title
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

export async function getMessage(messageId) {
  const { rows } = await pool.query('SELECT 1 FROM messages WHERE id = $1;', [
    messageId,
  ]);
  return rows[0] ?? null;
}

// ===== UPDATE ===== - unused
// ===== DELETE =====
export async function deleteMessage(messageId) {
  await pool.query('DELETE FROM messages WHERE id = $1;', [messageId]);
}
