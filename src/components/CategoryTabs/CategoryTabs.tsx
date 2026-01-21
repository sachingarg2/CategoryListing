import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useCategoryStore } from '../../store/store';
import { useCategories } from '../../hooks/useCategories';
import { styles } from './CategoryTabs-styles';

export const CategoryTabs: React.FC = () => {
    const {
        selectedSuperCategoryId,
        selectedCategoryId,
        setSelectedCategory,
    } = useCategoryStore();
    const { getCategoriesBySuperCategoryId } = useCategories();
    const scrollViewRef = useRef<ScrollView>(null);

    const categories = selectedSuperCategoryId
        ? getCategoriesBySuperCategoryId(selectedSuperCategoryId)
        : [];

    // Auto-select first category when super category changes
    useEffect(() => {
        if (categories.length > 0 && !selectedCategoryId) {
            setSelectedCategory(categories[0].categoryId);
        }
    }, [categories, selectedCategoryId, setSelectedCategory]);

    const handleSelectCategory = (categoryId: string) => {
        setSelectedCategory(categoryId);
    };

    if (categories.length === 0) {
        return null;
    }

    return (
        <View style={styles.container}>
            <ScrollView
                ref={scrollViewRef}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}>
                {categories.map(category => {
                    const isSelected = category.categoryId === selectedCategoryId;

                    return (
                        <TouchableOpacity
                            key={category.categoryId}
                            style={styles.tab}
                            onPress={() => handleSelectCategory(category.categoryId)}>
                            <Text
                                style={[styles.tabText, isSelected && styles.tabTextActive]}>
                                {category.displayName}
                            </Text>
                            {isSelected && <View style={styles.activeIndicator} />}
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
};
