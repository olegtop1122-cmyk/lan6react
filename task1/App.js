// task1/App.js
import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Footer from './components/Footer';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Little Lemon</Text>
      {/* Інший контент можна додавати тут */}
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between', // Footer внизу
    backgroundColor: '#EDEFEE',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
    marginVertical: 20,
  },
});
