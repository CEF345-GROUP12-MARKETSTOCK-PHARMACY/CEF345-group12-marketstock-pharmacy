function customerService(repository) {
  return {
    list({ owing = false } = {}) {
      const customers = repository.findAll();

      if (owing) {
        return customers.filter((customer) => customer.balance > 0);
      }

      return customers;
    },
  };
}

module.exports = { customerService };
