import React from 'react';
import { View, TouchableOpacity, Image, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../theme/colors';
import { Spacing } from '../theme/spacing';
import { Shadows } from '../theme/shadows';
import { X } from 'lucide-react-native';

interface PhotoThumbnailProps {
  uri: string;
  onRemove: () => void;
  style?: ViewStyle;
}

export const PhotoThumbnail: React.FC<PhotoThumbnailProps> = ({ uri, onRemove, style }) => {
  return (
    <View style={[styles.container, style]}>
      {/* Simulation Image Placeholder */}
      <View style={styles.imagePlaceholder}>
        <Image source={{ uri }} style={styles.image} />
      </View>
      
      <TouchableOpacity 
        style={styles.removeButton} 
        onPress={onRemove}
        activeOpacity={0.8}
      >
        <X size={14} color={Colors.white} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '31%',
    aspectRatio: 1,
    marginBottom: Spacing.md,
    borderRadius: 12,
    ...Shadows.sm,
  },
  imagePlaceholder: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: Colors.border,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  removeButton: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: Colors.error,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.surface,
  },
});
