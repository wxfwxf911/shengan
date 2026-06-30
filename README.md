# 声案（SoundPlan / AudioPlan）

面向舞美/音响销售商与集成商的设备资产管理 + 智能方案工具。

## 功能

- 音响设备参数库（用户自行录入）
- 设备库存管理
- 项目方案编辑
- 一键导出方案清单（打印为 PDF）
- 历史方案复用

## 技术栈

- 后端：FastAPI + SQLAlchemy + SQLite
- 前端：纯 HTML/CSS/JS
- 图片存储：本地文件夹

## 安装与运行

1. 安装依赖（建议使用 Python 虚拟环境）：

```bash
pip install -r requirements.txt
```

2. 启动服务：

```bash
python start.py
```

3. 浏览器打开：http://127.0.0.1:8000

## 项目结构

```
shengan/
├── backend/           # FastAPI 后端
│   ├── main.py        # 入口
│   ├── database.py    # SQLite 连接
│   ├── models.py      # 数据库模型
│   ├── schemas.py     # Pydantic 模型
│   ├── crud.py        # 数据库操作
│   ├── routers/       # API 路由
│   └── uploads/       # 上传的图片
├── frontend/          # 前端页面
│   ├── index.html     # 主页面
│   ├── print.html     # 方案打印页
│   ├── css/
│   └── js/
├── start.py           # 启动脚本
└── requirements.txt   # Python 依赖
```

## 数据库模型

- **Equipment**：设备参数库
- **Inventory**：设备库存
- **Project**：项目/方案
- **ProposalItem**：方案明细

## 数据文件

SQLite 数据库文件 `data.db` 和上传图片都在项目根目录，备份时直接复制整个项目文件夹即可。
