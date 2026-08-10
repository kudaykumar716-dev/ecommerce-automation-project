const mongoose = require('mongoose');
const lineSchema = new mongoose.Schema({ product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true }, quantity: { type: Number, min: 1, default: 1 } }, { _id: true });
module.exports = mongoose.model('Cart', new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, required: true }, items: [lineSchema], coupon: { type: mongoose.Schema.Types.ObjectId, ref: 'Coupon' } }, { timestamps: true }));
