import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './HomeScreen-styles';

interface HomeScreenProps {
    onNavigateToCategories: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
    onNavigateToCategories,
}) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>Welcome to</Text>
                    <Text style={styles.appName}>Grocery Store</Text>
                    <Text style={styles.subtitle}>Fresh groceries at your doorstep</Text>
                </View>

                <View style={styles.heroSection}>
                    <Text style={styles.heroEmoji}>🛒</Text>
                    <Text style={styles.heroText}>
                        Browse thousands of products across multiple categories
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.browseButton}
                    onPress={onNavigateToCategories}>
                    <Text style={styles.browseButtonText}>Browse Categories</Text>
                    <Text style={styles.browseButtonIcon}>→</Text>
                </TouchableOpacity>

                <View style={styles.features}>
                    <View style={styles.featureItem}>
                        <Text style={styles.featureEmoji}>🥬</Text>
                        <Text style={styles.featureText}>Fresh Vegetables</Text>
                    </View>
                    <View style={styles.featureItem}>
                        <Text style={styles.featureEmoji}>🥗</Text>
                        <Text style={styles.featureText}>Healthy Fruits</Text>
                    </View>
                    <View style={styles.featureItem}>
                        <Text style={styles.featureEmoji}>🥛</Text>
                        <Text style={styles.featureText}>Dairy Products</Text>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
};
