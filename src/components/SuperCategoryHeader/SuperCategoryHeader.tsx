import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useCategoryStore } from '../../store/store';
import { useCategories } from '../../hooks/useCategories';
import { styles } from './SuperCategoryHeader-styles';

interface SuperCategoryHeaderProps {
    onPress: () => void;
    onBack?: () => void;
}

export const SuperCategoryHeader: React.FC<SuperCategoryHeaderProps> = ({
    onPress,
    onBack,
}) => {
    const selectedSuperCategoryId = useCategoryStore(
        state => state.selectedSuperCategoryId,
    );
    const { getSuperCategoryById } = useCategories();

    const selectedSuperCategory = selectedSuperCategoryId
        ? getSuperCategoryById(selectedSuperCategoryId)
        : null;

    return (
        <View style={styles.container}>
            {onBack && (
                <TouchableOpacity style={styles.backButton} onPress={onBack}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
            )}

            <TouchableOpacity style={styles.titleContainer} onPress={onPress}>
                <Text style={styles.title}>
                    {selectedSuperCategory?.categoryName || 'Categories'}
                </Text>
                <Text style={styles.dropdownIcon}>▼</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.searchButton}>
                <Text style={styles.searchIcon}>🔍</Text>
            </TouchableOpacity>
        </View>
    );
};
