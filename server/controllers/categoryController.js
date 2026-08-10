const Category = require('../models/Category');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/apiError');
exports.list = asyncHandler(async (req, res) => res.json({ success: true, categories: await Category.find().sort('name') }));
exports.create = asyncHandler(async (req, res) => res.status(201).json({ success: true, category: await Category.create(req.body) }));
exports.update = asyncHandler(async (req, res) => { const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true }); if (!category) throw new ApiError(404, 'Category not found'); res.json({ success: true, category }); });
exports.remove = asyncHandler(async (req, res) => { await Category.findByIdAndDelete(req.params.id); res.status(204).end(); });
