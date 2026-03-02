import React, { useState } from 'react';
import { StyleSheet, View, Text, Image, ScrollView, TouchableOpacity, Linking, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { mockRoutes } from '../constants/mockData';
import MapView, { Marker, Polyline } from '../components/Map';

export default function CafeDetailScreen({ route, navigation }: any) {
    const { cafe, selectedRouteId } = route.params;
    const routesForCafe = mockRoutes[cafe.id as keyof typeof mockRoutes] || [];

    const defaultRoute = selectedRouteId
        ? routesForCafe.find((r) => r.id === selectedRouteId) || routesForCafe[0]
        : routesForCafe[0];

    const [selectedRoute, setSelectedRoute] = useState(defaultRoute);

    const openNavigationApp = () => {
        // In a real app, this would use deep linking to KakaoNavi or T-Map
        // passing the poly_coordinates as waypoints.
        // For MVP, if it's not implemented natively yet, we'll just show an alert or a mock URL.
        if (Platform.OS === 'web') {
            alert('네비게이션 연동은 모바일 앱 환경에서만 지원됩니다.');
        } else {
            const kakaoNaviUrl = `kakaonavi://navigate?name=${cafe.name}&y=${cafe.latitude}&x=${cafe.longitude}`;
            Linking.canOpenURL(kakaoNaviUrl).then(supported => {
                if (supported) {
                    Linking.openURL(kakaoNaviUrl);
                } else {
                    alert('카카오내비가 설치되어 있지 않습니다.');
                    // fallback to app store or play store
                }
            });
        }
    };

    // Calculate map region based on cafe or route
    const mapRegion = selectedRoute && selectedRoute.poly_coordinates.length > 0
        ? {
            latitude: selectedRoute.poly_coordinates[Math.floor(selectedRoute.poly_coordinates.length / 2)].latitude,
            longitude: selectedRoute.poly_coordinates[Math.floor(selectedRoute.poly_coordinates.length / 2)].longitude,
            latitudeDelta: 0.15,
            longitudeDelta: 0.15,
        }
        : {
            latitude: cafe.latitude,
            longitude: cafe.longitude,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
        };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => navigation.goBack()}
            >
                <Ionicons name="arrow-back" size={24} color="#FFF" />
            </TouchableOpacity>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Map Section */}
                <View style={styles.mapContainer}>
                    <MapView
                        style={styles.map}
                        initialRegion={mapRegion}
                        region={mapRegion}
                    >
                        {/* Always show the Cafe marker */}
                        <Marker
                            coordinate={{ latitude: cafe.latitude, longitude: cafe.longitude }}
                            title={cafe.name}
                            description={cafe.parking_info}
                            pinColor="#FF6B6B"
                        />

                        {/* Render the selected route polyline */}
                        {selectedRoute && selectedRoute.poly_coordinates && (
                            <Polyline
                                coordinates={selectedRoute.poly_coordinates}
                                strokeColor="#4DA8DA" // blue tone for route
                                strokeWidth={4}
                            />
                        )}
                        {/* Visual marker for Route Start if applicable */}
                        {selectedRoute && selectedRoute.poly_coordinates.length > 0 && (
                            <Marker
                                coordinate={selectedRoute.poly_coordinates[0]}
                                title="코스 출발점"
                                pinColor="#4DA8DA"
                            />
                        )}
                    </MapView>
                </View>

                {/* Cafe Info Section */}
                <View style={styles.content}>
                    <Text style={styles.title}>{cafe.name}</Text>
                    <Text style={styles.description}>{cafe.description}</Text>

                    <View style={styles.infoRow}>
                        <Ionicons name="bicycle" size={20} color="#FF6B6B" />
                        <Text style={styles.infoText}>{cafe.parking_info}</Text>
                    </View>

                    <Text style={styles.sectionTitle}>추천 라이딩 코스</Text>

                    {routesForCafe.length === 0 ? (
                        <Text style={styles.noRouteText}>등록된 코스가 없습니다.</Text>
                    ) : (
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.routeContainer}>
                            {routesForCafe.map((r) => (
                                <TouchableOpacity
                                    key={r.id}
                                    style={[
                                        styles.routeCard,
                                        selectedRoute?.id === r.id && styles.routeCardSelected
                                    ]}
                                    onPress={() => setSelectedRoute(r)}
                                >
                                    <Text style={[
                                        styles.routeTheme,
                                        selectedRoute?.id === r.id && styles.routeTextSelected
                                    ]}>
                                        {r.theme}
                                    </Text>
                                    <Text style={[
                                        styles.routeDistance,
                                        selectedRoute?.id === r.id && styles.routeTextSelected
                                    ]}>
                                        {r.distance}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    )}

                    {selectedRoute && (
                        <View style={styles.startDriveContainer}>
                            <TouchableOpacity style={styles.startButton} onPress={openNavigationApp}>
                                <Text style={styles.startButtonText}>네비게이션 안내 시작 ({selectedRoute.theme})</Text>
                            </TouchableOpacity>
                        </View>
                    )}

                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1E1E1E',
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: 20,
        zIndex: 10,
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 8,
        borderRadius: 20,
    },
    mapContainer: {
        width: '100%',
        height: 300,
        backgroundColor: '#333',
    },
    map: {
        width: '100%',
        height: '100%',
    },
    content: {
        padding: 20,
        backgroundColor: '#1E1E1E',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: -20, // Overlap the map slightly
    },
    title: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    description: {
        color: '#CCCCCC',
        fontSize: 16,
        marginBottom: 16,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
        backgroundColor: '#2A2A2A',
        padding: 12,
        borderRadius: 8,
    },
    infoText: {
        color: '#FFF',
        marginLeft: 8,
        fontSize: 14,
    },
    sectionTitle: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    noRouteText: {
        color: '#999',
        fontStyle: 'italic',
    },
    routeContainer: {
        marginBottom: 20,
    },
    routeCard: {
        backgroundColor: '#2A2A2A',
        padding: 16,
        borderRadius: 12,
        marginRight: 12,
        borderWidth: 2,
        borderColor: 'transparent',
        minWidth: 140,
    },
    routeCardSelected: {
        borderColor: '#FF6B6B',
        backgroundColor: 'rgba(255, 107, 107, 0.1)',
    },
    routeTheme: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    routeDistance: {
        color: '#AAA',
        fontSize: 14,
    },
    routeTextSelected: {
        color: '#FF6B6B',
    },
    startDriveContainer: {
        marginTop: 10,
        marginBottom: 30, // Extra bottom padding for scroll view
        alignItems: 'center',
    },
    startButton: {
        backgroundColor: '#FF6B6B',
        width: '100%',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    startButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    }
});
