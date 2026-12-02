const { NotFoundError } = require("../errors");

function restockRepository(db, products) {
  function createRestock(input) {
    const { productId, quantity, unitCost, supplier, userId } = input;

    db.exec("BEGIN TRANSACTION");

    try {
      const product = products.findById(productId);

      if (!product) {
        throw new NotFoundError(`No product with id ${productId}`);
      }

      products.increaseStock(productId, quantity);

      const result = db
        .prepare(
          `INSERT INTO restocks
           (product_id, quantity, unit_cost, supplier, user_id)
           VALUES (?, ?, ?, ?, ?)`,
        )
        .run(productId, quantity, unitCost, supplier || null, userId);

      const saved = db
        .prepare("SELECT * FROM restocks WHERE id = ?")
        .get(result.lastInsertRowid);

      db.exec("COMMIT");

      return {
        id: saved.id,
        productId: saved.product_id,
        quantity: saved.quantity,
        unitCost: saved.unit_cost,
        supplier: saved.supplier,
        userId: saved.user_id,
        createdAt: saved.created_at,
      };
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  }

  return { createRestock };
}

module.exports = { restockRepository };
