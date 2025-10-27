import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SecurityCenter = () => {
  return (
    <View style={styles.container}>
      <Text>Security Center</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SecurityCenter;
