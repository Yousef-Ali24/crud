const express = require("express");
const app = express();
const productRoutes = require("./products");
const port = 3000;
app.use(express.json());

app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("API is running");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});