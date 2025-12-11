const { nanoid } = require("nanoid");
// Ensure you installed nanoid@3 for CommonJS support

const generateSlug = () => {
  return nanoid(6); // Returns a 6-char ID like "Rd9_a1"
};

module.exports = generateSlug;
