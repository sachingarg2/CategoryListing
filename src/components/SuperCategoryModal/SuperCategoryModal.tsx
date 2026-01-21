import React from 'react';
import {
    Modal,
    View,
    Text,
    TouchableOpacity,
    Image,
    FlatList,
} from 'react-native';
import { useCategoryStore } from '../../store/store';
import { useCategories } from '../../hooks/useCategories';
import { SuperCategory } from '../../types/types';
import { styles } from './SuperCategoryModal-styles';

interface SuperCategoryModalProps {
    visible: boolean;
    onClose: () => void;
}

export const SuperCategoryModal: React.FC<SuperCategoryModalProps> = ({
    visible,
    onClose,
}) => {
    const { selectedSuperCategoryId, setSelectedSuperCategory } =
        useCategoryStore();
    const { superCategories } = useCategories();

    const handleSelectCategory = (categoryId: string) => {
        setSelectedSuperCategory(categoryId);
        onClose();
    };

    const renderItem = ({ item }: { item: SuperCategory }) => {
        const isSelected = item.categoryId === selectedSuperCategoryId;

        return (
            <TouchableOpacity
                style={styles.categoryItem}
                onPress={() => handleSelectCategory(item.categoryId)}>
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: item.displayAssetUrl }}
                        style={styles.categoryImage}
                    />
                    {isSelected && (
                        <View style={styles.checkmarkContainer}>
                            <Text style={styles.checkmark}>✓</Text>
                        </View>
                    )}
                </View>
                <Text style={styles.categoryName}>{item.categoryName}</Text>
            </TouchableOpacity>
        );
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>Browse Categories</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Text style={styles.closeText}>×</Text>
                        </TouchableOpacity>
                    </View>

                    <FlatList
                        data={superCategories}
                        renderItem={renderItem}
                        keyExtractor={item => item.categoryId}
                        numColumns={3}
                        contentContainerStyle={styles.gridContainer}
                        showsVerticalScrollIndicator={false}
                    />
                </View>
            </View>
        </Modal>
    );
};
