const Address = require('../models/Address'); const asyncHandler = require('../utils/asyncHandler'); const ApiError = require('../utils/apiError');
exports.list = asyncHandler(async (req, res) => res.json({ success: true, addresses: await Address.find({ user: req.user._id }) }));
exports.create = asyncHandler(async (req, res) => res.status(201).json({ success: true, address: await Address.create({ ...req.body, user: req.user._id }) }));
exports.remove = asyncHandler(async (req, res) => { const address = await Address.findOneAndDelete({ _id: req.params.id, user: req.user._id }); if (!address) throw new ApiError(404, 'Address not found'); res.status(204).end(); });
