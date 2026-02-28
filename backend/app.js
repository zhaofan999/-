const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const authRoutes = require('./routes/auth');
const contentRoutes = require('./routes/content');

// 初始化Express应用
const app = express();

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 路由
app.get('/', (req, res) => {
  res.send('ZCMS后端服务运行中');
});

// 认证路由
app.use('/api/auth', authRoutes);

// 内容路由
app.use('/api/contents', contentRoutes);

// 启动服务器
const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  try {
    // 连接数据库
    await sequelize.authenticate();
    console.log('数据库连接成功');
    console.log(`服务器运行在 http://localhost:${PORT}`);
  } catch (error) {
    console.error('数据库连接失败:', error);
  }
});

module.exports = app;