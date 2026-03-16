import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../theme/colors';
import { RoundedCard } from './RoundedCard';
import { Edit2, Trash2 } from 'lucide-react-native';
import { Spacing } from '../theme/spacing';
import { Typography } from '../theme/typography';

interface InventoryItemCardProps {
  name: string;
  category: string;
  expiryDate?: string;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const InventoryItemCard: React.FC<InventoryItemCardProps> = ({ 
  name, 
  category, 
  expiryDate, 
  onEdit, 
  onDelete 
}) => {
  return (
    <RoundedCard style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.category}>{category}</Text>
        {expiryDate && <Text style={styles.expiry}>Exp: {expiryDate}</Text>}
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={onEdit} style={styles.actionButton}>
          <Edit2 size={20} color={Colors.textLight} />
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete} style={styles.actionButton}>
          <Trash2 size={20} color={Colors.error} />
        </TouchableOpacity>
      </View>
    </RoundedCard>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  info: {
    flex: 1,
  },
  name: {
    ...Typography.body1,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  category: {
    ...Typography.body2,
    color: Colors.textLight,
  },
  expiry: {
    ...Typography.caption,
    color: Colors.warning,
    marginTop: 4,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: Spacing.sm,
    marginLeft: Spacing.xs,
  },
});
