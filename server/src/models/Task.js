const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema(
  {
    action: { type: String, enum: ['create', 'update', 'delete'], required: true },
    actor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    at: { type: Date, default: Date.now },
    changes: { type: Object },
  },
  { _id: false }
);

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    status: { type: String, enum: ['todo', 'in-progress', 'done'], default: 'todo', index: true },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium', index: true },
    dueDate: { type: Date },
    tags: [{ type: String, trim: true, index: true }],
    assignee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    activity: [activitySchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Task', taskSchema);


