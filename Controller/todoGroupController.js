const TodoGroup = require('../Model/TodoGroup');

exports.addGroup = async (req, res) => {
  try {
    const { title, tasks } = req.body;
    const group = new TodoGroup({
      title,
      tasks,
      user: req.user.id
    });
    await group.save();
    res.json(group);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.getGroups = async (req, res) => {
  try {
    const groups = await TodoGroup.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(groups);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.toggleGroupComplete = async (req, res) => {
  try {
    const group = await TodoGroup.findById(req.params.id);
    if (!group) return res.status(404).json({ msg: 'Group not found' });

    const newStatus = req.body.completed;
    group.tasks.forEach(t => t.completed = newStatus);
    await group.save();
    res.json(group);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.deleteGroup = async (req, res) => {
  try {
    await TodoGroup.findByIdAndDelete(req.params.id);
    res.json({ message: 'Group deleted' });
  } catch (err) {
    res.status(500).send('Server error');
  }
};
