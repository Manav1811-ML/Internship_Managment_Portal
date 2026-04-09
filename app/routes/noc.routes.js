const { authJwt } = require("../middlewares");
const controller = require("../controllers/noc.controller");

module.exports = function(app) {
  app.use(function(req, res, next) {
    res.header(
      "Access-Control-Allow-Headers",
      "Origin, Content-Type, Accept"
    );
    next();
  });

  // Student requests NOC
  app.post(
    "/api/noc/request",
    [authJwt.verifyToken, authJwt.isStudent],
    controller.requestNOC
  );

  // Coordinator gets all NOC requests
  app.get(
    "/api/noc/all",
    [authJwt.verifyToken, authJwt.isCoordinator],
    controller.getNOCRequests
  );

  // Coordinator approves NOC and generates PDF
  app.post(
    "/api/noc/approve/:id",
    [authJwt.verifyToken, authJwt.isCoordinator],
    controller.approveNOC
  );
};
