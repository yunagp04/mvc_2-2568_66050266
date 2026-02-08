const { loadDB, saveDB } = require('./db');

exports.getAll = () => {
  const db = loadDB();
  return db.complaints;
};

exports.getById = (id) => {
  const db = loadDB();
  return db.complaints.find(c => c.id == id);
};

exports.updateStatus = (id, status) => {
  const db = loadDB();
  const c = db.complaints.find(c => c.id == id);
  if (c) c.status = status;
  saveDB(db);
};

exports.getByStallId = (stallId) => {
  const db = loadDB();
  return db.complaints.filter(c => c.stallId == stallId);
};
