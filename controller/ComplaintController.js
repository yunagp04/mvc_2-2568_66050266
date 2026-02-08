const { log } = require('console');
const Complaint = require('../model/ComplaintModel');
const Response = require('../model/ResponseModel');
const Stall = require('../model/StallModel');

exports.list = (req, res) => {
  const complaints = Complaint.getAll();
  const stalls = Stall.getAll();
  const stallMap = {};
  stalls.forEach(s => {
    stallMap[s.id] = s.name;
  });

  const result = complaints.map(c => ({
    ...c,
    stallName: stallMap[c.stallId] || 'ไม่ทราบชื่อร้าน'
  }));

  res.render('complaint', {
    complaints: result
  });
};

exports.detail = (req, res) => {
  const complaint = Complaint.getById(req.params.id);
  const responses = Response.getByComplaintId(req.params.id);

  res.render('complaint_details', {
    complaint,
    responses
  });

  console.log(complaint);
};

exports.responseForm = (req, res) => {
  const id = req.params.id;

  res.render('response_form', {
    id: id
  });
};


exports.submitResponse = (req, res) => {
  Response.add(req.params.id, req.body.message);
  Complaint.updateStatus(req.params.id, 'ดำเนินการแล้ว');
  res.redirect(`/complaints/${req.params.id}`);
};

exports.stallSummary = (req, res) => {
  const stalls = Stall.getStallComplaintSummary();
  res.render('stall', { stalls });
};

exports.stallComplaints = (req, res) => {
  const stallId = req.params.id;
  const complaints = Complaint.getByStallId(stallId);

  res.render('stall_complaints', {
    stallId,
    complaints
  });
};