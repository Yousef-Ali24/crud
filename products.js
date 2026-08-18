const express = require("express");
const fs = require("fs/promises");
const router = express.Router();
const file = "./product.json";



// ================= CREATE PRODUCT =================


async function createProduct(product) {
  const data = await fs.readFile(file, "utf-8");
  const products = JSON.parse(data);
  products.push(product);

  await fs.writeFile(file,JSON.stringify(products, null, 2) );
  return product;
}


// ================= GET ALL PRODUCTS =================

async function getAllProducts() {
  const data = await fs.readFile(file, "utf-8");

  const products = JSON.parse(data);

  return products;
}


// ================= GET PRODUCT BY ID =================

async function getProductById(id) {
  const data = await fs.readFile(file, "utf-8");
  const products = JSON.parse(data);

  const product = products.find(
    product => product.id == id
  );

  return product;
}


//?? ================= UPDATE PRODUCT =================

async function updateProduct(id, update) {
  const data = await fs.readFile(file, "utf-8");
  const products = JSON.parse(data);
  const product = products.find(
    product => product.id == id
  );

  if (!product) {
    return null;
  }

  product.name = update.name;
  product.desc = update.desc;
  product.price = update.price;

  await fs.writeFile(file,JSON.stringify(products, null, 2) );

  return product;
}


//!! ================= DELETE PRODUCT =================

async function deleteProduct(id) {
  const data = await fs.readFile(file, "utf-8");

  const products = JSON.parse(data);

  const newProducts = products.filter(
    product => product.id != id
  );

  if (products.length === newProducts.length) {
    return null;
  }

  await fs.writeFile(
    file,
    JSON.stringify(newProducts, null, 2)
  );

  return true;
}


//????? ================= ROUTES =================


// GET ALL
router.get("/", async (req, res) => {
  try {
    const products = await getAllProducts();

    res.status(200).json(products);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// GET BY ID
router.get("/:id", async (req, res) => {
  try {
    const product = await getProductById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json(product);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// CREATE
router.post("/", async (req, res) => {
  try {
    const product = await createProduct(req.body);

    res.status(201).json(product);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// UPDATE
router.put("/:id", async (req, res) => {
  try {
    const product = await updateProduct(
      req.params.id,
      req.body
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json(product);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// DELETE
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await deleteProduct(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json({
      message: "Product deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


module.exports = router;