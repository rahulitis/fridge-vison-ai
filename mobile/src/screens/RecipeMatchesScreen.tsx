import React from 'react';
import { View, StyleSheet, FlatList, Text, ScrollView } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { Colors } from '../theme/colors';
import { RecipeCard } from '../components/RecipeCard';
import { Spacing } from '../theme/spacing';
import { Typography } from '../theme/typography';
import { Sparkles } from 'lucide-react-native';

const MOCK_IDEAS = [
  { id: '1', title: 'Apple Cinnamon Oatmeal', matchPercentage: 90, timeLabel: '15 min' },
];

const MOCK_RECIPES = [
  { id: '2', title: 'Creamy Pasta', matchPercentage: 75, timeLabel: '20 min' },
  { id: '3', title: 'Scrambled Eggs', matchPercentage: 100, timeLabel: '10 min' },
];

export const RecipeMatchesScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <AppHeader title="Recipe Matches" />
      <ScrollView contentContainerStyle={styles.content}>
        
        <View style={styles.aiSectionHeader}>
          <Sparkles color={Colors.primary} size={24} />
          <Text style={styles.aiSectionTitle}>AI Suggested Ideas</Text>
        </View>
        
        {MOCK_IDEAS.map(item => (
          <View key={item.id} style={styles.cardContainer}>
            <RecipeCard 
              title={item.title} 
              matchPercentage={item.matchPercentage} 
              timeLabel={item.timeLabel}
              onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.id })} 
              onFavorite={() => {}}
            />
          </View>
        ))}

        <Text style={styles.sectionTitle}>Matches from your Fridge</Text>
        
        {MOCK_RECIPES.map(item => (
          <View key={item.id} style={styles.cardContainer}>
            <RecipeCard 
              title={item.title} 
              matchPercentage={item.matchPercentage} 
              timeLabel={item.timeLabel}
              onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.id })} 
              onFavorite={() => {}}
            />
          </View>
        ))}

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl * 3,
  },
  aiSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    backgroundColor: Colors.primaryLight + '20',
    padding: Spacing.sm,
    borderRadius: 8,
  },
  aiSectionTitle: {
    ...Typography.h3,
    color: Colors.primaryDark,
    marginLeft: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.text,
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  cardContainer: {
    marginBottom: Spacing.md,
  }
});
