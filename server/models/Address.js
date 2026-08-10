const mongoose = require('mongoose');
module.exports = mongoose.model('Address', new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, label: String, fullName: String, phone: String, line1: String, line2: String, city: String, state: String, postalCode: String, country: String, isDefault: Boolean }, { timestamps: true }));
