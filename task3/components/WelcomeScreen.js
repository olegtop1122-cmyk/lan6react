// components/WelcomeScreen.js
import React from 'react';
import { ScrollView, Text, StyleSheet, View } from 'react-native';

export default function WelcomeScreen() {
  return (
    <View style={styles.wrapper}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={true}
        indicatorStyle="white"
      >
        <Text style={styles.title}>Ласкаво просимо до Little Lemon</Text>
        <Text style={styles.text}>
          Little Lemon – це чарівне бістро, де подають прості страви та класичні коктейлі в жвавій, але невимушеній обстановці. Ми хотіли б почути більше про ваш досвід роботи з нами!
        </Text>
        <Text style={styles.text}>
          Тут можна додати додаткову інформацію про меню, спеціальні пропозиції та події. Користувачі можуть прокручувати вниз, щоб побачити більше деталей.
        </Text>
        <Text style={styles.text}>
          Наше бістро славиться свіжими інгредієнтами, приготованими на замовлення стравами та дружньою атмосферою. Ми прагнемо, щоб кожен гість залишався задоволеним.
        </Text>
        <Text style={styles.text}>
          Ми регулярно оновлюємо меню, пропонуємо сезонні страви та нові коктейлі. Не соромтесь ділитися своїми враженнями та відгуками.
        </Text>
        <Text style={styles.text}>
          Приходьте до нас з родиною, друзями або колегами. Little Lemon – це місце для чудового обіду, вечері чи просто кави з десертом.
        </Text>
        <Text style={styles.text}>
          Дякуємо, що обрали Little Lemon. Ми цінуємо кожного клієнта та прагнемо зробити ваш досвід незабутнім.
        </Text>
        <Text style={styles.text}>
          З нетерпінням чекаємо на ваші відгуки та сподіваємось, що ви знову відвідаєте наше чарівне бістро.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100, // Щоб Footer не перекривав текст
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 20,
  },
  text: {
    fontSize: 20,
    color: '#333333',
    marginBottom: 15,
  },
});
