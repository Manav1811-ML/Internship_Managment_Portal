const db = require("../models");
const Internship = db.internship;
const Company = db.company;

exports.createStatus = (req, res) => {
  const internship = new Internship({
    title: req.body.title,
    description: req.body.description,
    stipend: req.body.stipend,
    location: req.body.location,
    duration: req.body.duration,
    deadline: req.body.deadline,
    skills: req.body.skills,
    category: req.body.category,
    company: req.body.companyId, // Should be passed from frontend or derived from auth
    status: "Open"
  });

  internship.save((err, internship) => {
    if (err) {
      res.status(500).send({ message: err });
      return;
    }
    res.send({ message: "Internship was posted successfully!", id: internship._id });
  });
};

exports.findAll = (req, res) => {
  Internship.find({ status: "Open" })
    .populate("company", "companyName location industry")
    .exec((err, internships) => {
      if (err) {
        res.status(500).send({ message: err });
        return;
      }
      res.status(200).send(internships);
    });
};

exports.findOne = (req, res) => {
  Internship.findById(req.params.id)
    .populate("company")
    .exec((err, internship) => {
      if (err) {
        res.status(500).send({ message: err });
        return;
      }
      if (!internship) return res.status(404).send({ message: "Internship Not found." });
      res.status(200).send(internship);
    });
};
