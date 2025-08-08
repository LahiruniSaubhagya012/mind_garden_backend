const Journal = require('../Model/Journal');
exports.addEntry = async (req, res) => {
  const { text } = req.body;

  try {
    const newEntry = new Journal({
      text,
      user: req.user.id,
    });

    const journal = await newEntry.save();
    res.json(journal);
  } catch (err) {
    res.status(500).send('Server Error');
  }
};
exports.getEntries = async (req, res) => {
   try {
    const journals = await Journal.find({ user: req.user.id }).sort({ date: -1 });
    res.json(journals);
  } catch (err) {
    res.status(500).send('Server Error');
  }
};
exports.deleteEntry = async (req, res) => {
  try {
    const journal = await Journal.findById(req.params.id);

    if (!journal) return res.status(404).json({ msg: 'Journal not found' });
    if (journal.user.toString() !== req.user.id)
      return res.status(401).json({ msg: 'User not authorized' });

    await journal.deleteOne();
    res.json({ msg: 'Journal removed' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
};