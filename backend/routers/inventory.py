"""库存相关 API"""
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from backend.database import get_db
from backend import crud, schemas

router = APIRouter(prefix="/api/inventory", tags=["inventory"])


@router.get("")
def read_inventory(db: Session = Depends(get_db)):
    """获取库存列表"""
    return crud.get_inventory(db)


@router.post("")
def create_new_inventory(data: schemas.InventoryCreate, db: Session = Depends(get_db)):
    """创建库存记录"""
    return crud.create_inventory(db, data)


@router.put("/{inventory_id}")
def update_inventory_item(inventory_id: int, data: schemas.InventoryUpdate, db: Session = Depends(get_db)):
    """更新库存记录"""
    inventory = crud.update_inventory(db, inventory_id, data)
    if not inventory:
        raise HTTPException(status_code=404, detail="库存记录不存在")
    return inventory


@router.delete("/{inventory_id}")
def delete_inventory_item(inventory_id: int, db: Session = Depends(get_db)):
    """删除库存记录"""
    if not crud.delete_inventory(db, inventory_id):
        raise HTTPException(status_code=404, detail="库存记录不存在")
    return {"message": "已删除"}
