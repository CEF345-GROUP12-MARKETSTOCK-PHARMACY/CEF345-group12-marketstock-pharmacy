function restockController(service) {
  return {
    create(req, res) {
      const restock = service.create({
        ...req.body,
        userId: req.user.id,
      });

      res.status(201).json(restock);
    },
  };
}

module.exports = { restockController };
