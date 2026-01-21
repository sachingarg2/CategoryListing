import { useMemo } from 'react';
import superCategoriesData from '../assets/super_categories.json';
import { SuperCategory, Category } from '../types/types';

interface ComponentData {
    categoryId: string;
    categoryName?: string;
    displayName?: string;
    displayAssetUrl: string;
    rank: number;
    categoryType: string;
}

export const useCategories = () => {
    const superCategories = useMemo(() => {
        const componentMap =
            superCategoriesData.body.pageResponseDto.componentMap;

        // Find the super categories component (left panel with all super categories)
        const superCatComponent = Object.values(componentMap).find(
            (comp: any) => comp.name === 'WB-Category Tab Left Panel V3Component',
        );

        if (!superCatComponent) {
            return [];
        }

        const superCats: SuperCategory[] = (
            superCatComponent.componentData as ComponentData[]
        ).map(item => ({
            categoryId: item.categoryId,
            categoryName: item.categoryName || '',
            displayAssetUrl: item.displayAssetUrl.startsWith('http')
                ? item.displayAssetUrl
                : `https://${item.displayAssetUrl}`,
            rank: item.rank,
            categoryType: item.categoryType,
        }));

        // Map categories to their super categories
        const superCatsWithCategories = superCats.map(superCat => {
            // Find the matching component for this super category
            const matchingComponent = Object.values(componentMap).find(
                (comp: any) => comp.data?.title === superCat.categoryName,
            );

            if (matchingComponent) {
                const categories: Category[] = (
                    (matchingComponent as any).componentData as ComponentData[]
                )
                    .filter((item: ComponentData) => item.displayName) // Only items with displayName are categories
                    .map((item: ComponentData) => ({
                        categoryId: item.categoryId,
                        displayName: item.displayName || '',
                        displayAssetUrl: item.displayAssetUrl.startsWith('http')
                            ? item.displayAssetUrl
                            : `https://${item.displayAssetUrl}`,
                        rank: item.rank,
                        categoryType: item.categoryType,
                    }));

                return {
                    ...superCat,
                    categories,
                };
            }

            return superCat;
        });

        return superCatsWithCategories;
    }, []);

    const getSuperCategoryById = (id: string): SuperCategory | undefined => {
        return superCategories.find(sc => sc.categoryId === id);
    };

    const getCategoriesBySuperCategoryId = (
        superCategoryId: string,
    ): Category[] => {
        const superCat = getSuperCategoryById(superCategoryId);
        return superCat?.categories || [];
    };

    return {
        superCategories,
        getSuperCategoryById,
        getCategoriesBySuperCategoryId,
    };
};
