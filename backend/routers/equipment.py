"""设备相关 API"""
import os
import shutil
import uuid
import json
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, File, UploadFile, Form, Query
from sqlalchemy.orm import Session

from backend.database import get_db
from backend import crud, schemas

router = APIRouter(prefix="/api/equipment", tags=["equipment"])

UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "uploads", "equipment")
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.get("")
def read_equipment(
    brand: Optional[str] = Query(None),
    category: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    """获取设备列表，支持按品牌、类型和关键词搜索"""
    return crud.get_equipment_list(db, brand=brand, category=category, search=search)


@router.get("/brands")
def read_brands(db: Session = Depends(get_db)):
    """获取所有品牌列表"""
    return crud.get_brands(db)


@router.get("/categories")
def read_categories(db: Session = Depends(get_db)):
    """获取所有设备类型列表"""
    return crud.get_categories(db)


@router.get("/{equipment_id}")
def read_equipment_detail(equipment_id: int, db: Session = Depends(get_db)):
    """获取设备详情"""
    equipment = crud.get_equipment(db, equipment_id)
    if not equipment:
        raise HTTPException(status_code=404, detail="设备不存在")
    return equipment


@router.post("")
def create_new_equipment(
    brand: str = Form(...),
    model: str = Form(...),
    category: str = Form("speaker"),
    dimensions: Optional[str] = Form(None),
    weight_kg: Optional[float] = Form(None),
    description: Optional[str] = Form(None),
    cost_price: Optional[float] = Form(None),
    extra_params: Optional[str] = Form("{}"),
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db)
):
    """创建设备"""
    try:
        extra = json.loads(extra_params) if extra_params else {}
    except json.JSONDecodeError:
        extra = {}

    data = schemas.EquipmentCreate(
        brand=brand,
        model=model,
        category=category,
        dimensions=dimensions,
        weight_kg=weight_kg,
        description=description,
        cost_price=cost_price,
        extra_params=extra
    )

    image_path = None
    if image and image.filename:
        ext = os.path.splitext(image.filename)[1].lower() or ".jpg"
        filename = f"{uuid.uuid4().hex[:8]}{ext}"
        file_path = os.path.join(UPLOAD_DIR, filename)
        with open(file_path, "wb") as f:
            shutil.copyfileobj(image.file, f)
        image_path = f"/uploads/equipment/{filename}"

    equipment = crud.create_equipment(db, data, image_path=image_path)
    return equipment


@router.put("/{equipment_id}")
def update_equipment_detail(
    equipment_id: int,
    brand: Optional[str] = Form(None),
    model: Optional[str] = Form(None),
    category: Optional[str] = Form(None),
    dimensions: Optional[str] = Form(None),
    weight_kg: Optional[float] = Form(None),
    description: Optional[str] = Form(None),
    cost_price: Optional[float] = Form(None),
    extra_params: Optional[str] = Form(None),
    image: Optional[UploadFile] = File(None),
    db: Session = Depends(get_db)
):
    """更新设备"""
    extra = None
    if extra_params is not None:
        try:
            extra = json.loads(extra_params) if extra_params else {}
        except json.JSONDecodeError:
            extra = {}

    update_data = schemas.EquipmentUpdate(
        brand=brand,
        model=model,
        category=category,
        dimensions=dimensions,
        weight_kg=weight_kg,
        description=description,
        cost_price=cost_price,
        extra_params=extra
    )

    image_path = None
    if image and image.filename:
        ext = os.path.splitext(image.filename)[1].lower() or ".jpg"
        filename = f"{equipment_id}_{uuid.uuid4().hex[:8]}{ext}"
        file_path = os.path.join(UPLOAD_DIR, filename)
        with open(file_path, "wb") as f:
            shutil.copyfileobj(image.file, f)
        image_path = f"/uploads/equipment/{filename}"

    equipment = crud.update_equipment(db, equipment_id, update_data, image_path=image_path)
    if not equipment:
        raise HTTPException(status_code=404, detail="设备不存在")
    return equipment


@router.delete("/{equipment_id}")
def delete_equipment_item(equipment_id: int, db: Session = Depends(get_db)):
    """删除设备"""
    if not crud.delete_equipment(db, equipment_id):
        raise HTTPException(status_code=404, detail="设备不存在")
    return {"message": "已删除"}
