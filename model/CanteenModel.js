const { loadDB } = require('./db');

exports.getAll = () => {
  const db = loadDB();
  return db.canteens;
};
