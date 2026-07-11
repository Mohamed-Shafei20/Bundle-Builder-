import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(__filename);

const products = JSON.parse(fs.readFileSync("./data/products.json", "utf8"));
const CART_FILE_PATH = path.join(_dirname, "data", "cart.json");

const app = express();

app.use(cors());
app.use(express.json());

// Get all products
app.get("/api/products", (req, res) => {
  res.json(products);
});

// Get cart data
app.get("/api/cart", (req, res) => {
  try {
    const cartData = JSON.parse(fs.readFileSync(CART_FILE_PATH, "utf8"));
    res.json(cartData);
  } catch (error) {
    console.error("Error reading cart:", error);
    res.status(500).json({ error: "Failed to load cart" });
  }
});

// Save cart data
app.post("/api/cart", (req, res) => {
  try {
    const cartData = req.body;
    fs.writeFileSync(CART_FILE_PATH, JSON.stringify(cartData, null, 2));
    res.json({ success: true, message: "Cart saved successfully" });
  } catch (error) {
    console.error("Error saving cart:", error);
    res.status(500).json({ error: "Failed to save cart" });
  }
});

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});
