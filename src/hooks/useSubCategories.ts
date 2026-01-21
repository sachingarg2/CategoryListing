import { useMemo } from 'react';
import listingData from '../assets/listing.json';
import { SubCategory } from '../types/types';

export const useSubCategories = () => {
    const subCategories = useMemo(() => {
        const componentMap = listingData.body.componentMap;

        // Find the subcategory navigation component
        const subCatComponent = Object.values(componentMap).find(
            (comp: any) => comp.name === 'SubcategoryNavigationComponent',
        );

        if (!subCatComponent) {
            return [];
        }

        const subCats: SubCategory[] = (
            (subCatComponent as any).componentData.subcategories || []
        ).map((item: any) => ({
            id: item.id,
            imageUrl: item.imageUrl.startsWith('http')
                ? item.imageUrl
                : `https://${item.imageUrl}`,
            displayText: item.displayText,
        }));

        return subCats;
    }, []);

    return {
        subCategories,
    };
};
