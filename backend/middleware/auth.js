const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  try {
    // 从请求头获取token
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({
        code: 401,
        message: '未提供认证token',
      });
    }

    // 验证token
    const decoded = jwt.verify(token, 'secret_key'); // 实际项目中应该使用环境变量

    // 将用户信息添加到请求对象
    req.user = decoded;

    next();
  } catch (error) {
    console.error('认证失败:', error);
    res.status(401).json({
      code: 401,
      message: '认证失败，token无效或已过期',
    });
  }
};

module.exports = authMiddleware;