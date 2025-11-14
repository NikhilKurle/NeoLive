import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StreamProvider } from './context/StreamContext';
import SplashScreen from './screens/SplashScreen';
import PlatformSelectScreen from './screens/PlatformSelectScreen';
import StreamSetupScreen from './screens/StreamSetupScreen';
import LiveScreen from './screens/LiveScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <StreamProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{ headerShown: false }}
          initialRouteName="Splash"
        >
          <Stack.Screen 
            name="Splash" 
            component={SplashScreen} 
            options={{ animationEnabled: false }}
          />
          <Stack.Screen 
            name="PlatformSelect" 
            component={PlatformSelectScreen}
            options={{ animationEnabled: true }}
          />
          <Stack.Screen 
            name="StreamSetup" 
            component={StreamSetupScreen}
            options={{ animationEnabled: true }}
          />
          <Stack.Screen 
            name="Live" 
            component={LiveScreen}
            options={{ animationEnabled: true }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </StreamProvider>
  );
}