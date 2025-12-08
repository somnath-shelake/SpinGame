import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface ButtonProps {
  title: string;
  onPress?: () => void;
}

export const PrimaryButton: React.FC<ButtonProps> = ({ title, onPress }) => (
  <TouchableOpacity style={styles.primary} onPress={onPress}>
    <Text style={styles.primaryText}>{title}</Text>
  </TouchableOpacity>
);

export const SecondaryButton: React.FC<ButtonProps> = ({ title, onPress }) => (
  <TouchableOpacity style={styles.secondary} onPress={onPress}>
    <Text style={styles.secondaryText}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  primary: {
    backgroundColor: "#2196F3",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 8,
  },
  primaryText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  secondary: {
    backgroundColor: "transparent",
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },
  secondaryText: { color: "#2196F3", fontWeight: "500", fontSize: 14 },
});
