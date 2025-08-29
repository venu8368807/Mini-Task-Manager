const Task = require('../models/Task');

exports.overview = async (req, res, next) => {
  try {
    const baseMatch = req.user.role === 'admin' ? {} : { $or: [{ createdBy: req.user._id }, { assignee: req.user._id }] };

    const now = new Date();
    const [byStatus, overdue, byPriority] = await Promise.all([
      Task.aggregate([
        { $match: baseMatch },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      Task.countDocuments({ ...baseMatch, dueDate: { $lt: now }, status: { $ne: 'done' } }),
      Task.aggregate([
        { $match: baseMatch },
        { $group: { _id: '$priority', count: { $sum: 1 } } },
      ]),
    ]);

    res.json({
      byStatus: Object.fromEntries(byStatus.map((s) => [s._id, s.count])),
      overdue,
      byPriority: Object.fromEntries(byPriority.map((p) => [p._id, p.count])),
    });
  } catch (err) {
    next(err);
  }
};


