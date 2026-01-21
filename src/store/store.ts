import { create } from 'zustand';
import { CategoryStore } from '../types/types';

// Using Zustand for lightweight state management
export const useCategoryStore = create<CategoryStore>(set => ({
    // Default to "Fruits & Vegetables" super category
    selectedSuperCategoryId: 'BAN000709_Image_category_buttons_round_LARGE',
    selectedCategoryId: null,
    selectedSubCategoryId: null,

    setSelectedSuperCategory: (id: string) =>
        set({
            selectedSuperCategoryId: id,
            selectedCategoryId: null,
            selectedSubCategoryId: null,
        }),

    setSelectedCategory: (id: string) =>
        set({
            selectedCategoryId: id,
            selectedSubCategoryId: null,
        }),

    setSelectedSubCategory: (id: string) =>
        set({
            selectedSubCategoryId: id,
        }),
}));
