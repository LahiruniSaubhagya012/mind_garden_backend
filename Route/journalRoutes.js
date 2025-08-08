const express = require('express');
const router = express.Router();
const auth = require('../Middelware/authMiddleware');
const { addEntry, getEntries, deleteEntry } = require('../Controller/journalController');

router.post('/', auth, addEntry);
router.get('/', auth, getEntries);
router.delete('/:id', auth, deleteEntry);

module.exports = router;