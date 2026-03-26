const { authJwt } = require("../middlewares");
const controller = require("../controllers/application.controller");

module.exports = function(app) {
  app.use(function(req, res, next) {
    res.header(
      "Access-Control-Allow-Headers",
      "Origin, Content-Type, Accept"
    );
    next();
  });

  app.post(
    "/api/applications/apply",
    [authJwt.verifyToken, authJwt.isStudent],
    controller.apply
  );

  app.get(
    "/api/applications/my/:studentId",
    [authJwt.verifyToken, authJwt.isStudent],
    controller.getStudentApplications
  );

  app.patch(
    "/api/applications/:id",
    [authJwt.verifyToken], // Both company and faculty can update (need refined logic inside controller for RBAC)
    controller.updateStatus
  );
};
