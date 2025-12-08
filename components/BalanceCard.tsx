import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface BalanceCardProps {
  balance: string;
}

const BalanceCard: React.FC<BalanceCardProps> = ({ balance }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Your Current Balance</Text>
      <Text style={styles.balance}>₹{balance}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  label: {
    color: "#4B5563",
    fontSize: 16,
    marginBottom: 4,
  },
  balance: {
    color: "#111827",
    fontSize: 36,
    fontWeight: "bold",
  },
});

export default BalanceCard;
