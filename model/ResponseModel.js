const { loadDB, saveDB } = require('./db');

exports.getByComplaintId = (complaintId) => {
  const db = loadDB();
  return db.responses.filter(r => r.complaintId == complaintId);
};

exports.add = (complaintId, message) => {
  const db = loadDB();
  db.responses.push({
    complaintId,
    date: new Date().toISOString().split('T')[0],
    message
  });
  saveDB(db);
};
