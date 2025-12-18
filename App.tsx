import { View, Text } from 'react-native';
import React from 'react';
import ScreenWrapper from './src/conponent/ScreenWrapper';
import Dashbord from './src/screens/Dashbord';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <ScreenWrapper>
        <Dashbord />
      </ScreenWrapper>
    </SafeAreaProvider>
  );
}
