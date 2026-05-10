export interface IProduct {
    id: number;
    title: string;
    name?: string; // For backward compatibility
    price: number;
    description: string;
    category: string;
    categoryID?: number; // For backward compatibility
    image: string;
    img?: string; // For backward compatibility
    quantity: number;
    rating?: {
        rate: number;
        count: number;
    };
}
