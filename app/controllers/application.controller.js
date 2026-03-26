const db = require("../models");
const Application = db.application;
const Student = db.student;

exports.apply = (req, res) => {
  const application = new Application({
    student: req.body.studentId, // From logged in user's student profile
    internship: req.body.internshipId,
    status: "Applied"
  });

  application.save((err, application) => {
    if (err) {
      res.status(500).send({ message: err });
      return;
    }
    res.send({ message: "Application submitted successfully", id: application._id });
  });
};

exports.updateStatus = (req, res) => {
  const application_id = req.params.id;
  Application.findByIdAndUpdate(application_id, {
    status: req.body.status,
    remarks: req.body.remarks,
    approvalFromFaculty: req.body.approvalFromFaculty,
    approvalFromAdmin: req.body.approvalFromAdmin
  }, { new: true }, (err, app) => {
    if (err) {
      res.status(500).send({ message: err });
      return;
    }
    if (!app) return res.status(404).send({ message: "Application Not found." });
    res.status(200).send({ message: "Application status updated", application: app });
  });
};

exports.getStudentApplications = (req, res) => {
  Application.find({ student: req.params.studentId })
    .populate("internship")
    .exec((err, apps) => {
      if (err) {
        res.status(500).send({ message: err });
        return;
      }
      res.status(200).send(apps);
    });
};
