
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/theme';

export function WordDisplay({ word, guessedLetters }) {
  return (
    <View style={styles.container}>
      {word.split('').map((letter, index) => (
        <View key={index} style={styles.letterContainer}>
          <Text style={styles.letter}>
            {guessedLetters.includes(letter) ? letter : ''}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 20,
  },
  letterContainer: {
    borderBottomWidth: 3,
    borderColor: Colors.light.text,
    marginHorizontal: 5,
    minWidth: 30,
    alignItems: 'center',
  },
  letter: {
    fontSize: 30,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    color: Colors.light.text,
  },
});
