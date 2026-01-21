import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
// Calculate item width for 3-column grid with proper spacing
const itemWidth = (width - 80) / 3;

export const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingTop: 20,
        maxHeight: '80%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 20,
        position: 'relative',
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#333',
    },
    closeButton: {
        position: 'absolute',
        right: 20,
        padding: 4,
    },
    closeText: {
        fontSize: 32,
        color: '#666',
        fontWeight: '300',
    },
    gridContainer: {
        padding: 20,
    },
    categoryItem: {
        width: itemWidth,
        alignItems: 'center',
        marginBottom: 24,
    },
    imageContainer: {
        position: 'relative',
        marginBottom: 8,
    },
    categoryImage: {
        width: itemWidth * 0.85,
        height: itemWidth * 0.85,
        borderRadius: (itemWidth * 0.85) / 2,
    },
    checkmarkContainer: {
        position: 'absolute',
        top: 0,
        right: 0,
        backgroundColor: '#2d8a4d',
        width: 24,
        height: 24,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#fff',
    },
    checkmark: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
    },
    categoryName: {
        fontSize: 13,
        color: '#333',
        textAlign: 'center',
        fontWeight: '500',
    },
});
