import type { Category } from "./category";

export interface ProductImages{
    id:string;
    url:string;
    order:number;
    productId:string;
    createdAt:string;
}

export interface Product{
    id:string;
    name:string;
    description:string | null;
    price:number;
    stock:number;
    categoryId:string;
    category:Category
    createdAt:string;
    updatedAt:string;
}

export interface CreateProductPayload{
    name:string;
    description: string | null;
    price: number;
    stock: number;
    categoryId:string;
    images:string[];
}

export type UpdateProductPayload = Partial<CreateProductPayload>;
