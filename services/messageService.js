import * as db from '../db/messagesQueries.js';

const MASKED_VALUE = '####';
const PREFIX = '[messageService]';
const cache = { values: null };

// ===== CREATE =====
export const createMessage = async (msgData) => {
  console.log(
    `${PREFIX} Create message: "${msgData.title}" by userId: ${msgData.user_id}...`,
  );
  await db.addMessage(msgData);
  cache.values = null;
  console.log(`${PREFIX} Cache clear.`);
};

// ===== READ =====
export const getAllMessages = async (userData) => {
  if (cache.values === null) {
    console.log(`${PREFIX} Cache update.`);
    cache.values = await db.getAllMessages();
  }
  console.log(`${PREFIX} Cache read.`);
  return cache.values.map((msgObj) => {
    if (
      userData.admin_rights ||
      userData.club_member ||
      userData.id === msgObj.user_id
    )
      return msgObj;
    return {
      ...msgObj,
      email: MASKED_VALUE,
      first_name: MASKED_VALUE,
      last_name: MASKED_VALUE,
    };
  });
};

export const getMessage = async (messageId) => {
  console.log(`${PREFIX} Search for message with id: ${messageId}...`);
  return await db.getMessage(messageId);
};

// ===== UPDATE ===== - unused
// ===== DELETE =====
export const deleteMessage = async (messageId) => {
  console.log(`${PREFIX} Delete message with id: ${messageId}...`);
  await db.deleteMessage(messageId);
  cache.values = null;
  console.log(`${PREFIX} Cache clear.`);
};
