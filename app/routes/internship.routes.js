const { authJwt } = require("../middlewares");
const controller = require("../controllers/internship.controller");

module.exports = function(app) {
  app.use(function(req, res, next) {
    res.header(
      "Access-Control-Allow-Headers",
      "Origin, Content-Type, Accept"
    );
    next();
  });

  app.get("/api/internships", controller.findAll);

  app.get("/api/internships/:id", controller.findOne);

  app.post(
    "/api/internships",
    [authJwt.verifyToken, authJwt.isCompany], // Only companies can post
    controller.createStatus
  );
};
