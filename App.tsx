import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App(): JSX.Element {
  const [age, setAge] = useState<string>('');
  const [lowerLimit, setLowerLimit] = useState<number | string>(0);
  const [upperLimit, setUpperLimit] = useState<number | string>(0);

  const calculateHeartRateLimits = (value: string): void => {
    setAge(value);
    
    // Check if the input is a valid number
    const ageNumber: number = parseFloat(value);
    
    if (isNaN(ageNumber) || value.trim() === '' || /^[.,]+$/.test(value)) {
      // If non-numeric or only commas/dots, set limits to zero
      setLowerLimit(0);
      setUpperLimit(0);
    } else {
      // Calculate heart rate limits
      const lower: number = (220 - ageNumber) * 0.65;
      const upper: number = (220 - ageNumber) * 0.85;
      setLowerLimit(lower.toFixed(2));
      setUpperLimit(upper.toFixed(2));
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <Text style={styles.title}>Heart Rate Limits Calculator</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Enter your age:</Text>
        <TextInput
          style={styles.input}
          value={age}
          onChangeText={calculateHeartRateLimits}
          keyboardType="numeric"
          placeholder="20"
        />
      </View>

      <View style={styles.resultsContainer}>
        <Text style={styles.result}>Lower limit: {lowerLimit} bpm</Text>
        <Text style={styles.result}>Upper limit: {upperLimit} bpm</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'left',
  },
  inputContainer: {
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    fontSize: 18,
    borderRadius: 5,
    width: 150,
  },
  resultsContainer: {
    marginTop: 20,
  },
  result: {
    fontSize: 16,
    marginBottom: 10,
  },
});
