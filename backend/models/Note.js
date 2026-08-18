const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: 100,
    },
    content: {
      type: String,
      trim: true,
      default: '',
      maxlength: 5000,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Note', noteSchema);
