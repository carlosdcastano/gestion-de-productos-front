const API = 'http://localhost:3000'

const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjNTdkYWVhZC02YTdkLTQ2YmUtYTk0Ny01NTBiMzk5NWJkNzQiLCJlbWFpbCI6ImNhcmxvc0BleGFtcGxlLmNvbSIsImlhdCI6MTc4NzI0MjY0MSwiZXhwIjoxNzg3MzI5MDQxfQ.WF5ATvIETomPHpWR_jguj-6jnSE0R6FvZ4r2lmlzeK4'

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
    const response = await fetch(`${API}/categories`);

    if (!response.ok) {
        throw new Error('Ey men, algo pasó, no sé, el backend ta malo')
    }

    return response.json()

}

export async function createCategory(payload: NewCategoryPayload): Promise<Category> {
    const response = await fetch(`${API}/categories`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${TOKEN}`
            },
            body: JSON.stringify(payload)
        }
    )

    if (!response.ok) {
        throw new Error('Ey men, algo pasó, no sé, el backend ta malo')
    }

     return response.json()

}

export async function updateCategory(id: string, payload: UpdateCategoryPayload): Promise<Category> {
    const response = await fetch(`${API}/categories/${id}`,
        {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${TOKEN}`
            },
            body: JSON.stringify(payload)
        }
    )

    if (!response.ok) {
        throw new Error('Ey men, algo pasó, no sé, el backend ta malo')
    }

     return response.json()

}

export async function deleteCategory(id: string): Promise<void> {
    const response = await fetch(`${API}/categories/${id}`,
        {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${TOKEN}`
            }
        }
    )

    if (!response.ok) {
        throw new Error('Ey men, algo pasó, no sé, el backend ta malo')
    }
}


