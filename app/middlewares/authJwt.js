const jwt = require("jsonwebtoken");
const config = require("../config/auth.config.js");
const db = require("../models");
const User = db.user;
const Role = db.role;

verifyToken = (req, res, next) => {
  let token = req.session.token || req.headers["x-access-token"];

  if (!token) {
    return res.status(403).send({ message: "No token provided!" });
  }

  jwt.verify(token, config.secret, (err, decoded) => {
    if (err) {
      return res.status(401).send({
        message: "Unauthorized!",
      });
    }
    req.userId = decoded.id;
    next();
  });
};

const checkRole = (roleName) => (req, res, next) => {
  User.findById(req.userId).exec((err, user) => {
    if (err) return res.status(500).send({ message: err });
    if (!user) return res.status(404).send({ message: "User not found" });

    Role.find({ _id: { $in: user.roles } }, (err, roles) => {
      if (err) return res.status(500).send({ message: err });

      for (let i = 0; i < roles.length; i++) {
        if (roles[i].name === roleName) {
          next();
          return;
        }
      }

      res.status(403).send({ message: `Require ${roleName} Role!` });
    });
  });
};

const authJwt = {
  verifyToken,
  isAdmin: checkRole("admin"),
  isStudent: checkRole("student"),
  isCompany: checkRole("company"),
  isCoordinator: checkRole("coordinator"),
};

module.exports = authJwt;
