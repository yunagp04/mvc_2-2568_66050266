const { loadDB } = require('./db');

exports.getAll = () => {
  const db = loadDB();
  return db.stalls;
};


exports.getStallComplaintSummary = () => {
  const db = loadDB();

  return db.stalls.map(stall => {
    const count = db.complaints.filter(
      c => c.stallId == stall.id
    ).length;

    return {
      id: stall.id,
      name: stall.name,
      canteenId: stall.canteenId,
      complaintCount: count
    };
  });
};
