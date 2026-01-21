import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useCategoryStore } from '../../store/store';
import { useSubCategories } from '../../hooks/useSubCategories';
import { styles } from './SubCategoryPills-styles';

export const SubCategoryPills: React.FC = () => {
    const { selectedSubCategoryId, setSelectedSubCategory } = useCategoryStore();
    const { subCategories } = useSubCategories();

    useEffect(() => {
        if (!selectedSubCategoryId) {
            setSelectedSubCategory('all');
        }
    }, [selectedSubCategoryId, setSelectedSubCategory]);

    const handleSelectSubCategory = (id: string) => {
        setSelectedSubCategory(id);
    };

    return (
        <View style={styles.container}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}>
                <TouchableOpacity
                    style={[
                        styles.pill,
                        selectedSubCategoryId === 'all' && styles.pillActive,
                    ]}
                    onPress={() => handleSelectSubCategory('all')}>
                    <View style={styles.pillContent}>
                        <Text
                            style={[
                                styles.pillText,
                                selectedSubCategoryId === 'all' && styles.pillTextActive,
                            ]}>
                            All
                        </Text>
                    </View>
                </TouchableOpacity>

                {subCategories.map(subCat => {
                    const isSelected = subCat.id === selectedSubCategoryId;

                    return (
                        <TouchableOpacity
                            key={subCat.id}
                            style={[styles.pill, isSelected && styles.pillActive]}
                            onPress={() => handleSelectSubCategory(subCat.id)}>
                            <View style={styles.pillContent}>
                                <Image
                                    source={{ uri: subCat.imageUrl }}
                                    style={styles.pillIcon}
                                />
                                <Text
                                    style={[styles.pillText, isSelected && styles.pillTextActive]}>
                                    {subCat.displayText}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
};
