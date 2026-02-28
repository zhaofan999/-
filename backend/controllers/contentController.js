const { Op } = require('sequelize');
const Content = require('../models/content');
const Category = require('../models/category');

// 获取内容列表
const getContents = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, category_id, status } = req.query;

    // 构建查询条件
    const where = {};
    if (search) {
      where.title = { [Op.like]: `%${search}%` };
    }
    if (category_id) {
      where.category_id = category_id;
    }
    if (status) {
      where.status = status;
    }

    // 计算偏移量
    const offset = (page - 1) * limit;

    // 查询内容列表
    const { count, rows } = await Content.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset,
      include: [
        {
          model: Category,
          as: 'Category',
          attributes: ['id', 'name'],
        },
      ],
      order: [['created_at', 'DESC']],
    });

    res.status(200).json({
      code: 200,
      message: '获取内容列表成功',
      data: {
        contents: rows,
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
      },
    });
  } catch (error) {
    console.error('获取内容列表失败:', error);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误',
    });
  }
};

// 获取内容详情
const getContentById = async (req, res) => {
  try {
    const { id } = req.params;

    // 查询内容详情
    const content = await Content.findByPk(id, {
      include: [
        {
          model: Category,
          as: 'Category',
          attributes: ['id', 'name'],
        },
      ],
    });

    if (!content) {
      return res.status(404).json({
        code: 404,
        message: '内容不存在',
      });
    }

    res.status(200).json({
      code: 200,
      message: '获取内容详情成功',
      data: content,
    });
  } catch (error) {
    console.error('获取内容详情失败:', error);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误',
    });
  }
};

// 创建内容
const createContent = async (req, res) => {
  try {
    const { title, content, type, status, category_id } = req.body;
    const user_id = req.user.id;

    // 验证输入
    if (!title || !content || !type || !category_id) {
      return res.status(400).json({
        code: 400,
        message: '标题、内容、类型和分类不能为空',
      });
    }

    // 检查分类是否存在
    const category = await Category.findByPk(category_id);
    if (!category) {
      return res.status(404).json({
        code: 404,
        message: '分类不存在',
      });
    }

    // 创建内容
    const newContent = await Content.create({
      title,
      content,
      type,
      status,
      category_id,
      user_id,
      published_at: status === 'published' ? new Date() : null,
    });

    res.status(200).json({
      code: 200,
      message: '创建内容成功',
      data: newContent,
    });
  } catch (error) {
    console.error('创建内容失败:', error);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误',
    });
  }
};

// 更新内容
const updateContent = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, type, status, category_id } = req.body;

    // 查找内容
    const existingContent = await Content.findByPk(id);
    if (!existingContent) {
      return res.status(404).json({
        code: 404,
        message: '内容不存在',
      });
    }

    // 检查分类是否存在
    if (category_id) {
      const category = await Category.findByPk(category_id);
      if (!category) {
        return res.status(404).json({
          code: 404,
          message: '分类不存在',
        });
      }
    }

    // 更新内容
    await existingContent.update({
      title: title || existingContent.title,
      content: content || existingContent.content,
      type: type || existingContent.type,
      status: status || existingContent.status,
      category_id: category_id || existingContent.category_id,
      published_at: status === 'published' ? new Date() : existingContent.published_at,
    });

    res.status(200).json({
      code: 200,
      message: '更新内容成功',
      data: existingContent,
    });
  } catch (error) {
    console.error('更新内容失败:', error);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误',
    });
  }
};

// 删除内容
const deleteContent = async (req, res) => {
  try {
    const { id } = req.params;

    // 查找内容
    const existingContent = await Content.findByPk(id);
    if (!existingContent) {
      return res.status(404).json({
        code: 404,
        message: '内容不存在',
      });
    }

    // 删除内容
    await existingContent.destroy();

    res.status(200).json({
      code: 200,
      message: '删除内容成功',
      data: { id },
    });
  } catch (error) {
    console.error('删除内容失败:', error);
    res.status(500).json({
      code: 500,
      message: '服务器内部错误',
    });
  }
};

module.exports = {
  getContents,
  getContentById,
  createContent,
  updateContent,
  deleteContent,
};