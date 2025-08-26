import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";
import path from "path";
import { fileURLToPath } from "url";

const router = Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const productManager = new ProductManager(path.join(__dirname, "../data/products.json"));

// GET /api/products
router.get("/", async (req, res) => {
    const products = await productManager.getProducts();
    res.json(products);
});

// GET /api/products/:pid
router.get("/:pid", async (req, res) => {
    const productId = parseInt(req.params.pid);
    const product = await productManager.getProductById(productId);
    product ? res.json(product) : res.status(404).json({ error: "Producto no encontrado" });
});

// POST /api/products
router.post("/", async (req, res) => {
    const newProduct = req.body;
    const addedProduct = await productManager.addProduct(newProduct);
    res.status(201).json(addedProduct);
});

// PUT /api/products/:pid
router.put("/:pid", async (req, res) => {
    const productId = parseInt(req.params.pid);
    const updateData = req.body;
    const updatedProduct = await productManager.updateProduct(productId, updateData);
    updatedProduct ? res.json(updatedProduct) : res.status(404).json({ error: "Producto no encontrado" });
});

// DELETE /api/products/:pid
router.delete("/:pid", async (req, res) => {
    const productId = parseInt(req.params.pid);
    const deleted = await productManager.deleteProduct(productId);
    deleted ? res.json({ message: "Producto eliminado" }) : res.status(404).json({ error: "Producto no encontrado" });
});

export default router;
