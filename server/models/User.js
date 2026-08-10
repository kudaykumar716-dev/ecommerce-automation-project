const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { ROLES } = require('../config/constants');
const addressSchema = new mongoose.Schema({ label: String, fullName: String, phone: String, line1: String, line2: String, city: String, state: String, postalCode: String, country: { type: String, default: 'India' }, isDefault: Boolean }, { _id: true });
const userSchema = new mongoose.Schema({ name: { type: String, required: true, trim: true }, email: { type: String, required: true, unique: true, lowercase: true, trim: true }, password: { type: String, required: true, minlength: 8, select: false }, role: { type: String, enum: ROLES, default: 'customer' }, avatar: String, addresses: [addressSchema], resetToken: String, resetTokenExpires: Date }, { timestamps: true });
userSchema.pre('save', async function (next) { if (!this.isModified('password')) return next(); this.password = await bcrypt.hash(this.password, 12); next(); });
userSchema.methods.matchesPassword = function (password) { return bcrypt.compare(password, this.password); };
module.exports = mongoose.model('User', userSchema);
