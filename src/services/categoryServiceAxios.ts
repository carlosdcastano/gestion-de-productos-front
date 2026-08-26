import { api } from "../lib/axiosConfig";
import type { Category, CreateCategoryPayload, UpdateCategoryPayload } from "../types/category";

export async function getAllCategories(): Promise<Category[]> {
    try {
        const response = await api.get<Category[]>('/categories');
        return response.data;
    } catch (error) {
        throw new Error('Ey valemía esa vainano ejta')
    }
}

export async function createCategory(payload: CreateCategoryPayload): Promise<Category> {
    try {
        const response = await api.post<Category>('/categories', payload);
        return response.data;
    } catch (error) {
        throw new Error('Ey valemía esa vaina no ehta guardando naa')
    }
}

export async function updateCategory(id: string, payload: UpdateCategoryPayload): Promise<Category> {
    try {
        const response = await api.patch<Category>(`/categories/${id}`, payload);
        return response.data;
    } catch (error) {
        throw new Error('Ey valemía esa vaina no ehta actualizando naa')
    }
}

export async function deleteCategory(id: string): Promise<void> {
    try {
        const response = await api.delete<Category>(`/categories/${id}`);
    } catch (error) {
        throw new Error('Joa compae esa vaina no elimina na')
    }
}
