import React, { useState } from 'react';
import { View, StyleSheet, FlatList, TextInput } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { Colors } from '../theme/colors';
import { InventoryItemCard } from '../components/InventoryItemCard';
import { FilterChip } from '../components/FilterChip';
import { FAB } from '../components/FAB';
import { Spacing } from '../theme/spacing';
import { Shadows } from '../theme/shadows';
import { Search } from 'lucide-react-native';

const MOCK_DATA = [
  { id: '1', name: 'Milk', category: 'Dairy', expiryDate: '2026-03-20', location: 'Fridge' },
  { id: '2', name: 'Eggs', category: 'Dairy', expiryDate: '2026-04-01', location: 'Fridge' },
  { id: '3', name: 'Apple', category: 'Produce', expiryDate: '2026-03-25', location: 'Fridge' },
  { id: '4', name: 'Pasta', category: 'Dry Goods', expiryDate: '2027-01-01', location: 'Pantry' },
];

const FILTERS = ['All', 'Fridge', 'Pantry'];

export const VirtualInventoryScreen = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredData = MOCK_DATA.filter(
    item => activeFilter === 'All' || item.location === activeFilter
  );

  return (
    <View style={styles.container}>
      <AppHeader title="My Inventory" />
      
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Search color={Colors.textLight} size={20} />
          <TextInput 
            placeholder="Search ingredients..." 
            style={styles.searchInput}
            placeholderTextColor={Colors.textLight}
          />
        </View>
      </View>

      <View style={styles.filterContainer}>
        <FlatList
          data={FILTERS}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <FilterChip 
              label={item} 
              isSelected={activeFilter === item}
              onPress={() => setActiveFilter(item)}
            />
          )}
          contentContainerStyle={styles.filterList}
        />
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <InventoryItemCard 
            name={item.name} 
            category={item.category} 
            expiryDate={item.expiryDate} 
          />
        )}
        contentContainerStyle={styles.list}
      />

      <FAB onPress={() => {}} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchContainer: {
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderColor: Colors.border,
    zIndex: 10,
    ...Shadows.sm,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.md,
    height: 44,
    borderRadius: 22,
  },
  searchInput: {
    flex: 1,
    marginLeft: Spacing.sm,
    color: Colors.text,
  },
  filterContainer: {
    paddingVertical: Spacing.md,
  },
  filterList: {
    paddingHorizontal: Spacing.md,
  },
  list: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xxl * 3, // space for FAB and BottomTabs
  },
});
