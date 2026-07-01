"""FastAPI 入口"""
import os
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response

from backend.database import engine, Base, UPLOAD_DIR
from backend.routers import equipment, projects, inventory

# 创建数据库表
Base.metadata.create_all(bind=engine)

app = FastAPI(title="音响方案工具", version="0.1.0")

# 跨域支持
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# favicon - 内联 SVG 转 base64，避免 404
_FAVICON_SVG = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">'
    '<rect width="32" height="32" rx="6" fill="#1a2744"/>'
    '<path d="M8 10 L8 22 L12 22 L12 16 L16 22 L20 22 L20 10 L16 10 L16 16 L12 10 Z" fill="#c8a45c"/>'
    '<circle cx="24" cy="16" r="3" fill="none" stroke="#c8a45c" stroke-width="1.5"/>'
    '</svg>'
).encode("utf-8")


@app.get("/favicon.ico")
def favicon():
    return Response(content=_FAVICON_SVG, media_type="image/svg+xml")

# API 路由
app.include_router(equipment.router)
app.include_router(projects.router)
app.include_router(inventory.router)

# 静态文件：上传的图片
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

# 前端静态文件
frontend_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "frontend")
app.mount("/", StaticFiles(directory=frontend_dir, html=True), name="frontend")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
