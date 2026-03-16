import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { BottomTabBar } from '../components/BottomTabBar';

// Screens
import { HomeScreen } from '../screens/HomeScreen';
import { VirtualInventoryScreen } from '../screens/VirtualInventoryScreen';
import { UploadPhotosScreen } from '../screens/UploadPhotosScreen';
import { RecipeMatchesScreen } from '../screens/RecipeMatchesScreen';
import { ShoppingListScreen } from '../screens/ShoppingListScreen';
import { RecipeDetailScreen } from '../screens/RecipeDetailScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { FavoritesScreen } from '../screens/FavoritesScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ title: 'Home' }} />
      <Tab.Screen name="InventoryTab" component={VirtualInventoryScreen} options={{ title: 'Inventory' }} />
      <Tab.Screen name="ScanTab" component={UploadPhotosScreen} options={{ title: 'Scan' }} />
      <Tab.Screen name="RecipesTab" component={RecipeMatchesScreen} options={{ title: 'Recipes' }} />
      <Tab.Screen name="ListTab" component={ShoppingListScreen} options={{ title: 'List' }} />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={TabNavigator} />
        <Stack.Screen name="RecipeDetail" component={RecipeDetailScreen} options={{ presentation: 'modal' }} />
        <Stack.Screen name="Search" component={SearchScreen} />
        <Stack.Screen name="Favorites" component={FavoritesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
