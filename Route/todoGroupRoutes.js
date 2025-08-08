const express = require('express');
const router = express.Router();
const auth = require('../Middelware/authMiddleware');
const {
  addGroup,
  getGroups,
  toggleGroupComplete,
  deleteGroup
} = require('../Controller/todoGroupController');

router.post('/', auth, addGroup);
router.get('/', auth, getGroups);
router.put('/:id', auth, toggleGroupComplete);
router.delete('/:id', auth, deleteGroup);

module.exports = router;
