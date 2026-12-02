const express = require("express");
const { AppError } = require("./errors");

const { productRepository } = require("./repositories/productRepository");
const { productService } = require("./services/productService");
const { productController } = require("./controllers/productController");
const { productRoutes } = require("./routes/products");

const { saleRepository } = require("./repositories/saleRepository");
const { saleService } = require("./services/saleService");
const { saleController } = require("./controllers/saleController");
const { saleRoutes } = require("./routes/sales");

const { customerRepository } = require("./repositories/customerRepository");
const { customerService } = require("./services/customerService");
const { customerController } = require("./controllers/customerController");
const { customerRoutes } = require("./routes/customers");

const { restockRepository } = require("./repositories/restockRepository");
const { restockService } = require("./services/restockService");
const { restockController } = require("./controllers/restockController");
const { restockRoutes } = require("./routes/restocks");

const { authRoutes } = require("./routes/auth");
const { authenticate } = require("./middleware/auth");

function createApp(db) {
  const app = express();

  app.use(express.json());
  app.use(express.static(require("node:path").join(__dirname, "../public")));
  app.use("/api", authenticate());

  app.use("/api/auth", authRoutes(db));

  const productRepo = productRepository(db);
  const products = productController(productService(productRepo));
  app.use("/api/products", productRoutes(products));

  const sales = saleController(saleService(saleRepository(db)));
  app.use("/api/sales", saleRoutes(sales));

  const customers = customerController(customerService(customerRepository(db)));
  app.use("/api/customers", customerRoutes(customers));

  const restocks = restockController(
    restockService(restockRepository(db, productRepo)),
  );
  app.use("/api/restocks", restockRoutes(restocks));

  // Every thrown error ends up here. Express needs all four parameters.
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err instanceof AppError) {
      return res
        .status(err.status)
        .json({ error: err.code, message: err.message });
    }

    if (err.type === "entity.parse.failed") {
      return res
        .status(400)
        .json({ error: "VALIDATION_ERROR", message: "Invalid JSON" });
    }

    console.error(err);
    res
      .status(500)
      .json({ error: "INTERNAL", message: "Something went wrong" });
  });

  return app;
}

module.exports = { createApp };
