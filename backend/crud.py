from sqlalchemy.orm import Session
from sqlalchemy import func
import json

from backend import models, schemas

# =================== 设备 ===================

def create_equipment(db: Session, equipment: schemas.EquipmentCreate, image_path: str = None):
    db_equipment = models.Equipment(
        brand=equipment.brand,
        model=equipment.model,
        category=equipment.category,
        dimensions=equipment.dimensions,
        weight_kg=equipment.weight_kg,
        cost_price=equipment.cost_price,
        description=equipment.description,
        extra_params=equipment.extra_params or {},
        image_path=image_path
    )
    db.add(db_equipment)
    db.commit()
    db.refresh(db_equipment)
    return db_equipment

def get_equipment(db: Session, equipment_id: int):
    return db.query(models.Equipment).filter(models.Equipment.id == equipment_id).first()

def get_equipment_list(db: Session, skip: int = 0, limit: int = 100, search: str = None, brand: str = None, category: str = None):
    query = db.query(models.Equipment)
    if search:
        query = query.filter(
            (models.Equipment.brand.contains(search)) |
            (models.Equipment.model.contains(search)) |
            (models.Equipment.description.contains(search))
        )
    if brand:
        query = query.filter(models.Equipment.brand == brand)
    if category:
        query = query.filter(models.Equipment.category == category)
    total = query.count()
    items = query.offset(skip).limit(limit).all()
    return {"items": items, "total": total}

def get_brands(db: Session):
    brands = db.query(models.Equipment.brand).distinct().all()
    return {"brands": [b[0] for b in brands if b[0]]}

def get_categories(db: Session):
    categories = db.query(models.Equipment.category).distinct().all()
    return {"categories": [c[0] for c in categories if c[0]]}

def update_equipment(db: Session, equipment_id: int, equipment: schemas.EquipmentUpdate, image_path: str = None):
    db_equipment = db.query(models.Equipment).filter(models.Equipment.id == equipment_id).first()
    if not db_equipment:
        return None
    
    update_data = equipment.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_equipment, field, value)
    
    if image_path:
        db_equipment.image_path = image_path
    
    db.commit()
    db.refresh(db_equipment)
    return db_equipment

def delete_equipment(db: Session, equipment_id: int):
    db_equipment = db.query(models.Equipment).filter(models.Equipment.id == equipment_id).first()
    if db_equipment:
        db.delete(db_equipment)
        db.commit()
    return db_equipment

# =================== 项目 ===================

def create_project(db: Session, project: schemas.ProjectCreate):
    db_project = models.Project(**project.dict())
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project

def get_project(db: Session, project_id: int):
    project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if project:
        items = db.query(models.ProposalItem).filter(models.ProposalItem.project_id == project_id).all()
        for item in items:
            item.equipment = db.query(models.Equipment).filter(models.Equipment.id == item.equipment_id).first()
        project.items = items
    return project

def get_projects(db: Session, skip: int = 0, limit: int = 100):
    items = db.query(models.Project).offset(skip).limit(limit).all()
    for project in items:
        project.items = db.query(models.ProposalItem).filter(models.ProposalItem.project_id == project.id).all()
    return {"items": items, "total": len(items)}

def update_project(db: Session, project_id: int, project: schemas.ProjectUpdate):
    db_project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not db_project:
        return None
    for field, value in project.dict(exclude_unset=True).items():
        setattr(db_project, field, value)
    db.commit()
    db.refresh(db_project)
    return db_project

def delete_project(db: Session, project_id: int):
    db_project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if db_project:
        db.query(models.ProposalItem).filter(models.ProposalItem.project_id == project_id).delete()
        db.delete(db_project)
        db.commit()
    return db_project

# =================== 方案明细 ===================

def create_proposal_item(db: Session, project_id: int, item: schemas.ProposalItemCreate):
    db_item = models.ProposalItem(project_id=project_id, **item.dict())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

def get_proposal_items(db: Session, project_id: int):
    items = db.query(models.ProposalItem).filter(models.ProposalItem.project_id == project_id).all()
    for item in items:
        item.equipment = db.query(models.Equipment).filter(models.Equipment.id == item.equipment_id).first()
    return items

def delete_proposal_item(db: Session, item_id: int):
    db_item = db.query(models.ProposalItem).filter(models.ProposalItem.id == item_id).first()
    if db_item:
        db.delete(db_item)
        db.commit()
    return db_item

def update_proposal_item(db: Session, item_id: int, item: schemas.ProposalItemUpdate):
    db_item = db.query(models.ProposalItem).filter(models.ProposalItem.id == item_id).first()
    if not db_item:
        return None
    for field, value in item.dict(exclude_unset=True).items():
        setattr(db_item, field, value)
    db.commit()
    db.refresh(db_item)
    return db_item

# =================== 库存 ===================

def create_inventory(db: Session, inventory: schemas.InventoryCreate):
    db_inventory = models.Inventory(**inventory.dict())
    db.add(db_inventory)
    db.commit()
    db.refresh(db_inventory)
    return db_inventory

def get_inventory(db: Session, skip: int = 0, limit: int = 100):
    items = db.query(models.Inventory).offset(skip).limit(limit).all()
    for item in items:
        item.equipment = db.query(models.Equipment).filter(models.Equipment.id == item.equipment_id).first()
    return {"items": items, "total": len(items)}

def update_inventory(db: Session, inventory_id: int, inventory: schemas.InventoryUpdate):
    db_inventory = db.query(models.Inventory).filter(models.Inventory.id == inventory_id).first()
    if not db_inventory:
        return None
    for field, value in inventory.dict(exclude_unset=True).items():
        setattr(db_inventory, field, value)
    db.commit()
    db.refresh(db_inventory)
    return db_inventory

def delete_inventory(db: Session, inventory_id: int):
    db_inventory = db.query(models.Inventory).filter(models.Inventory.id == inventory_id).first()
    if db_inventory:
        db.delete(db_inventory)
        db.commit()
    return db_inventory
