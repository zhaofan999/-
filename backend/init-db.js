const mysql = require('mysql2/promise');
const sequelize = require('./config/database');
const User = require('./models/user');
const Content = require('./models/content');
const Category = require('./models/category');
const Role = require('./models/role');

async function initDatabase() {
  try {
    // 先连接到MySQL默认数据库
    const connection = await mysql.createConnection({
      host: 'localhost',
      port: 3306,
      user: 'root',
      password: 'root',
    });

    // 创建zcms数据库
    await connection.execute('CREATE DATABASE IF NOT EXISTS zcms');
    console.log('数据库zcms创建成功');
    await connection.end();

    // 连接数据库
    await sequelize.authenticate();
    console.log('数据库连接成功');

    // 同步模型到数据库
    await sequelize.sync({ force: true });
    console.log('数据库表结构创建成功');

    // 创建默认角色
    await Role.bulkCreate([
      { id: 1, name: 'admin', description: '管理员' },
      { id: 2, name: 'editor', description: '编辑' },
      { id: 3, name: 'author', description: '作者' },
    ]);
    console.log('默认角色创建成功');

    // 创建默认分类
    await Category.bulkCreate([
      { id: 1, name: '新闻', parent_id: null },
      { id: 2, name: '技术', parent_id: null },
      { id: 3, name: '生活', parent_id: null },
    ]);
    console.log('默认分类创建成功');

    // 创建默认管理员用户
    const bcrypt = require('bcryptjs');
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      id: 1,
      username: 'admin',
      email: 'admin@example.com',
      password: hashedPassword,
      role_id: 1,
    });
    console.log('默认管理员用户创建成功');

    console.log('数据库初始化完成');
  } catch (error) {
    console.error('数据库初始化失败:', error);
  } finally {
    // 关闭数据库连接
    await sequelize.close();
  }
}

initDatabase();