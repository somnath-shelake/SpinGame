import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
  Easing,
} from "react-native";
import Svg, { G, Path } from "react-native-svg";

interface Segment {
  label: string;
  color: string;
}

const wheelSegments: Segment[] = [
  { label: "₹100", color: "#FFD700" },
  { label: "2X BET", color: "#C0C0C0" },
  { label: "₹20", color: "#CD7F32" },
  { label: "FREE SPIN", color: "#C0C0C0" },
  { label: "₹50", color: "#FFD700" },
  { label: "5X BET", color: "#C0C0C0" },
  { label: "TRY AGAIN", color: "#CD7F32" },
  { label: "₹10", color: "#C0C0C0" },
];

const WHEEL_SIZE = 300;
const CENTER = WHEEL_SIZE / 2;
const RADIUS = WHEEL_SIZE / 2;

const LuckySpinScreen: React.FC = () => {
  const slowSpin = useRef(new Animated.Value(0)).current;
  const fastSpin = useRef(new Animated.Value(0)).current;
  const [spinning, setSpinning] = useState(false);

  // Slow continuous spin
  useEffect(() => {
    Animated.loop(
      Animated.timing(slowSpin, {
        toValue: 360,
        duration: 30000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  // Spin on button press
  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true);

    const extra = Math.floor(Math.random() * 360) + 1080; // 3+ rotations

    Animated.timing(fastSpin, {
      toValue: extra,
      duration: 5000,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      fastSpin.setValue(0);
      setSpinning(false);
    });
  };

  const finalRotation = Animated.add(
    slowSpin.interpolate({
      inputRange: [0, 360],
      outputRange: ["0deg", "360deg"],
    }),
    fastSpin.interpolate({
      inputRange: [0, 360],
      outputRange: ["0deg", "360deg"],
    })
  );

  // FUNCTION: Creates a pie slice path
  const createSlice = (index: number, total: number) => {
    const startAngle = (index * (360 / total)) * (Math.PI / 180);
    const endAngle = ((index + 1) * (360 / total)) * (Math.PI / 180);

    const x1 = CENTER + RADIUS * Math.cos(startAngle);
    const y1 = CENTER + RADIUS * Math.sin(startAngle);

    const x2 = CENTER + RADIUS * Math.cos(endAngle);
    const y2 = CENTER + RADIUS * Math.sin(endAngle);

    return `
      M ${CENTER} ${CENTER}
      L ${x1} ${y1}
      A ${RADIUS} ${RADIUS} 0 0 1 ${x2} ${y2}
      Z
    `;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.backArrow}>←</Text>
        <Text style={styles.headerText}>Lucky Spin Bonus</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.main}>
        <Text style={styles.title}>Your Daily Free Spin!</Text>
        <Text style={styles.subtitle}>
          Spin the wheel for a chance to win big rewards.
        </Text>

        {/* Animated Wheel */}
        <View style={styles.wheelContainer}>
          {/* Pointer */}
          <View style={styles.pointer} />

          <Animated.View
            style={[styles.wheelWrapper, { transform: [{ rotate: finalRotation }] }]}
          >
            <Svg width={WHEEL_SIZE} height={WHEEL_SIZE}>
              <G>
                {wheelSegments.map((seg, i) => (
                  <Path
                    key={i}
                    d={createSlice(i, wheelSegments.length)}
                    fill={seg.color}
                    stroke="#ffffff20"
                    strokeWidth={2}
                  />
                ))}
              </G>
            </Svg>

            {/* Center Circle */}
            <View style={styles.centerCircle}>
              <Text style={styles.centerText}>SpinGo</Text>
            </View>
          </Animated.View>
        </View>

        {/* Spin Button */}
        <TouchableOpacity
          style={styles.spinButton}
          onPress={spinWheel}
          disabled={spinning}
        >
          <Text style={styles.spinButtonText}>
            {spinning ? "SPINNING..." : "Spin Now"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.timerText}>Next free spin in: 23h 59m</Text>

        {/* History Section */}
        <View style={styles.historyBox}>
          <Text style={styles.historyTitle}>Spin History</Text>

          <View style={styles.historyItem}>
            <Text style={[styles.icon, { color: "#4ade80" }]}>🏅</Text>
            <View>
              <Text style={styles.historyLabel}>Bonus Cash Won</Text>
              <Text style={styles.historyTime}>Today, 09:15 AM</Text>
            </View>
            <Text style={[styles.historyValue, { color: "#4ade80" }]}>
              + ₹50
            </Text>
          </View>

          <View style={styles.historyItem}>
            <Text style={[styles.icon, { color: "#facc15" }]}>🔄</Text>
            <View>
              <Text style={styles.historyLabel}>Free Spin</Text>
              <Text style={styles.historyTime}>Yesterday, 11:30 PM</Text>
            </View>
            <Text style={[styles.historyValue, { color: "#facc15" }]}>
              1 Spin
            </Text>
          </View>

          <View style={styles.historyItem}>
            <Text style={[styles.icon, { color: "#f87171" }]}>😞</Text>
            <View>
              <Text style={styles.historyLabel}>Try Again</Text>
              <Text style={styles.historyTime}>2 days ago, 08:00 AM</Text>
            </View>
            <Text style={[styles.historyValue, { color: "#f87171" }]}>-</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default LuckySpinScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1D38",
  },

  header: {
    padding: 16,
    paddingBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  backArrow: {
    color: "#ccc",
    fontSize: 28,
  },

  headerText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
  },

  main: {
    padding: 20,
    alignItems: "center",
  },

  title: {
    color: "#2196F3",
    fontSize: 24,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#9ca3af",
    marginTop: 6,
  },

  wheelContainer: {
    marginTop: 20,
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  wheelWrapper: {
    width: WHEEL_SIZE,
    height: WHEEL_SIZE,
    justifyContent: "center",
    alignItems: "center",
  },

  centerCircle: {
    position: "absolute",
    width: 90,
    height: 90,
    backgroundColor: "#0B1D38",
    borderRadius: 50,
    borderWidth: 4,
    borderColor: "#2196F3",
    justifyContent: "center",
    alignItems: "center",
    top: WHEEL_SIZE / 2 - 45,
    left: WHEEL_SIZE / 2 - 45,
  },

  centerText: {
    color: "white",
    fontWeight: "700",
  },

  pointer: {
    position: "absolute",
    top: -10,
    left: WHEEL_SIZE / 2 - 15,
    width: 0,
    height: 0,
    borderLeftWidth: 15,
    borderRightWidth: 15,
    borderTopWidth: 28,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderTopColor: "#2196F3",
    zIndex: 10,
  },

  spinButton: {
    width: "90%",
    paddingVertical: 16,
    backgroundColor: "#2196F3",
    borderRadius: 40,
    alignItems: "center",
    elevation: 5,
  },

  spinButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },

  timerText: {
    color: "#9ca3af",
    marginTop: 10,
  },

  historyBox: {
    backgroundColor: "#1A365D",
    width: "100%",
    marginTop: 20,
    padding: 16,
    borderRadius: 16,
  },

  historyTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },

  historyItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    justifyContent: "space-between",
  },

  icon: {
    fontSize: 22,
  },

  historyLabel: {
    color: "white",
    fontWeight: "600",
  },

  historyTime: {
    color: "#9ca3af",
    fontSize: 12,
  },

  historyValue: {
    fontWeight: "700",
    fontSize: 16,
  },
});
