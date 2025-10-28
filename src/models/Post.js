
const mongoose = require('mongoose');
const { Schema } = mongoose;
const PostSchema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  author: { type: Schema.Types.ObjectId, ref: 'User' },
  tags: [String],
  isPublished: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('Post', PostSchema);
