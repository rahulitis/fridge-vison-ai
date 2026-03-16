import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ViewStyle } from 'react-native';
import { Colors } from '../theme/colors';
import { RoundedCard } from './RoundedCard';
import { Heart, Clock, Flame } from 'lucide-react-native';
import { Spacing } from '../theme/spacing';
import { Typography } from '../theme/typography';

interface RecipeCardProps {
  title: string;
  matchPercentage?: number;
  timeLabel?: string;
  calories?: string;
  image?: string;
  onPress: () => void;
  onFavorite?: () => void;
  isFavorite?: boolean;
  style?: ViewStyle | ViewStyle[];
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ 
  title, 
  matchPercentage, 
  timeLabel = "30 min",
  calories = "350 kcal",
  image, 
  onPress,
  onFavorite,
  isFavorite = false,
  style
}) => {
  // Resolve TS union error involving styled arrays by casting
  const flattenedStyle = [styles.cardOverrides] as ViewStyle[];
  if (Array.isArray(style)) {
    flattenedStyle.push(...(style as ViewStyle[]));
  } else if (style) {
    flattenedStyle.push(style as ViewStyle);
  }

  return (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      <RoundedCard style={flattenedStyle}>
        <View style={styles.imagePlaceholder}>
          <Text style={styles.imageText}>Recipe Image</Text>
        </View>
        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={2}>{title}</Text>
          
          <View style={styles.tagsRow}>
            <View style={styles.tag}>
              <Clock size={14} color={Colors.textLight} />
              <Text style={styles.tagText}>{timeLabel}</Text>
            </View>
            <View style={styles.tag}>
              <Flame size={14} color={Colors.textLight} />
              <Text style={styles.tagText}>{calories}</Text>
            </View>
          </View>

          <View style={styles.footerRow}>
            {matchPercentage !== undefined ? (
              <View style={styles.matchBadge}>
                <Text style={styles.matchText}>{matchPercentage}% Match</Text>
              </View>
            ) : <View />}

            {onFavorite && (
              <TouchableOpacity onPress={onFavorite} style={styles.favoriteButton} activeOpacity={0.7}>
                <Heart size={20} color={isFavorite ? Colors.error : Colors.textLight} fill={isFavorite ? Colors.error : 'transparent'} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </RoundedCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardOverrides: {
    padding: 0,
    overflow: 'hidden',
  },
  imagePlaceholder: {
    height: 140,
    backgroundColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageText: {
    ...Typography.body2,
    color: Colors.textLight,
  },
  content: {
    padding: Spacing.md,
  },
  title: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  tagsRow: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  tagText: {
    ...Typography.caption,
    color: Colors.textLight,
    marginLeft: 4,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  matchBadge: {
    backgroundColor: Colors.successLight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
  },
  matchText: {
    color: Colors.success,
    ...Typography.caption,
    fontWeight: 'bold',
  },
  favoriteButton: {
    padding: 4,
  },
});
