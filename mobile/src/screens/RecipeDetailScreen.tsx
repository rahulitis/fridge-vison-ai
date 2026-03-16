import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Colors } from '../theme/colors';
import { PrimaryButton } from '../components/PrimaryButton';
import { Spacing } from '../theme/spacing';
import { Typography } from '../theme/typography';
import { ArrowLeft, Heart, Clock, Flame, Users, CheckCircle2, Circle } from 'lucide-react-native';

export const RecipeDetailScreen = ({ route, navigation }: any) => {
  // In a real app we would use route.params.recipeId
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        
        {/* Full Bleed Hero */}
        <View style={styles.heroContainer}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=600&h=400&fit=crop' }} 
            style={styles.heroImage} 
          />
          <View style={styles.heroOverlay}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
              <ArrowLeft color={Colors.white} size={24} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Heart color={Colors.white} size={24} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>Apple Cinnamon Oatmeal</Text>
          <View style={styles.matchBadge}>
             <Text style={styles.matchText}>90% Match with Your Fridge</Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Clock color={Colors.primary} size={20} />
              <Text style={styles.statLabel}>15 min</Text>
            </View>
            <View style={styles.statItem}>
              <Flame color={Colors.primary} size={20} />
              <Text style={styles.statLabel}>350 kcal</Text>
            </View>
            <View style={styles.statItem}>
              <Users color={Colors.primary} size={20} />
              <Text style={styles.statLabel}>2 servings</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.star}>⭐ 4.8</Text>
            </View>
          </View>

          <PrimaryButton title="Add Missing to Shopping List" onPress={() => {}} style={styles.shoppingBtn} />

          <Text style={styles.sectionTitle}>Ingredients</Text>
          <View style={styles.ingredientRow}>
            <CheckCircle2 color={Colors.success} size={20} />
            <Text style={styles.ingredientText}>1 Apple (Have it)</Text>
          </View>
          <View style={styles.ingredientRow}>
            <CheckCircle2 color={Colors.success} size={20} />
            <Text style={styles.ingredientText}>1 cup Milk (Have it)</Text>
          </View>
          <View style={styles.ingredientRow}>
            <Circle color={Colors.textLight} size={20} />
            <Text style={[styles.ingredientText, { color: Colors.textLight }]}>1 tsp Cinnamon (Need it)</Text>
          </View>

          <Text style={[styles.sectionTitle, { marginTop: Spacing.lg }]}>Instructions</Text>
          <View style={styles.instructionRow}>
            <View style={styles.stepCircle}><Text style={styles.stepNumber}>1</Text></View>
            <Text style={styles.instructionText}>Chop the apples into small cubes.</Text>
          </View>
          <View style={styles.instructionRow}>
            <View style={styles.stepCircle}><Text style={styles.stepNumber}>2</Text></View>
            <Text style={styles.instructionText}>Boil the milk in a saucepan over medium heat.</Text>
          </View>
          <View style={styles.instructionRow}>
            <View style={styles.stepCircle}><Text style={styles.stepNumber}>3</Text></View>
            <Text style={styles.instructionText}>Stir in the oats, apples, and cinnamon. Let simmer for 5 minutes until thick.</Text>
          </View>

        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  heroContainer: {
    height: 300,
    width: '100%',
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  heroOverlay: {
    position: 'absolute',
    top: 50,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconButton: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 20,
    padding: 8,
  },
  content: {
    padding: Spacing.lg,
    backgroundColor: Colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
    paddingBottom: Spacing.xxl * 2,
  },
  title: {
    ...Typography.h2,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  matchBadge: {
    backgroundColor: Colors.successLight,
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: Spacing.lg,
  },
  matchText: {
    ...Typography.caption,
    color: Colors.success,
    fontWeight: 'bold',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderColor: Colors.border,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    paddingVertical: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.text,
    marginTop: 4,
  },
  star: {
    ...Typography.body2,
    fontWeight: 'bold',
    marginTop: 4,
  },
  shoppingBtn: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  ingredientText: {
    ...Typography.body1,
    color: Colors.text,
    marginLeft: Spacing.sm,
  },
  instructionRow: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  stepCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  stepNumber: {
    ...Typography.caption,
    color: Colors.primaryDark,
    fontWeight: 'bold',
  },
  instructionText: {
    ...Typography.body1,
    color: Colors.textLight,
    flex: 1,
    lineHeight: 24,
  }
});
