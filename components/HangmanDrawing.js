import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../constants/theme';

const styles = StyleSheet.create({
  head: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 10,
    borderColor: Colors.light.text,
    position: 'absolute',
    top: 50,
    right: -20,
  },
  body: {
    width: 10,
    height: 100,
    backgroundColor: Colors.light.text,
    position: 'absolute',
    top: 100,
    right: 0,
  },
  rightArm: {
    width: 100,
    height: 10,
    backgroundColor: Colors.light.text,
    position: 'absolute',
    top: 130,
    right: -90,
    transform: [{ rotate: '-30deg' }],
  },
  leftArm: {
    width: 100,
    height: 10,
    backgroundColor: Colors.light.text,
    position: 'absolute',
    top: 130,
    right: 0,
    transform: [{ rotate: '30deg' }],
  },
  rightLeg: {
    width: 100,
    height: 10,
    backgroundColor: Colors.light.text,
    position: 'absolute',
    top: 220,
    right: -80,
    transform: [{ rotate: '60deg' }],
  },
  leftLeg: {
    width: 100,
    height: 10,
    backgroundColor: Colors.light.text,
    position: 'absolute',
    top: 220,
    right: -10,
    transform: [{ rotate: '-60deg' }],
  },
  rope: {
    height: 50,
    width: 10,
    backgroundColor: Colors.light.text,
    position: 'absolute',
    top: 0,
    right: 0,
  },
  topBar: {
    height: 10,
    width: 200,
    backgroundColor: Colors.light.text,
    marginLeft: 120,
  },
  verticalBar: {
    height: 300,
    width: 10,
    backgroundColor: Colors.light.text,
    marginLeft: 120,
  },
  base: {
    height: 10,
    width: 250,
    backgroundColor: Colors.light.text,
  },
});

const HEAD = (
  <View key="head" style={styles.head} />
);

const BODY = (
  <View key="body" style={styles.body} />
);

const RIGHT_ARM = (
  <View key="rightArm" style={styles.rightArm} />
);

const LEFT_ARM = (
  <View key="leftArm" style={styles.leftArm} />
);

const RIGHT_LEG = (
  <View key="rightLeg" style={styles.rightLeg} />
);

const LEFT_LEG = (
  <View key="leftLeg" style={styles.leftLeg} />
);

const BODY_PARTS = [HEAD, BODY, RIGHT_ARM, LEFT_ARM, RIGHT_LEG, LEFT_LEG];

export function HangmanDrawing({ numberOfErrors }) {
  return (
    <View style={{ position: 'relative', alignItems: 'center' }}>
      {BODY_PARTS.slice(0, numberOfErrors)}
      <View style={styles.rope} />
      <View style={styles.topBar} />
      <View style={styles.verticalBar} />
      <View style={styles.base} />
    </View>
  );
}