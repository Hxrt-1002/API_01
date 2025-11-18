const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/* --------------------------- 
   In-Memory Product Database ----------------------------*/
let products = [
  { id: 1, name: "Coke", price: 20 },
  { id: 2, name: "Pepsi", price: 18 },
];

/* --------------------------- 
            ROUTES ----------------------------*/

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

/* 4.2 GET all products */
app.get("/products", (req, res) => {
  res.json(products);
});

/* 4.3 POST create product */
app.post("/products", (req, res) => {
  const newProduct = req.body;
  products.push(newProduct);
  res.json({ message: "created", data: newProduct });
});

/* 4.4 PUT update product */
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  products[index] = req.body;
  res.json({ message: "updated", data: products[index] });
});

/* 4.5 DELETE product */
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  products = products.filter((p) => p.id !== id);
  res.json({ message: "deleted" });
});

/* 4.6 get product by id */
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

/* ---------------------------
START SERVER ----------------------------*/
app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});
