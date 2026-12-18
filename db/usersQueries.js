import pool from './pool.js';

// ===== CREATE =====
export async function addUser({
  email,
  first_name,
  last_name,
  admin_rights,
  password,
}) {
  await pool.query(
    'INSERT INTO users (email, first_name, last_name, admin_rights, password) VALUES ($1, $2, $3, $4, $5);',
    [email, first_name, last_name, admin_rights, password],
  );
}

// ===== READ =====
export async function getUserByEmail(email) {
  const { rows } = await pool.query(
    'SELECT * FROM users WHERE email = $1 LIMIT 1;',
    [email],
  );
  return rows[0] ?? null;
}

export async function getUserById(userId) {
  const { rows } = await pool.query('SELECT * FROM users WHERE id = $1;', [
    userId,
  ]);
  return rows[0] ?? null;
}

// ===== UPDATE =====
export async function changeStatus(userId) {
  await pool.query(
    'UPDATE users SET club_member = NOT club_member WHERE id = $1;',
    [userId],
  );
}

// ===== DELETE ===== - unused
