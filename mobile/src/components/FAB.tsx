import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../theme/colors';
import { Shadows } from '../theme/shadows';
import { Plus } from 'lucide-react-native';

interface FABProps {
  onPress: () => void;
  icon?: React.ReactNode;
  style?: ViewStyle;
  color?: string;
}

export const FAB: React.FC<FABProps> = ({ 
  onPress, 
  icon = <Plus color={Colors.white} size={28} />, 
  style,
  color = Colors.secondary 
}) => {
  return (
    <TouchableOpacity 
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.fab, { backgroundColor: color }, style]}
    >
      {icon}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.lg,
    zIndex: 100,
  },
});
