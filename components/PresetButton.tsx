import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

interface PresetButtonProps {
  amount: number;
  bonus: number;
  onPress?: () => void;
  style?: object; // <--- Added to allow width styling for 2 buttons per row
}

const PresetButton: React.FC<PresetButtonProps> = ({ amount, bonus, onPress, style }) => {
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}> {/* <--- Updated */}
      <Text style={styles.amount}>₹{amount}</Text>
      <Text style={styles.bonus}>+ {bonus} Bonus</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  amount: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
  },
  bonus: {
    fontSize: 12,
    fontWeight: "500",
    color: "#2196F3",
    marginTop: 2,
  },
});

export default PresetButton;
