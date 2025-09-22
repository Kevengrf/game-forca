
import { useState, useEffect, useCallback } from 'react';
import { getRandomWord } from '../data/words';

const MAX_MISTAKES = 6;

export const useHangman = () => {
  const [wordToGuess, setWordToGuess] = useState('');
  const [hint, setHint] = useState('');
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

  const incorrectLetters = guessedLetters.filter(
    letter => !wordToGuess.includes(letter)
  );

  const correctLetters = guessedLetters.filter(letter =>
    wordToGuess.includes(letter)
  );

  const isLoser = incorrectLetters.length >= MAX_MISTAKES;
  const isWinner = wordToGuess.split('').every(letter => guessedLetters.includes(letter)) && wordToGuess !== '';

  const selectNewWord = useCallback(() => {
    const { word, hint } = getRandomWord();
    setWordToGuess(word);
    setHint(hint);
    setGuessedLetters([]);
  }, []);

  useEffect(() => {
    selectNewWord();
  }, [selectNewWord]);

  const handleSelectLetter = useCallback((letter: string) => {
    if (guessedLetters.includes(letter) || isWinner || isLoser) return;
    setGuessedLetters(currentLetters => [...currentLetters, letter]);
  }, [guessedLetters, isWinner, isLoser]);

  return {
    wordToGuess,
    hint,
    guessedLetters,
    incorrectLetters,
    correctLetters,
    isWinner,
    isLoser,
    selectNewWord,
    handleSelectLetter,
    MAX_MISTAKES
  };
};
