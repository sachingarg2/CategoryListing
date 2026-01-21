import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    content: {
        flex: 1,
        padding: 24,
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    title: {
        fontSize: 24,
        color: '#666',
        marginBottom: 8,
    },
    appName: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#2d8a4d',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        color: '#888',
        textAlign: 'center',
    },
    heroSection: {
        alignItems: 'center',
        marginBottom: 40,
    },
    heroEmoji: {
        fontSize: 80,
        marginBottom: 20,
    },
    heroText: {
        fontSize: 18,
        color: '#555',
        textAlign: 'center',
        lineHeight: 26,
        paddingHorizontal: 20,
    },
    browseButton: {
        backgroundColor: '#2d8a4d',
        paddingVertical: 18,
        paddingHorizontal: 32,
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 40,
        shadowColor: '#2d8a4d',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    browseButtonText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '700',
        marginRight: 8,
    },
    browseButtonIcon: {
        color: '#fff',
        fontSize: 24,
        fontWeight: '700',
    },
    features: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    featureItem: {
        alignItems: 'center',
    },
    featureEmoji: {
        fontSize: 36,
        marginBottom: 8,
    },
    featureText: {
        fontSize: 13,
        color: '#666',
        fontWeight: '500',
    },
});
