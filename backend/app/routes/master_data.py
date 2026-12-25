"""
Rutas para datos maestros: colores, categorías y talles.
Estos endpoints proveen los datos de referencia para el frontend.
"""
from fastapi import APIRouter, Depends, Query
from sqlmodel import Session
from app.db.session import get_session
from app.controllers.master_data_controller import (
    get_all_colors, get_all_categories, get_all_sizes, get_categories_with_stock
)
from app.models.master_data import ColorRead, CategoryRead, SizeRead
from typing import List

router = APIRouter()


@router.get("/colors", response_model=List[ColorRead], tags=["Master Data"])
def get_colors(
    limit: int = Query(100, ge=1, le=500),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_session),
):
    """Obtener todos los colores activos (paginado)."""
    return get_all_colors(db, limit=limit, offset=offset)


@router.get("/categories", response_model=List[CategoryRead], tags=["Master Data"])
def get_categories(
    limit: int = Query(100, ge=1, le=500),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_session),
):
    """Obtener todas las categorías activas (paginado)."""
    return get_all_categories(db, limit=limit, offset=offset)


@router.get("/categories/with-stock", response_model=List[CategoryRead], tags=["Master Data"])
def get_categories_with_available_stock(
    limit: int = Query(100, ge=1, le=500),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_session),
):
    """Obtener solo las categorías que tienen productos con stock disponible (paginado)."""
    return get_categories_with_stock(db, limit=limit, offset=offset)


@router.get("/sizes", response_model=List[SizeRead], tags=["Master Data"])
def get_sizes(
    limit: int = Query(100, ge=1, le=500),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_session),
):
    """Obtener todos los talles activos ordenados correctamente (paginado)."""
    return get_all_sizes(db, limit=limit, offset=offset)
