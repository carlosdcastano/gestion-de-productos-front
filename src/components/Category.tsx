import { useEffect, useState } from 'react';
import {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../services/categoryServiceAxios';
import './CategoryPage.css';
import type { Category, CreateCategoryPayload, UpdateCategoryPayload } from '../types/category';

// Paleta cíclica para el borde izquierdo de cada ficha
const HUES = ['#3d7068', '#c9922f', '#7a5fa8', '#3d6ea8', '#a85f6f'];

function CategoryPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllCategories();
      setCategories(data);
    } catch (err) {
      setError('No se pudieron cargar las categorías');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setName('');
    setDescription('');
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      if (editingId) {
        await updateCategory(editingId, { name, description });
      } else {
        await createCategory({ name, description });
      }
      resetForm();
      await loadCategories();
    } catch (err) {
      setError(
        editingId
          ? 'No se pudo actualizar la categoría'
          : 'No se pudo crear la categoría',
      );
    }
  };

  const handleEditClick = (category: Category) => {
    setEditingId(category.id);
    setName(category.name);
    setDescription(category.description ?? '');
  };

  const handleCancelEdit = () => {
    resetForm();
  };

  const handleDelete = async (id: string) => {
    const confirmado = window.confirm(
      '¿Seguro que quieres eliminar esta categoría?',
    );
    if (!confirmado) return;

    setError(null);
    try {
      await deleteCategory(id);
      await loadCategories();
    } catch (err) {
      setError('No se pudo eliminar la categoría');
    }
  };

  return (
    <div className="page">
      <header className="header">
        <span className="eyebrow">Catálogo</span>
        <h1 className="title">Categorías</h1>
      </header>

      <div className="layout">
        <form className="card" onSubmit={handleSubmit}>
          <h2 className="cardTitle">
            {editingId ? 'Editar categoría' : 'Nueva categoría'}
          </h2>

          <div className="field">
            <label className="label" htmlFor="name">Nombre</label>
            <input
              id="name"
              className="input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
              maxLength={100}
            />
          </div>

          <div className="field">
            <label className="label" htmlFor="description">Descripción</label>
            <input
              id="description"
              className="input"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={255}
            />
          </div>

          <div className="actions">
            <button type="submit" className="btn btnPrimary">
              {editingId ? 'Guardar cambios' : 'Crear categoría'}
            </button>
            {editingId && (
              <button type="button" className="btn btnGhost" onClick={handleCancelEdit}>
                Cancelar
              </button>
            )}
          </div>

          {error && <p className="error">{error}</p>}
        </form>

        <section>
          <div className="listHeader">
            <h2 className="listTitle">Fichero</h2>
            <span className="count">{categories.length} categorías</span>
          </div>

          {loading ? (
            <p className="loading">Cargando…</p>
          ) : categories.length === 0 ? (
            <div className="empty">Todavía no hay categorías. Crea la primera desde el formulario.</div>
          ) : (
            <div className="grid">
              {categories.map((category, i) => (
                <article
                  key={category.id}
                  className="chip"
                  style={{ ['--hue' as string]: HUES[i % HUES.length] }}
                >
                  <span className="chipName">{category.name}</span>
                  {category.description && (
                    <span className="chipDesc">{category.description}</span>
                  )}
                  <div className="chipActions">
                    <button className="linkBtn linkEdit" onClick={() => handleEditClick(category)}>
                      Editar
                    </button>
                    <button className="linkBtn linkDelete" onClick={() => handleDelete(category.id)}>
                      Eliminar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default CategoryPage;