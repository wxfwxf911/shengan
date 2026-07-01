#!/usr/bin/env python3
"""启动脚本：同时启动 FastAPI 后端并托管前端静态文件"""
import os
import uvicorn

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run("backend.main:app", host="127.0.0.1", port=port, reload=False)
