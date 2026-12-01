const { customAlphabet } = require('nanoid');

const generateJoinCode = customAlphabet('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 8);

module.exports = { generateJoinCode };