// Type definitions for the Category Listing App

export interface SuperCategory {
    categoryId: string;
    categoryName: string;
    displayAssetUrl: string;
    rank: number;
    categoryType: string;
    categories?: Category[];
}

export interface Category {
    categoryId: string;
    displayName: string;
    displayAssetUrl: string;
    rank: number;
    categoryType: string;
}

export interface SubCategory {
    id: string;
    imageUrl: string;
    displayText: string;
}

export interface Product {
    fsn: string;
    productRank: number;
    listingId: string;
    name: string;
    displayName: string;
    displayAssetUrl: string;
    quantity: string;
    markerImageCallOut?: {
        callOut?: string;
    };
    markerTextCallOut?: {
        callOut?: string;
    };
    price: ProductPrice;
    inventory: ProductInventory;
    superCategory: {
        id: string;
        name: string;
    };
    category: {
        id: string;
        name: string;
    };
    subcategory: {
        id: string;
        name: string;
    };
}

export interface ProductPrice {
    mrp: number;
    oneTimePrice: {
        memberPrice: number;
        nonMemberPrice: number;
    };
    subscriptionPrice?: {
        memberPrice?: number;
    };
}

export interface ProductInventory {
    inStock: boolean;
    remainingQuantity: number;
}

// Zustand Store State
export interface CategoryStore {
    selectedSuperCategoryId: string | null;
    selectedCategoryId: string | null;
    selectedSubCategoryId: string | null;
    setSelectedSuperCategory: (id: string) => void;
    setSelectedCategory: (id: string) => void;
    setSelectedSubCategory: (id: string) => void;
}
