import React, { useMemo } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity, ImageBackground } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { mockCafes, mockRoutes, mockReviews } from '../constants/mockData';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen({ navigation }: any) {
    // Flatten all routes and attach their cafe data
    const allRoutes = useMemo(() => {
        return Object.entries(mockRoutes).flatMap(([cafeId, routes]) => {
            const cafe = mockCafes.find(c => c.id === cafeId);
            return routes.map(route => {
                // Calculate average rating for the route
                const routeReviews = mockReviews.filter(r => r.routeId === route.id);
                const avgRating = routeReviews.length > 0
                    ? (routeReviews.reduce((sum, r) => sum + r.rating, 0) / routeReviews.length).toFixed(1)
                    : 'N/A';

                return {
                    ...route,
                    cafe,
                    avgRating,
                    reviewsCount: routeReviews.length
                };
            });
        });
    }, []);

    const renderRouteCard = ({ item }: { item: any }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => {
                if (item.cafe) {
                    navigation.navigate('CafeDetail', { cafe: item.cafe, selectedRouteId: item.id });
                }
            }}
        >
            <ImageBackground
                source={{ uri: item.cafe?.image_url }}
                style={styles.cardImageBg}
                imageStyle={styles.cardImage}
            >
                <View style={styles.cardOverlay}>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{item.theme}</Text>
                    </View>
                </View>
            </ImageBackground>

            <View style={styles.cardContent}>
                <Text style={styles.cafeName}>{item.cafe?.name}</Text>
                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <Ionicons name="location" size={14} color="#AAA" />
                        <Text style={styles.statText}>{item.distance}</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Ionicons name="star" size={14} color="#FFD700" />
                        <Text style={styles.statText}>{item.avgRating} ({item.reviewsCount} 리뷰)</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <FlatList
                ListHeaderComponent={
                    <>
                        <TouchableOpacity style={styles.bannerContainer} activeOpacity={0.9}>
                            <ImageBackground
                                source={{ uri: 'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?q=80&w=800&auto=format&fit=crop' }}
                                style={styles.bannerBg}
                                imageStyle={styles.bannerImage}
                            >
                                <View style={styles.bannerOverlay}>
                                    <Text style={styles.bannerBadge}>추천 테마</Text>
                                    <Text style={styles.bannerTitle}>해안도로 달리기 좋은 날 🌊</Text>
                                    <Text style={styles.bannerSubtitle}>바닷바람 맞으며 떠나는 힐링 라이딩 코스</Text>
                                </View>
                            </ImageBackground>
                        </TouchableOpacity>
                    </>
                }
                data={allRoutes}
                keyExtractor={(item) => item.id}
                renderItem={renderRouteCard}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1E1E1E',
    },
    header: {
        padding: 20,
        backgroundColor: '#1E1E1E',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#FFF',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: '#AAA',
    },
    bannerContainer: {
        paddingHorizontal: 20,
        marginTop: 16,
        marginBottom: 20,
    },
    bannerBg: {
        width: '100%',
        height: 160,
        justifyContent: 'flex-end',
    },
    bannerImage: {
        borderRadius: 16,
    },
    bannerOverlay: {
        padding: 16,
        backgroundColor: 'rgba(0,0,0,0.3)',
        borderRadius: 16,
    },
    bannerBadge: {
        backgroundColor: '#FF6B6B',
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        marginBottom: 8,
        fontSize: 12,
        fontWeight: 'bold',
        color: '#FFF',
    },
    bannerTitle: {
        color: '#FFF',
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 4,
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    bannerSubtitle: {
        color: '#EEE',
        fontSize: 14,
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    listContainer: {
        paddingBottom: 20,
    },
    card: {
        backgroundColor: '#2A2A2A',
        borderRadius: 16,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 5,
    },
    cardImageBg: {
        width: '100%',
        height: 180,
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
    },
    cardImage: {
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
    },
    cardOverlay: {
        padding: 12,
    },
    badge: {
        backgroundColor: '#FF6B6B',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    badgeText: {
        color: '#FFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
    cardContent: {
        padding: 16,
    },
    cafeName: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 16,
    },
    statText: {
        color: '#AAA',
        fontSize: 14,
        marginLeft: 4,
    }
});
