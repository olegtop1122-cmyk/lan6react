import React from 'react';
import { View, StyleSheet } from 'react-native';
import WelcomeScreen from './components/WelcomeScreen';
import Footer from './components/Footer';

export default function App() {
  return (
    <View style={styles.container}>
      <WelcomeScreen />
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
});
