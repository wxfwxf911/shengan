"""项目/方案相关 API"""
import os
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import Response
from sqlalchemy.orm import Session

from backend.database import get_db
from backend import crud, schemas
from backend.pdfgen import generate_proposal_pdf

router = APIRouter(prefix="/api/projects", tags=["projects"])


@router.get("")
def read_projects(db: Session = Depends(get_db)):
    """获取项目列表"""
    return crud.get_projects(db)


@router.get("/{project_id}", response_model=schemas.ProjectDetail)
def read_project(project_id: int, db: Session = Depends(get_db)):
    """获取项目详情"""
    project = crud.get_project(db, project_id)
    if not project:
        raise HTTPException(status_code=404, detail="项目不存在")
    return project


@router.post("")
def create_new_project(data: schemas.ProjectCreate, db: Session = Depends(get_db)):
    """创建项目"""
    return crud.create_project(db, data)


@router.put("/{project_id}")
def update_project_detail(project_id: int, data: schemas.ProjectUpdate, db: Session = Depends(get_db)):
    """更新项目信息"""
    project = crud.update_project(db, project_id, data)
    if not project:
        raise HTTPException(status_code=404, detail="项目不存在")
    return project


@router.delete("/{project_id}")
def delete_project_item(project_id: int, db: Session = Depends(get_db)):
    """删除项目"""
    if not crud.delete_project(db, project_id):
        raise HTTPException(status_code=404, detail="项目不存在")
    return {"message": "已删除"}


@router.post("/{project_id}/items")
def add_item_to_project(project_id: int, data: schemas.ProposalItemCreate, db: Session = Depends(get_db)):
    """添加设备到方案"""
    project = crud.get_project(db, project_id)
    if not project:
        raise HTTPException(status_code=404, detail="项目不存在")
    return crud.create_proposal_item(db, project_id, data)


@router.delete("/{project_id}/items/{item_id}")
def delete_project_item(project_id: int, item_id: int, db: Session = Depends(get_db)):
    """删除方案明细"""
    item = crud.delete_proposal_item(db, item_id)
    if not item:
        raise HTTPException(status_code=404, detail="明细不存在")
    return {"message": "已删除"}


@router.put("/{project_id}/items/{item_id}")
def update_project_item(project_id: int, item_id: int, data: schemas.ProposalItemUpdate, db: Session = Depends(get_db)):
    """更新方案明细（数量、单价、备注）"""
    item = crud.update_proposal_item(db, item_id, data)
    if not item:
        raise HTTPException(status_code=404, detail="明细不存在")
    from backend.models import Equipment
    item.equipment = db.query(Equipment).filter(Equipment.id == item.equipment_id).first()
    return item


@router.get("/{project_id}/pdf")
def download_project_pdf(project_id: int, db: Session = Depends(get_db)):
    """生成并下载方案 PDF 文件"""
    project_dict = crud.get_project(db, project_id)
    if not project_dict:
        raise HTTPException(status_code=404, detail="项目不存在")

    # 转为字典格式
    from backend.models import Project
    p = project_dict  # SQLAlchemy object
    data = {
        'name': p.name,
        'client': p.client,
        'event_date': p.event_date,
        'location': p.location,
        'notes': p.notes,
        'items': [],
    }

    for item in (p.items or []):
        eq = item.equipment
        eq_data = {
            'brand': eq.brand if eq else '',
            'model': eq.model if eq else '',
            'category': eq.category if eq else '',
            'image_path': eq.image_path or '',
            'description': eq.description or '' if eq else '',
            'dimensions': eq.dimensions or '' if eq else None,
            'weight_kg': eq.weight_kg if eq else None,
            'cost_price': eq.cost_price if eq else None,
            'extra_params': eq.extra_params if eq else {},
        }
        data['items'].append({
            'equipment': eq_data,
            'quantity': item.quantity,
            'unit_price': item.unit_price,
            'notes': item.notes,
        })

    # 上传目录（用于定位图片）
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

    try:
        pdf_bytes = generate_proposal_pdf(data, uploads_dir=os.path.join(base_dir, 'uploads'))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f'PDF 生成失败: {str(e)}')

    filename = f"{p.name}_报价单.pdf".replace(' ', '_')
    return Response(
        content=pdf_bytes,
        media_type='application/pdf',
        headers={'Content-Disposition': f'attachment; filename="{filename}"'}
    )
