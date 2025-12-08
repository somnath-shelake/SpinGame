import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Animated,
  TouchableWithoutFeedback,
} from "react-native";

interface BonusProps {
  visible: boolean;
  onClaim: () => void;
  onClose: () => void;
  amount: number;
}

const SpinGoWelcomeBonus: React.FC<BonusProps> = ({
  visible,
  onClaim,
  onClose,
  amount,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      fadeAnim.setValue(0);
      slideAnim.setValue(50);
    }
  }, [visible]);

  return (
    <Modal transparent visible={visible} animationType="none">
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View style={[styles.overlay, { opacity: fadeAnim }]} />
      </TouchableWithoutFeedback>

      <View style={styles.centerContainer}>
        <Animated.View style={[styles.modalBox, { transform: [{ translateY: slideAnim }] }]}>
          
          <Image
            source={{
              uri:
                "https://lh3.googleusercontent.com/aida-public/AB6AXuD716pQPczpEZxwVr7lHHdsi9gG4-hAV-HJIDR2u92LX9-9vCHq0xP7iTDQl_D3jMmTCRaxDk_rZjDhjRCpnQgBqLZ-99Ehywmg2gthSs8eL4ypK4zx_V_CbbTNHx0ra8ZR7uU0kG-rz8OSiv7glnGNzqzVU3wqrPqPTLyPQvWlOdNW4jlFQP7KrpthmIzgKY7gQtlKXm2Ht-uChFjjiD9KJuMt4_FQd3SomviQpnf_769UPUEj4YlTevmc3GShYrFforyn7QjuXHKt",
            }}
            style={styles.heroImage}
            resizeMode="contain"
          />

          <Text style={styles.title}>Your Welcome Bonus is Here!</Text>
          <Text style={styles.bonusAmount}>₹{amount}</Text>
          <Text style={styles.description}>Use your Bonus Cash to start playing.</Text>

          <TouchableOpacity style={styles.claimBtn} onPress={onClaim}>
            <Text style={styles.claimText}>CLAIM MY BONUS</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onClose}>
            <Text style={styles.maybeLater}>Maybe Later</Text>
          </TouchableOpacity>

        </Animated.View>
      </View>
    </Modal>
  );
};

export default SpinGoWelcomeBonus;

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "88%",
    backgroundColor: "#1E1E1E",
    borderRadius: 16,
    padding: 25,
    alignItems: "center",
  },
  heroImage: { width: 120, height: 120 },
  title: { color: "#fff", fontSize: 22, fontWeight: "700", marginTop: 12 },
  bonusAmount: { color: "#fff", fontSize: 48, fontWeight: "900", marginVertical: 10 },
  description: { color: "#aaa", textAlign: "center", marginBottom: 18 },
  claimBtn: {
    backgroundColor: "#197fe6",
    paddingVertical: 14,
    width: "100%",
    borderRadius: 8,
    alignItems: "center",
  },
  claimText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  maybeLater: { color: "#888", marginTop: 14 },
});
