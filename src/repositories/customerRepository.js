function customerRepository(db) {
  return {
    findAll() {
      return db
        .prepare(
          `SELECT id, name, phone, balance
           FROM customers
           ORDER BY id`
        )
        .all();
    },
  };
}

module.exports = { customerRepository };
