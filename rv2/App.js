import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import ShoeListScreen from './screens/ShoeListScreen';
import AddShoeScreen from './screens/AddShoeScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="ShoeList"
          component={ShoeListScreen}
          options={{ title: 'Quản lý giày' }}
        />
        <Stack.Screen
          name="AddShoe"
          component={AddShoeScreen}
          options={{ title: 'Thêm sản phẩm' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
