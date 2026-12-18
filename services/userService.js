import bcrypt from 'bcryptjs';

import * as db from '../db/usersQueries.js';

const PREFIX = '[userService]';
const SALT_LENGTH = 10;

// ===== CREATE =====
export const createUser = async (userData) => {
  const newUser = {
    email: userData.username,
    first_name: userData.firstName,
    last_name: userData.lastName,
    admin_rights: userData.admin,
    password: await bcrypt.hash(userData.password, SALT_LENGTH),
  };
  console.log(`${PREFIX} Add user: "${newUser.email}"...`);
  await db.addUser(newUser);
};

// ===== READ =====
export const findUserId = async (userId) => {
  console.log(`${PREFIX} Search for userId: ${userId}...`);
  return await db.getUserById(userId);
};

export const findUsername = async (username) => {
  console.log(`${PREFIX} Search for username: "${username}"...`);
  return await db.getUserByEmail(username);
};

// ===== UPDATE =====
export const changeStatus = async (userId) => {
  console.log(`${PREFIX} Change status for userId: ${userId}...`);
  await db.changeStatus(userId);
};

// ===== DELETE ===== - unused
