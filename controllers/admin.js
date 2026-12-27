const { Product } = require("../models");
const { getIO } = require("../utils/socket");

exports.getAddProduct = (req, res) => {
  res.render("admin/add-product", { pageTitle: "Add Product" });
};

exports.postAddProduct = async (req, res) => {
  const { productName, price, imageUrl, description } = req.body;

  const product = await Product.create({
    title: productName,
    price,
    imageUrl,
    description,
    userId: req.user._id,
  });

  getIO().emit("product:created", {
    id: product._id.toString(),
    title: product.title,
    price: product.price,
    imageUrl: product.imageUrl,
    description: product.description,
  });

  res.redirect("/shop/products");
};

const notFound = (res) =>
  res.status(404).render("404", { pageTitle: "Product Not Found" });

exports.getEditProduct = async (req, res) => {
  const product = await Product.findByIdSafe(req.params.id);
  if (!product) return notFound(res);
  res.render("admin/add-product", { pageTitle: "Edit Product", product });
};

exports.postEditProduct = async (req, res) => {
  const { productName, price, imageUrl, description } = req.body;
  const updated = await Product.updateById(req.params.id, {
    title: productName,
    price,
    imageUrl,
    description,
  });
  if (!updated) return notFound(res);
  res.redirect("/shop/products");
};

exports.postDeleteProduct = async (req, res) => {
  const deleted = await Product.deleteById(req.params.id);
  if (!deleted) return notFound(res);
  res.redirect("/shop/products");
};
