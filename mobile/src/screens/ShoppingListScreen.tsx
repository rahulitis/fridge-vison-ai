import React from 'react';
import { View, StyleSheet, FlatList, Text } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { Colors } from '../theme/colors';
import { RoundedCard } from '../components/RoundedCard';

const MOCK_LIST = [
  { id: '1', name: 'Cinnamon' },
  { id: '2', name: 'Bread' },
];

export const ShoppingListScreen = () => {
  return (
    <View style={styles.container}>
      <AppHeader title="Shopping List" />
      <FlatList
        data={MOCK_LIST}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RoundedCard style={styles.item}>
             <Text style={styles.name}>{item.name}</Text>
             <View style={styles.checkbox}></View>
          </RoundedCard>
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
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  name: {
    fontSize: 16,
    color: Colors.text,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.primary,
  }
});
