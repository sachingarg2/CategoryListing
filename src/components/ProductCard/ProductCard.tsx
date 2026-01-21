import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Product } from '../../types/types';
import { styles } from './ProductCard-styles';

interface ProductCardProps {
    product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    return (
        <View style={styles.card}>
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: product.displayAssetUrl }}
                    style={styles.productImage}
                />

                {product.markerImageCallOut?.callOut && (
                    <View style={styles.imageBadge}>
                        <Text style={styles.imageBadgeText}>
                            {product.markerImageCallOut.callOut}
                        </Text>
                    </View>
                )}
            </View>

            <View style={styles.infoContainer}>
                <Text style={styles.quantity}>{product.quantity}</Text>
                <Text style={styles.productName} numberOfLines={2}>
                    {product.displayName}
                </Text>

                {product.markerTextCallOut?.callOut && (
                    <Text style={styles.description} numberOfLines={1}>
                        {product.markerTextCallOut.callOut}
                    </Text>
                )}

                <View style={styles.priceContainer}>
                    <View>
                        <Text style={styles.price}>
                            ₹{product.price.oneTimePrice.memberPrice}
                        </Text>
                        <Text style={styles.mrp}>₹{product.price.mrp}</Text>
                    </View>

                    <TouchableOpacity style={styles.addButton}>
                        <Text style={styles.addButtonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};
