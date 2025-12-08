import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import BalanceCard from "../components/BalanceCard";
import AmountInput from "../components/AmountInput";
import PresetButton from "../components/PresetButton";
import { PrimaryButton, SecondaryButton } from "../components/DepositButton";

interface Preset {
  amount: number;
  bonus: number;
}

const presetData: Preset[] = [
  { amount: 500, bonus: 50 },
  { amount: 1000, bonus: 100 },
  { amount: 3000, bonus: 300 },
  { amount: 5000, bonus: 500 },
  { amount: 10000, bonus: 1000 },
  { amount: 20000, bonus: 2000 },
  { amount: 30000, bonus: 3000 },
  { amount: 50000, bonus: 5000 },
];

const DepositDrawer: React.FC = () => {
  const [amount, setAmount] = useState<string>("");

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Deposit</Text>
        <BalanceCard balance="1,250.00" />
        <AmountInput
          placeholder="₹ 0.00"
          min={100}
          max={50000}
          value={amount}
          onChangeText={setAmount}
        />
        <View style={styles.presetContainer}>
          {presetData.map((item, index) => (
            <PresetButton
              key={index}
              amount={item.amount}
              bonus={item.bonus}
              onPress={() => setAmount(item.amount.toString())}
              style={styles.presetButton} // <--- Added for 2 buttons per row
            />
          ))}
        </View>
        <PrimaryButton title="Deposit Now" onPress={() => console.log("Deposit", amount)} />
        <SecondaryButton title="Recharge History" onPress={() => console.log("History")} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1D38",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  scrollContent: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 16,
  },
  presetContainer: {
    flexDirection: "row",    // <--- Updated
    flexWrap: "wrap",        // <--- Updated
    justifyContent: "space-between",
    marginBottom: 16,
  },
  presetButton: {
    width: "48%",             // <--- Added to ensure 2 buttons per row
  },
});

export default DepositDrawer;
