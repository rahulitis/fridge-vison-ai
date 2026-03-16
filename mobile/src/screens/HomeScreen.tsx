import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { Colors } from '../theme/colors';
import { RoundedCard } from '../components/RoundedCard';
import { RecipeCard } from '../components/RecipeCard';
import { Spacing } from '../theme/spacing';
import { Typography } from '../theme/typography';
import { ChevronRight, Camera } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const MOCK_RECENT_RECIPES = [
  { id: '1', title: 'Apple Cinnamon Oatmeal', matchPercentage: 90, timeLabel: '15 min' },
  { id: '2', title: 'Avocado Toast', matchPercentage: 100, timeLabel: '5 min' },
];

export const HomeScreen = () => {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <AppHeader title="Fridge Vision AI" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        <View style={styles.greetingHeader}>
          <Text style={styles.greetingTitle}>Welcome Back, Chef!</Text>
          <Text style={styles.greetingSubtitle}>What are we cooking today?</Text>
        </View>

        <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('ScanTab')}>
          <RoundedCard style={styles.ctaCard}>
            <View style={styles.ctaIconContainer}>
              <Camera color={Colors.white} size={32} />
            </View>
            <View style={styles.ctaTextContainer}>
              <Text style={styles.ctaTitle}>Scan Ingredients</Text>
              <Text style={styles.ctaSubtitle}>Take a photo of your fridge to get AI recipes</Text>
            </View>
            <ChevronRight color={Colors.primary} size={24} />
          </RoundedCard>
        </TouchableOpacity>

        <RoundedCard style={styles.statsCard}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Fridge Items</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>28</Text>
            <Text style={styles.statLabel}>Pantry Items</Text>
          </View>
        </RoundedCard>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Recipes</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={MOCK_RECENT_RECIPES}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <RecipeCard 
              title={item.title} 
              matchPercentage={item.matchPercentage}
              timeLabel={item.timeLabel}
              onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.id })}
              style={styles.recentRecipeCard}
            />
          )}
          contentContainerStyle={styles.horizontalList}
        />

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
    paddingBottom: Spacing.xxl * 2,
  },
  greetingHeader: {
    marginBottom: Spacing.lg,
    marginTop: Spacing.sm,
  },
  greetingTitle: {
    ...Typography.h2,
    color: Colors.text,
  },
  greetingSubtitle: {
    ...Typography.body1,
    color: Colors.textLight,
    marginTop: 4,
  },
  ctaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    marginBottom: Spacing.lg,
    borderWidth: 0,
  },
  ctaIconContainer: {
    backgroundColor: Colors.primaryDark,
    padding: Spacing.md,
    borderRadius: 16,
    marginRight: Spacing.md,
  },
  ctaTextContainer: {
    flex: 1,
  },
  ctaTitle: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  ctaSubtitle: {
    ...Typography.caption,
    color: Colors.text,
    opacity: 0.8,
  },
  statsCard: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    paddingVertical: Spacing.lg,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    ...Typography.h1,
    color: Colors.primary,
  },
  statLabel: {
    ...Typography.body2,
    color: Colors.textLight,
    marginTop: Spacing.xs,
  },
  statDivider: {
    width: 1,
    height: '80%',
    backgroundColor: Colors.border,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.text,
  },
  seeAllText: {
    ...Typography.body2,
    color: Colors.primary,
    fontWeight: 'bold',
  },
  horizontalList: {
    paddingRight: Spacing.md,
  },
  recentRecipeCard: {
    width: 260,
    marginRight: Spacing.md,
  }
});
