import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useBonus } from "../context/BonusContext";
import SpinGoWelcomeBonus from "../components/SpinGoWelcomeBonus";

const BonusScreen: React.FC = () => {
  const { bonusAmount, isClaimed, claimBonus } = useBonus();
  const [visible, setVisible] = useState(true);

  return (
    <View style={styles.container}>
      <SpinGoWelcomeBonus
        visible={visible && !isClaimed}
        amount={bonusAmount}
        onClaim={() => {
          claimBonus();
          setVisible(false);
        }}
        onClose={() => setVisible(false)}
      />

      {!visible && <Text style={styles.text}>Welcome to SpinGo App 🎉</Text>}
    </View>
  );
};

export default BonusScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000",
  },
  text: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "600",
  },
});
