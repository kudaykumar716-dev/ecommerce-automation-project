const Wishlist = require('../models/Wishlist'); const asyncHandler = require('../utils/asyncHandler');
const populated = (user) => Wishlist.findOne({ user }).populate('products');
exports.get = asyncHandler(async (req, res) => res.json({ success: true, wishlist: await populated(req.user._id) || { products: [] } }));
exports.toggle = asyncHandler(async (req, res) => { let wishlist = await Wishlist.findOne({ user: req.user._id }); if (!wishlist) wishlist = new Wishlist({ user: req.user._id, products: [] }); const index = wishlist.products.findIndex((id) => id.equals(req.params.productId)); if (index >= 0) wishlist.products.splice(index, 1); else wishlist.products.push(req.params.productId); await wishlist.save(); res.json({ success: true, wishlist: await populated(req.user._id) }); });
