from pydantic import BaseModel
from typing import Optional, Dict, Any
from datetime import datetime

# =================== 设备 ===================

class EquipmentBase(BaseModel):
    brand: str
    model: str
    category: str
    dimensions: Optional[str] = None
    weight_kg: Optional[float] = None
    cost_price: Optional[float] = None
    description: Optional[str] = None
    extra_params: Optional[Dict[str, Any]] = {}

class EquipmentCreate(EquipmentBase):
    pass

class EquipmentUpdate(EquipmentBase):
    brand: Optional[str] = None
    model: Optional[str] = None
    category: Optional[str] = None

class Equipment(EquipmentBase):
    id: int
    image_path: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class EquipmentList(BaseModel):
    items: list[Equipment]
    total: int

# =================== 品牌/分类 列表 ===================

class BrandsResponse(BaseModel):
    brands: list[str]

class CategoriesResponse(BaseModel):
    categories: list[str]

# =================== 项目 ===================

class ProjectBase(BaseModel):
    name: str
    client: Optional[str] = None
    event_date: Optional[str] = None
    location: Optional[str] = None
    notes: Optional[str] = None

class ProjectCreate(ProjectBase):
    pass

class ProjectUpdate(ProjectBase):
    name: Optional[str] = None

class Project(ProjectBase):
    id: int
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# =================== 方案明细 ===================

class ProposalItemCreate(BaseModel):
    equipment_id: int
    quantity: int = 1
    unit_price: Optional[float] = None
    notes: Optional[str] = None

class ProposalItemUpdate(BaseModel):
    quantity: Optional[int] = None
    unit_price: Optional[float] = None
    notes: Optional[str] = None

class ProposalItem(BaseModel):
    id: int
    project_id: int
    equipment_id: int
    quantity: int
    unit_price: Optional[float] = None
    notes: Optional[str] = None
    created_at: Optional[datetime] = None
    equipment: Optional[Equipment] = None

    class Config:
        from_attributes = True

# =================== 库存 ===================

class InventoryCreate(BaseModel):
    equipment_id: int
    quantity: int
    location: Optional[str] = None
    status: str = "available"
    serial_number: Optional[str] = None
    asset_tag: Optional[str] = None
    notes: Optional[str] = None

class InventoryUpdate(BaseModel):
    quantity: Optional[int] = None
    location: Optional[str] = None
    status: Optional[str] = None
    serial_number: Optional[str] = None
    asset_tag: Optional[str] = None
    notes: Optional[str] = None

class Inventory(BaseModel):
    id: int
    equipment_id: int
    quantity: int
    location: Optional[str] = None
    status: str
    serial_number: Optional[str] = None
    asset_tag: Optional[str] = None
    notes: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    equipment: Optional[Equipment] = None

    class Config:
        from_attributes = True

class InventoryList(BaseModel):
    items: list[Inventory]
    total: int

class ProjectDetail(Project):
    items: list[ProposalItem] = []
