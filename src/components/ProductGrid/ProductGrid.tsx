import React from 'react';
import { FlatList, View } from 'react-native';
import { Product } from '../../types/types';
import { ProductCard } from '../ProductCard';
import { styles } from './ProductGrid-styles';

interface ProductGridProps {
    products: Product[];
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
    const renderItem = ({ item }: { item: Product }) => {
        return (
            <View style={styles.itemContainer}>
                <ProductCard product={item} />
            </View>
        );
    };

    return (
        <FlatList
            data={products}
            renderItem={renderItem}
            keyExtractor={item => item.fsn}
            numColumns={2}
            contentContainerStyle={styles.gridContainer}
            showsVerticalScrollIndicator={false}
        />
    );
};
