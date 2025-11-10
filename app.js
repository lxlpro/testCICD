// app.js
require('dotenv').config(); // 👈 必须放在所有 require 之前！
const express = require('express');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();

// 中间件：解析 JSON 请求体
app.use(express.json());

// POST /students - 添加学生
app.post('/students', async (req, res) => {
  const { name, age, gender } = req.body;

  // 简单校验
  if (!name || !age || !gender) {
    return res.status(400).json({ error: '姓名、年龄、性别均为必填项' });
  }

  if (typeof age !== 'number' || age < 0 || age > 150) {
    return res.status(400).json({ error: '年龄必须是 0-150 之间的数字' });
  }

  const validGenders = ['男', '女', '其他'];
  if (!validGenders.includes(gender)) {
    return res.status(400).json({ error: '性别只能是：男、女、其他' });
  }

  try {
    const student = await prisma.student.create({
      data: {
        name,
        age,
        gender,
      },
    });

    res.status(201).json({
      message: '学生添加成功',
      student,
    });
  } catch (error) {
    console.error('创建学生失败:', error);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// 启动服务器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});