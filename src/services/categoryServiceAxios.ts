import API from "./api";

const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjNTdkYWVhZC02YTdkLTQ2YmUtYTk0Ny01NTBiMzk5NWJkNzQiLCJlbWFpbCI6ImNhcmxvc0BleGFtcGxlLmNvbSIsImlhdCI6MTc4NzMzMzQ3NywiZXhwIjoxNzg3NDE5ODc3fQ.DOz7QYIPtsGge9zLBihyR4u1mogoj6Tj3SocU6_KhZM'

export interface Category {
    id: string;
    name: string;
    description?: string;
}

export interface NewCategoryPayload {
    name: string;
    description?: string;
}

export type UpdateCategoryPayload = Partial<NewCategoryPayload>;

export async function getAllCategories(): Promise<Category[]> {
    try {
        const response = await API.get<Category[]>('/categories');
        return response.data;
    } catch (error) {
        throw new Error('Ey valemía esa vainano ejta')
    }
}

export async function createCategory(payload: NewCategoryPayload): Promise<Category> {
    try {
        const response = await API.post<Category>('/categories', payload, {
            headers: {
                Authorization: `Bearer ${TOKEN}`
            },
        });
        return response.data;
    } catch (error) {
        throw new Error('Ey valemía esa vaina no ehta guardando naa')
    }
}

export async function updateCategory(id: string, payload: UpdateCategoryPayload): Promise<Category> {
    try {
        const response = await API.patch<Category>(`/categories/${id}`, payload, {
            headers: {
                Authorization: `Bearer ${TOKEN}`
            },
        });
        return response.data;
    } catch (error) {
        throw new Error('Ey valemía esa vaina no ehta actualizando naa')
    }
}

export async function deleteCategory(id: string): Promise<void> {
    try {
        const response = await API.delete<Category>(`/categories/${id}`,  {
            headers: {
                Authorization: `Bearer ${TOKEN}`
            },
    
        });
    } catch (error) {
        throw new Error('Joa compae esa vaina no elimina na')
    }
}
