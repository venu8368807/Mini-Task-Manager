const createError = require('http-errors');
const { validationResult } = require('express-validator');
const Task = require('../models/Task');

function canManageTask(user, task) {
  if (user.role === 'admin') return true;
  return task.createdBy.toString() === user._id.toString();
}

exports.createTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) throw createError(400, 'Invalid input');
    const data = req.body;
    const task = await Task.create({
      ...data,
      createdBy: req.user._id,
      assignee: data.assignee || req.user._id,
      activity: [{ action: 'create', actor: req.user._id }],
    });
    res.status(201).json({ task });
  } catch (err) {
    next(err);
  }
};

exports.getTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findById(id).populate('assignee', '_id name email');
    if (!task) throw createError(404, 'Task not found');
    if (!canManageTask(req.user, task)) throw createError(403, 'Forbidden');
    res.json({ task });
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) throw createError(400, 'Invalid input');
    const { id } = req.params;
    const existing = await Task.findById(id);
    if (!existing) throw createError(404, 'Task not found');
    if (!canManageTask(req.user, existing)) throw createError(403, 'Forbidden');
    const changes = req.body;
    Object.assign(existing, changes);
    existing.activity.push({ action: 'update', actor: req.user._id, changes });
    await existing.save();
    res.json({ task: existing });
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await Task.findById(id);
    if (!existing) throw createError(404, 'Task not found');
    if (!canManageTask(req.user, existing)) throw createError(403, 'Forbidden');
    await existing.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
};

exports.listTasks = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      priority,
      q,
      sort = '-createdAt',
      assignee,
      dueBefore,
      dueAfter,
      tags,
    } = req.query;

    const filter = {};
    if (req.user.role !== 'admin') {
      filter.$or = [{ createdBy: req.user._id }, { assignee: req.user._id }];
    }
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (assignee) filter.assignee = assignee;
    if (q) filter.title = { $regex: q, $options: 'i' };
    if (dueBefore || dueAfter) {
      filter.dueDate = {};
      if (dueBefore) filter.dueDate.$lte = new Date(dueBefore);
      if (dueAfter) filter.dueDate.$gte = new Date(dueAfter);
    }
    if (tags) {
      const tagList = Array.isArray(tags) ? tags : String(tags).split(',');
      filter.tags = { $in: tagList };
    }

    const pageNum = Number(page) || 1;
    const pageSize = Math.min(Number(limit) || 10, 100);

    const [items, total] = await Promise.all([
      Task.find(filter)
        .populate('assignee', '_id name email')
        .sort(sort)
        .skip((pageNum - 1) * pageSize)
        .limit(pageSize),
      Task.countDocuments(filter),
    ]);

    res.json({
      items,
      page: pageNum,
      limit: pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
    });
  } catch (err) {
    next(err);
  }
};


