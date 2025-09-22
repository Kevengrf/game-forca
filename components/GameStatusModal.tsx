
import React from 'react';
import { View, Text, StyleSheet, Modal, Button } from 'react-native';
import { Colors } from '../constants/theme';

interface GameStatusModalProps {
  visible: boolean;
  isWinner: boolean;
  wordToGuess: string;
  onRestart: () => void;
}

export const GameStatusModal: React.FC<GameStatusModalProps> = ({ visible, isWinner, wordToGuess, onRestart }) => {
  const title = isWinner ? 'Parabéns!' : 'Fim de Jogo!';
  const message = isWinner ? 'Você venceu!' : `Você perdeu. A palavra era: ${wordToGuess}`;

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>{title}</Text>
          <Text style={styles.modalText}>{message}</Text>
          <Button title="Jogar Novamente" onPress={onRestart} color={Colors.light.tint} />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: Colors.light.background,
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: Colors.light.text,
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 18,
    color: Colors.light.text,
  },
});
