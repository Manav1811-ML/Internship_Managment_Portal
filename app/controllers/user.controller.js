exports.adminBoard = (req, res) => {
  res.status(200).send("Admin Content.");
};

exports.facultyBoard = (req, res) => {
  res.status(200).send("Faculty Content.");
};

exports.studentBoard = (req, res) => {
  res.status(200).send("Student Content.");
};
