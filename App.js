
import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, Alert, Button } from 'react-native';
import { getRandomWord } from './data/words';
import { HangmanDrawing } from './components/HangmanDrawing';
import { WordDisplay } from './components/WordDisplay';
import { Keyboard } from './components/Keyboard';

const MAX_MISTAKES = 6;

export default function App() {
  const [wordToGuess, setWordToGuess] = useState('');
  const [guessedLetters, setGuessedLetters] = useState([]);

  const incorrectLetters = guessedLetters.filter(
    letter => !wordToGuess.includes(letter)
  );

  const correctLetters = guessedLetters.filter(letter =>
    wordToGuess.includes(letter)
  );

  const isLoser = incorrectLetters.length >= MAX_MISTAKES;
  const isWinner = wordToGuess.split('').every(letter => guessedLetters.includes(letter)) && wordToGuess !== '';

  const selectNewWord = useCallback(() => {
    const newWord = getRandomWord();
    setWordToGuess(newWord);
    setGuessedLetters([]);
  }, []);

  useEffect(() => {
    selectNewWord();
  }, [selectNewWord]);

  const handleSelectLetter = useCallback((letter) => {
    if (guessedLetters.includes(letter) || isWinner || isLoser) return;
    setGuessedLetters(currentLetters => [...currentLetters, letter]);
  }, [guessedLetters, isWinner, isLoser]);

  useEffect(() => {
    if (isWinner) {
      Alert.alert('Parabéns!', 'Você venceu!', [{ text: 'Jogar Novamente', onPress: selectNewWord }]);
    }
  }, [isWinner, selectNewWord]);

  useEffect(() => {
    if (isLoser) {
      Alert.alert('Fim de Jogo!', `Você perdeu. A palavra era: ${wordToGuess}`, [{ text: 'Tentar Novamente', onPress: selectNewWord }]);
    }
  }, [isLoser, selectNewWord, wordToGuess]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Jogo da Forca</Text>
      <View style={styles.gameContainer}>
        <HangmanDrawing numberOfErrors={incorrectLetters.length} />
        <WordDisplay word={wordToGuess} guessedLetters={correctLetters} />
        <View style={styles.keyboardContainer}>
          <Keyboard
            disabled={isWinner || isLoser}
            activeLetters={correctLetters}
            inactiveLetters={incorrectLetters}
            onSelect={handleSelectLetter}
          />
        </View>
        {(isWinner || isLoser) && (
            <View style={styles.restartButton}>
                <Button title="Reiniciar Jogo" onPress={selectNewWord} color="#007bff" />
            </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    alignItems: 'center',
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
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
  }
});
