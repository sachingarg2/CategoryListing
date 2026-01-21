import { useMemo } from 'react';
import listingData from '../assets/listing.json';
import { Product } from '../types/types';

export const useProducts = (selectedSubCategoryId: string | null) => {
    const products = useMemo(() => {
        const componentMap = listingData.body.componentMap;

        // Find the product listing component
        const productComponent = Object.values(componentMap).find(
            (comp: any) => comp.name === 'ProductListingComponent',
        );

        if (!productComponent) {
            return [];
        }

        let productList: Product[] = (
            (productComponent as any).componentData.productListings || []
        ).map((item: any) => ({
            fsn: item.fsn,
            productRank: item.productRank,
            listingId: item.listingId,
            name: item.name,
            displayName: item.displayName,
            displayAssetUrl: item.displayAssetUrl.startsWith('http')
                ? item.displayAssetUrl
                : `https://${item.displayAssetUrl}`,
            quantity: item.quantity,
            markerImageCallOut: item.markerImageCallOut,
            markerTextCallOut: item.markerTextCallOut,
            price: item.price,
            inventory: item.inventory,
            superCategory: item.superCategory,
            category: item.category,
            subcategory: item.subcategory,
        }));

        // Filter by subcategory if selected
        // NOTE: Matching by name instead of ID because the navigation subcategory IDs
        // (e.g., L3B250519024) don't align with product subcategory IDs (e.g., L3250428432)
        // This is a workaround for inconsistent data structure in the JSON
        if (selectedSubCategoryId && selectedSubCategoryId !== 'all') {
            // Get the subcategory navigation component to find the display text
            const subCatComponent = Object.values(componentMap).find(
                (comp: any) => comp.name === 'SubcategoryNavigationComponent',
            );

            if (subCatComponent) {
                const selectedSubCat = (
                    (subCatComponent as any).componentData.subcategories || []
                ).find((subCat: any) => subCat.id === selectedSubCategoryId);

                if (selectedSubCat) {
                    productList = productList.filter(
                        product => product.subcategory.name === selectedSubCat.displayText,
                    );
                }
            }
        }

        return productList;
    }, [selectedSubCategoryId]);

    return {
        products,
    };
};
