import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { Colors } from '../theme/colors';
import { RecipeCard } from '../components/RecipeCard';

const MOCK_FAVS = [
  { id: '1', title: 'Apple Cinnamon Oatmeal', matchPercentage: 90 },
];

export const FavoritesScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <AppHeader title="Favorites" />
      <FlatList
        data={MOCK_FAVS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardContainer}>
            <RecipeCard 
              title={item.title} 
              matchPercentage={item.matchPercentage} 
              onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.id })} 
              isFavorite={true}
              onFavorite={() => {}}
            />
          </View>
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  list: {
    padding: 16,
  },
  cardContainer: {
    marginBottom: 16,
  }
});
