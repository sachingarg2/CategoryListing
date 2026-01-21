import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        paddingVertical: 12,
    },
    scrollContent: {
        paddingHorizontal: 16,
    },
    pill: {
        backgroundColor: '#f5f5f5',
        borderRadius: 20,
        marginRight: 8,
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    pillActive: {
        backgroundColor: '#2d5a3d',
    },
    pillContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    pillIcon: {
        width: 20,
        height: 20,
        borderRadius: 10,
        marginRight: 6,
    },
    pillText: {
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
    },
    pillTextActive: {
        color: '#fff',
    },
});
