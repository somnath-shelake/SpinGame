import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  useColorScheme,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

const ForgotPassword = ({ navigation }: any) => {
  const theme = useColorScheme();
  const isDark = true; // This screen is dark only as per HTML

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(120); // 2 min timer
  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  const otpRefs = useRef<(TextInput | null)[]>([]);

  // Countdown Timer
  useEffect(() => {
    if (timer === 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const formatTime = () => {
    const m = Math.floor(timer / 60)
      .toString()
      .padStart(2, "0");
    const s = (timer % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  // Handle OTP Input
  const handleOtpChange = (value: string, index: number) => {
    if (/^\d$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (index < 5) otpRefs.current[index + 1]?.focus();
    }
  };

  const resendOtp = () => {
    setTimer(120);
    Alert.alert("OTP Sent", "A new verification code has been sent.");
  };

  const handleSubmit = () => {
    if (password !== confirmPass) {
      Alert.alert("Error", "Passwords do not match!");
      return;
    }

    Alert.alert("Success", "Password reset successful!");
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: "#0B1D38" }, // dark only
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons
            name="arrow-back"
            size={28}
            color="#D1D5DB"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Forgot Password</Text>

        <View style={{ width: 28 }} />
      </View>

      <View style={styles.contentWrapper}>
        {/* Email / Phone input */}
        <Text style={styles.helperText}>
          Enter your registered email or phone number to receive a verification code.
        </Text>

        <View style={styles.inputWrapper}>
          <MaterialIcons
            name="mail"
            size={24}
            color="#A1A1AA"
            style={styles.inputIcon}
          />
          <TextInput
            placeholder="Email or Phone Number"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* OTP Section */}
        <View style={{ marginTop: 20 }}>
          <Text style={styles.textCenter}>Enter the 6-digit code sent to:</Text>
          <Text style={styles.emailText}>user@example.com</Text>

          <View style={styles.otpRow}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(el: TextInput | null) => void (otpRefs.current[index] = el)}
                // ref={(ref) => (otpRefs.current[index] = ref)}
                style={styles.otpBox}
                maxLength={1}
                keyboardType="numeric"
                value={digit}
                onChangeText={(value) => handleOtpChange(value, index)}
              />
            ))}
          </View>

          <View style={styles.otpFooter}>
            <Text style={styles.expireText}>
              Code expires in: <Text style={styles.primary}>{formatTime()}</Text>
            </Text>

            <TouchableOpacity onPress={resendOtp}>
              <Text style={styles.resendBtn}>Resend OTP</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* New Password */}
        <Text style={styles.newPassTitle}>Set a New Password</Text>

        <View style={styles.inputWrapper}>
          <MaterialIcons
            name="lock"
            size={24}
            color="#A1A1AA"
            style={styles.inputIcon}
          />
          <TextInput
            placeholder="New Password"
            placeholderTextColor="#9CA3AF"
            secureTextEntry={!showPass}
            value={password}
            onChangeText={setPassword}
            style={styles.input}
          />
          <TouchableOpacity
            onPress={() => setShowPass(!showPass)}
            style={styles.eyeIcon}
          >
            <MaterialIcons
              name={showPass ? "visibility" : "visibility-off"}
              size={24}
              color="#A1A1AA"
            />
          </TouchableOpacity>
        </View>

        {/* Confirm Password */}
        <View style={styles.inputWrapper}>
          <MaterialIcons
            name="lock-reset"
            size={24}
            color="#A1A1AA"
            style={styles.inputIcon}
          />
          <TextInput
            placeholder="Confirm New Password"
            placeholderTextColor="#9CA3AF"
            secureTextEntry={!showConfirmPass}
            value={confirmPass}
            onChangeText={setConfirmPass}
            style={styles.input}
          />
          <TouchableOpacity
            onPress={() => setShowConfirmPass(!showConfirmPass)}
            style={styles.eyeIcon}
          >
            <MaterialIcons
              name={showConfirmPass ? "visibility" : "visibility-off"}
              size={24}
              color="#A1A1AA"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Submit Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitText}>CONTINUE</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// -------------------------------
// Styles
// -------------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    paddingBottom: 6,
    justifyContent: "space-between",
  },

  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    color: "#FFF",
  },

  contentWrapper: {
    flex: 1,
    padding: 20,
    justifyContent: "flex-start",
  },

  helperText: {
    color: "#D1D5DB",
    textAlign: "center",
    marginBottom: 20,
  },

  inputWrapper: {
    backgroundColor: "#1A365D",
    borderWidth: 2,
    borderColor: "#365380",
    borderRadius: 12,
    height: 55,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    marginBottom: 16,
  },

  inputIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    color: "#FFF",
    fontSize: 16,
  },

  textCenter: {
    color: "#D1D5DB",
    textAlign: "center",
  },

  emailText: {
    color: "#FFF",
    textAlign: "center",
    fontSize: 16,
    marginTop: 4,
    fontWeight: "600",
  },

  otpRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 15,
    gap: 10,
  },

  otpBox: {
    width: 50,
    height: 60,
    backgroundColor: "#1A365D",
    borderWidth: 2,
    borderColor: "#365380",
    borderRadius: 10,
    textAlign: "center",
    fontSize: 24,
    color: "#FFF",
    fontWeight: "700",
  },

  otpFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },

  expireText: {
    color: "#A1A1AA",
  },

  primary: {
    color: "#2196F3",
    fontWeight: "600",
  },

  resendBtn: {
    color: "#2196F3",
    fontWeight: "600",
  },

  newPassTitle: {
    textAlign: "center",
    color: "#FFF",
    fontWeight: "700",
    fontSize: 18,
    marginVertical: 20,
  },

  eyeIcon: {
    padding: 5,
  },

  footer: {
    padding: 20,
  },

  submitBtn: {
    backgroundColor: "#2196F3",
    paddingVertical: 14,
    borderRadius: 50,
    alignItems: "center",
    shadowColor: "#2196F3",
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },

  submitText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 2,
  },
});

export default ForgotPassword;
