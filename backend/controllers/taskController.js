const Task = require("../models/Task");

// GET TASKS (SORT BY ORDER)
exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ userId: req.userId }).sort({
    order: 1,
  });
  res.json(tasks);
};

// CREATE TASK (ADD AT END)
exports.createTask = async (req, res) => {
  const count = await Task.countDocuments({
    userId: req.userId,
  });

  const task = await Task.create({
    ...req.body,
    userId: req.userId,
    order: count, // new task goes to bottom
  });

  res.json(task);
};

// UPDATE TASK
exports.updateTask = async (req, res) => {
  await Task.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Task updated" });
};

// DELETE TASK
exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
};

// 🔥 UPDATE ORDER (NEW API)
exports.updateOrder = async (req, res) => {
  const updates = req.body; // [{_id, order}]

  const bulkOps = updates.map((task) => ({
    updateOne: {
      filter: { _id: task._id },
      update: { order: task.order },
    },
  }));

  await Task.bulkWrite(bulkOps);
  res.json({ message: "Order updated" });
};
