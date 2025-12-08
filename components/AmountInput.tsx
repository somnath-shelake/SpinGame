import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

interface AmountInputProps {
  placeholder: string;
  min: number;
  max: number;
  value?: string;
  onChangeText?: (text: string) => void;
}

const AmountInput: React.FC<AmountInputProps> = ({ placeholder, min, max, value, onChangeText }) => {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.label}>Enter Amount</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        keyboardType="numeric"
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
      />
      <Text style={styles.note}>
        Note: Min ₹{min} and Max ₹{max} deposit
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 8,
    color: "#1F2937",
  },
  input: {
    height: 64,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
    backgroundColor: "#fff",
  },
  note: {
    fontSize: 12,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 4,
  },
});

export default AmountInput;
