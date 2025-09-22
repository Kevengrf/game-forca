import React from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { HangmanDrawing } from '../components/HangmanDrawing';
import { WordDisplay } from '../components/WordDisplay';
import { Keyboard } from '../components/Keyboard';
import { useHangman } from '../hooks/useHangman';
import { GameStatusModal } from '../components/GameStatusModal';
import { Colors } from '../constants/theme';

export default function HomeScreen() {
  const {
    wordToGuess,
    hint,
    correctLetters,
    incorrectLetters,
    isWinner,
    isLoser,
    handleSelectLetter,
    selectNewWord,
  } = useHangman();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Jogo da Forca</Text>
      <View style={styles.gameContainer}>
        <HangmanDrawing numberOfErrors={incorrectLetters.length} />
        <Text style={styles.hint}>{hint}</Text>
        <WordDisplay word={wordToGuess} guessedLetters={correctLetters} />
        <View style={styles.keyboardContainer}>
          <Keyboard
            disabled={isWinner || isLoser}
            activeLetters={correctLetters}
            inactiveLetters={incorrectLetters}
            onSelect={handleSelectLetter}
          />
        </View>
        <View style={styles.restartButton}>
          <Button title="Reiniciar Jogo" onPress={selectNewWord} color={Colors.light.tint} />
        </View>
      </View>
      <GameStatusModal
        visible={isWinner || isLoser}
        isWinner={isWinner}
        wordToGuess={wordToGuess}
        onRestart={selectNewWord}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    alignItems: 'center',
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.light.text,
    marginBottom: 20,
  },
  hint: {
    fontSize: 18,
    fontStyle: 'italic',
    color: Colors.light.icon,
    marginBottom: 10,
    textAlign: 'center',
  },
  gameContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 10,
  },
  keyboardContainer: {
    width: '100%',
    alignItems: 'center',
  },
  restartButton: {
    marginVertical: 20,
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 5,
  },
});