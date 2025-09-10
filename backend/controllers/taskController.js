const taskService = require("../services/taskService");

const getTasks = async (req, res, next) => {
  try {
    const filters = req.query;
    const tasks = await taskService.fetchAndFilterTasks(filters);
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
};
