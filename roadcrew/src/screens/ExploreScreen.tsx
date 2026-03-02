import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, FlatList, TouchableOpacity, Image } from 'react-native';
import { mockCafes } from '../constants/mockData';

export default function ExploreScreen({ navigation }: any) {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredCafes = mockCafes.filter(cafe =>
        cafe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (cafe.tags && cafe.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))) ||
        cafe.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const renderCafeItem = ({ item }: any) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('CafeDetail', { cafeId: item.id })}
        >
            <Image source={{ uri: item.image_url }} style={styles.cardImage} />
            <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <View style={styles.tagsContainer}>
                    {item.tags?.map((tag: string, index: number) => (
                        <Text key={index} style={styles.tag}>#{tag}</Text>
                    ))}
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="카페 이름이나 설명을 검색해보세요"
                    placeholderTextColor="#999"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>
            <FlatList
                data={filteredCafes}
                keyExtractor={(item) => item.id}
                renderItem={renderCafeItem}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1E1E1E',
    },
    searchContainer: {
        padding: 16,
        backgroundColor: '#2A2A2A',
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    searchInput: {
        backgroundColor: '#1E1E1E',
        color: '#FFF',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 8,
        fontSize: 16,
    },
    listContent: {
        padding: 16,
    },
    card: {
        backgroundColor: '#2A2A2A',
        borderRadius: 12,
        marginBottom: 16,
        overflow: 'hidden',
    },
    cardImage: {
        width: '100%',
        height: 150,
        backgroundColor: '#333',
    },
    cardContent: {
        padding: 16,
    },
    cardTitle: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
    },
    tag: {
        color: '#4DA8DA',
        fontSize: 14,
        fontWeight: '500',
    },
});
