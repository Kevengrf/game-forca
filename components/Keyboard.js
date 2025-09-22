
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../constants/theme';

const KEYS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function Keyboard({ activeLetters, inactiveLetters, onSelect, disabled = false }) {
  return (
    <View style={styles.container}>
      {KEYS.map(key => {
        const isActive = activeLetters.includes(key);
        const isInactive = inactiveLetters.includes(key);
        return (
          <TouchableOpacity
            key={key}
            style={[
              styles.key,
              isActive && styles.activeKey,
              isInactive && styles.inactiveKey,
            ]}
            onPress={() => onSelect(key)}
            disabled={isActive || isInactive || disabled}
          >
            <Text style={[styles.keyText, (isActive || isInactive) && styles.keyText_colored]}>{key}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  key: {
    width: '12%',
    aspectRatio: 1,
    margin: '1%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.light.tint,
    borderRadius: 8,
  },
  keyText: {
    fontSize: 18,
    color: Colors.light.background,
    fontWeight: 'bold',
  },
  keyText_colored:{
    color: 'white',
  },
  activeKey: {
    backgroundColor: '#a7c957', // Verde claro para letras corretas
  },
  inactiveKey: {
    backgroundColor: '#bc4749', // Vermelho claro para letras incorretas
    opacity: 0.8,
  },
});
