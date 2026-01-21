import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    imageContainer: {
        position: 'relative',
        backgroundColor: '#f5f5f5',
        aspectRatio: 1,
    },
    productImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    imageBadge: {
        position: 'absolute',
        top: 8,
        left: 8,
        backgroundColor: '#fff',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    imageBadgeText: {
        fontSize: 10,
        color: '#2d8a4d',
        fontWeight: '600',
    },
    infoContainer: {
        padding: 12,
    },
    quantity: {
        fontSize: 12,
        color: '#666',
        marginBottom: 2,
    },
    productName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
        lineHeight: 18,
    },
    description: {
        fontSize: 11,
        color: '#999',
        marginBottom: 8,
    },
    priceContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    price: {
        fontSize: 16,
        fontWeight: '700',
        color: '#333',
    },
    mrp: {
        fontSize: 12,
        color: '#999',
        textDecorationLine: 'line-through',
    },
    addButton: {
        backgroundColor: '#e8f5e9',
        borderWidth: 1,
        borderColor: '#2d8a4d',
        borderRadius: 8,
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addButtonText: {
        fontSize: 20,
        color: '#2d8a4d',
        fontWeight: '600',
    },
});
