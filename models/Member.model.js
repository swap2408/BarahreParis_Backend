const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  
    name: {
      type: String,
      required: true,
      trim: true,
    },
    middleName: {
      type: String,
      trim: true,
    },
    surname: {
      type: String,
      required: true,
      trim: true,
    },
    mobile: {
      type: String,
      required: true,
      match: /^[0-9]{10}$/, // 10 digit validation
    },
    church: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Church'
    },
    gavparivar: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Gawparivar'
    },
    familyHead: {
      type: Boolean,
      required: true,
    },
    familyHeadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Member',
    },
    relationWithFamilyHead: {
      type: String,
      required: true,
    },
    birthDate: {
      type: Date,
      required: true,
    },
    education: {
      type: String,
    },
    baptism: {
      type: Boolean,
      default: false,
    },
    confirmation: {
      type: Boolean,
      default: false,
    },
    marriage: {
      type: String,
      default: false,
    },
    marriedInChurch: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt
  }
);

module.exports = mongoose.model("Member", memberSchema);
