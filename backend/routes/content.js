const express = require('express');
const router = express.Router();
const contentController = require('../controllers/contentController');
const authMiddleware = require('../middleware/auth');

// 获取内容列表
router.get('/', authMiddleware, contentController.getContents);

// 获取内容详情
router.get('/:id', authMiddleware, contentController.getContentById);

// 创建内容
router.post('/', authMiddleware, contentController.createContent);

// 更新内容
router.put('/:id', authMiddleware, contentController.updateContent);

// 删除内容
router.delete('/:id', authMiddleware, contentController.deleteContent);

module.exports = router;