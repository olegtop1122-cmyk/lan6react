import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Footer = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Усі права захищені Little Lemon, 2025</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#333333',
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontSize: 14,
  },
});

export default Footer;
