import React, { useState } from "react";
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [age, setAge] = useState<string>("");

const parsedAge = parseFloat(age.replace(",", "."));
const isValidAge = !isNaN(parsedAge);
const lowerLimit = isValidAge ? (220 - parsedAge) * 0.65 : 0;
const upperLimit = isValidAge ? (220 - parsedAge) * 0.85 : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Heart Rate Limits Calculator</Text>
      <Text style={styles.label}>Enter your age:</Text>

      <TextInput
        style={styles.inputBox}
        placeholder="0"
        keyboardType="number-pad"
        value={age}
        onChangeText={setAge}
      />

      <Text style={styles.text}>Lower limit: {lowerLimit.toFixed(2)} bpm</Text>
      <Text style={styles.text}>Upper limit: {upperLimit.toFixed(2)} bpm</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 24,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 60,
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 6,
  },
  inputBox: {
    width: "30%",
    borderWidth: 1.5,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    marginVertical: 2,
  },
});