const { ValidationError } = require("../errors");

function restockService(repo) {
  function create(input) {
    const { productId, quantity, unitCost, supplier, userId } = input || {};

    if (!Number.isInteger(productId) || productId <= 0) {
      throw new ValidationError(
        "productId is required and must be a positive whole number",
      );
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new ValidationError("quantity must be a positive whole number");
    }

    if (!Number.isInteger(unitCost) || unitCost < 0) {
      throw new ValidationError("unitCost must be a whole number, 0 or more");
    }

    if (!Number.isInteger(userId) || userId <= 0) {
      throw new ValidationError("A valid logged-in user is required");
    }

    return repo.createRestock({
      productId,
      quantity,
      unitCost,
      supplier,
      userId,
    });
  }

  return { create };
}

module.exports = { restockService };
