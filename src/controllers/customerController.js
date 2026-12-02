function customerController(service) {
  return {
    list(req, res) {
      const owing = req.query.owing === "true";

      res.json(service.list({ owing }));
    },
  };
}

module.exports = { customerController };
