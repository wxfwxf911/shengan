"""数据库连接配置"""
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# 使用临时目录存储数据，避免 WorkBuddy 沙箱的写限制
TEMP_DATA_DIR = os.environ.get('TEMP', BASE_DIR)
DB_PATH = os.path.join(TEMP_DATA_DIR, 'workbuddy_shengan_data.db')
DATABASE_URL = f"sqlite:///{DB_PATH}"

# 上传文件也放到临时目录，避免沙箱写限制
UPLOAD_DIR = os.path.join(TEMP_DATA_DIR, 'workbuddy_shengan_uploads')
UPLOAD_EQUIPMENT_DIR = os.path.join(UPLOAD_DIR, 'equipment')
os.makedirs(UPLOAD_EQUIPMENT_DIR, exist_ok=True)

engine = create_engine(
    DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
