// components/WelcomeScreen.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function WelcomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.title}>Ласкаво просимо до Little Lemon</Text>
      <Text style={styles.subtitle}>
        Little Lemon – це чарівне бістро, де подають прості страви та класичні коктейлі в жвавій, але невимушеній обстановці. Ми хотіли б почути більше про ваш досвід роботи з нами!
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDEFEE',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#333333',
  },
});
