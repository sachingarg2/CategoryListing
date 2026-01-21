import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    SuperCategoryHeader,
    SuperCategoryModal,
    CategoryTabs,
    SubCategoryPills,
    ProductGrid,
} from '../../components';
import { useCategoryStore } from '../../store/store';
import { useProducts } from '../../hooks/useProducts';
import { styles } from './CategoryListingScreen-styles';

interface CategoryListingScreenProps {
    onBack?: () => void;
}

export const CategoryListingScreen: React.FC<CategoryListingScreenProps> = ({
    onBack,
}) => {
    const [modalVisible, setModalVisible] = useState(false);
    const selectedSubCategoryId = useCategoryStore(
        state => state.selectedSubCategoryId,
    );
    const { products } = useProducts(selectedSubCategoryId);

    return (
        <SafeAreaView style={styles.container}>
            <SuperCategoryHeader
                onPress={() => setModalVisible(true)}
                onBack={onBack}
            />
            <CategoryTabs />
            <SubCategoryPills />
            <ProductGrid products={products} />

            <SuperCategoryModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
            />
        </SafeAreaView>
    );
};
