import React, { useState } from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { Colors } from '../theme/colors';
import { PrimaryButton } from '../components/PrimaryButton';
import { PhotoThumbnail } from '../components/PhotoThumbnail';
import { RoundedCard } from '../components/RoundedCard';
import { Spacing } from '../theme/spacing';
import { Typography } from '../theme/typography';
import { Camera, Sparkles } from 'lucide-react-native';

const MOCK_PHOTOS = [
  'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&h=200&fit=crop',
  'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=200&h=200&fit=crop',
];

export const UploadPhotosScreen = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  return (
    <View style={styles.container}>
      <AppHeader title="Scan Fridge" />
      
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.instructionTitle}>Upload Photos</Text>
        <Text style={styles.instructionBody}>
          Take or upload up to 5 photos of your fridge/pantry shelves to start AI analysis.
        </Text>

        <View style={styles.photoGrid}>
          {MOCK_PHOTOS.map((url, index) => (
            <PhotoThumbnail 
              key={index} 
              uri={url} 
              onRemove={() => {}} 
            />
          ))}
          
          {MOCK_PHOTOS.length < 5 && (
            <View style={styles.addPhotoCard}>
              <Camera size={32} color={Colors.primaryLight} />
              <Text style={styles.addPhotoText}>{MOCK_PHOTOS.length}/5</Text>
            </View>
          )}
        </View>

        {isAnalyzing && (
          <RoundedCard style={styles.analyzingCard}>
            <Sparkles size={32} color={Colors.primary} style={{ marginBottom: Spacing.sm }} />
            <Text style={styles.analyzingTitle}>AI is analyzing your ingredients...</Text>
            <Text style={styles.analyzingSubtitle}>This usually takes a few seconds.</Text>
          </RoundedCard>
        )}

      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton 
          title="Take Photo" 
          onPress={() => setIsAnalyzing(true)} 
          style={styles.button} 
        />
      </View>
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
  },
  instructionTitle: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  instructionBody: {
    ...Typography.body2,
    color: Colors.textLight,
    marginBottom: Spacing.xl,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '3.5%',
    marginBottom: Spacing.xl,
  },
  addPhotoCard: {
    width: '31%',
    aspectRatio: 1,
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.surface,
  },
  addPhotoText: {
    ...Typography.caption,
    color: Colors.textLight,
    marginTop: Spacing.xs,
  },
  analyzingCard: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    backgroundColor: Colors.primaryLight + '20', // subtle tint
    borderColor: Colors.primary,
    borderWidth: 1,
  },
  analyzingTitle: {
    ...Typography.body1,
    fontWeight: 'bold',
    color: Colors.text,
  },
  analyzingSubtitle: {
    ...Typography.body2,
    color: Colors.textLight,
    marginTop: Spacing.xs,
  },
  footer: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl * 2,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderColor: Colors.border,
  },
  button: {
    width: '100%',
  }
});
