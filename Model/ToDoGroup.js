const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  task: String,
  dueDate: Date,
  completed: { type: Boolean, default: false }
});

const TodoGroupSchema = new mongoose.Schema({
  title: String,
  tasks: [TaskSchema],
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('TodoGroup', TodoGroupSchema);
