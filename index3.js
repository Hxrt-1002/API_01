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

/* --------------------------- 
     GET all products ----------------------------*/

app.get("/products", (req, res) => {
  res.json(products);
});

/* --------------------------- 
       POST create product ----------------------------*/
app.post("/products", (req, res) => {
  const newProduct = req.body;

  // Check duplicate ID
  const exists = products.some((p) => p.id === newProduct.id);
  if (exists) {
    return res.status(400).json({
      error: true,
      message: "Duplicate ID not allowed",
    });
  }

  products.push(newProduct);
  res.json({ message: "created", data: newProduct });
});

/* --------------------------- 
       PUT update product ----------------------------*/
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  const updated = req.body;

  // If student tries to change the ID, check if new ID already exists
  if (updated.id !== id) {
    const duplicate = products.some((p) => p.id === updated.id);
    if (duplicate) {
      return res.status(400).json({
        error: true,
        message: "Cannot update to an existing ID",
      });
    }
  }

  products[index] = updated;
  res.json({ message: "updated", data: updated });
});

/* --------------------------- 
       DELETE product ----------------------------*/
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  products = products.filter((p) => p.id !== id);
  res.json({ message: "deleted" });
});

147;

/* --------------------------- 
        START SERVER ----------------------------*/
app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});
