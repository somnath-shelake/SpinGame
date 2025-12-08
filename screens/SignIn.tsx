import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

const SignIn = ({ navigation }: any) => {
  const theme = useColorScheme();
  const isDark = theme === "dark";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = () => {
    Alert.alert("Sign In", `Email: ${email}\nPassword: ${password}`);
  };

  const handleSocial = (provider: string) => {
    Alert.alert(provider, `${provider} login clicked`);
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: isDark ? "#0B1D38" : "#F0F8FF",
        },
      ]}
    >
      {/* Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons
            name="arrow-back"
            size={28}
            color={isDark ? "#D1D5DB" : "#4B5563"}
          />
        </TouchableOpacity>
      </View>

      {/* Title */}
      <View style={{ alignItems: "center" }}>
        <Text style={[styles.title, { color: isDark ? "#FFF" : "#0F172A" }]}>
          Welcome Back
        </Text>

        <Text
          style={[
            styles.subtitle,
            { color: isDark ? "#9CA3AF" : "#475569" },
          ]}
        >
          Sign in to your SpinGo account
        </Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <View>
          <Text style={[styles.label, { color: isDark ? "#D1D5DB" : "#374151" }]}>
            Email Address
          </Text>

          <TextInput
            placeholder="you@example.com"
            placeholderTextColor={isDark ? "#9CA3AF" : "#6B7280"}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={[
              styles.input,
              {
                backgroundColor: isDark ? "#1A365D" : "#FFF",
                color: isDark ? "#FFF" : "#000",
                borderColor: isDark ? "#365380" : "#D1D5DB",
              },
            ]}
          />
        </View>

        <View>
          <Text style={[styles.label, { color: isDark ? "#D1D5DB" : "#374151" }]}>
            Password
          </Text>

          <TextInput
            placeholder="••••••••"
            placeholderTextColor={isDark ? "#9CA3AF" : "#6B7280"}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={[
              styles.input,
              {
                backgroundColor: isDark ? "#1A365D" : "#FFF",
                color: isDark ? "#FFF" : "#000",
                borderColor: isDark ? "#365380" : "#D1D5DB",
              },
            ]}
          />
        </View>

        <TouchableOpacity style={{ alignSelf: "flex-end" }}>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>

      {/* Sign In */}
      <TouchableOpacity style={styles.signInButton} onPress={handleSignIn}>
        <Text style={styles.signInText}>Sign In</Text>
      </TouchableOpacity>

      {/* Divider */}
      <View style={styles.dividerWrap}>
        <View
          style={[
            styles.line,
            { borderColor: isDark ? "#365380" : "#D1D5DB" },
          ]}
        />
        <Text
          style={[
            styles.orText,
            { color: isDark ? "#9CA3AF" : "#6B7280" },
          ]}
        >
          Or continue with
        </Text>
        <View
          style={[
            styles.line,
            { borderColor: isDark ? "#365380" : "#D1D5DB" },
          ]}
        />
      </View>

      {/* Social Buttons */}
      <View style={styles.socialRow}>
        <TouchableOpacity
          style={[
            styles.socialBtn,
            { backgroundColor: isDark ? "#1A365D" : "#FFF" },
          ]}
          onPress={() => handleSocial("Google")}
        >
          <MaterialIcons name="google" size={28} color="#4285F4" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.socialBtn,
            { backgroundColor: isDark ? "#1A365D" : "#FFF" },
          ]}
          onPress={() => handleSocial("Twitter")}
        >
          <MaterialIcons name="alternate-email" size={28} color="#1DA1F2" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.socialBtn,
            { backgroundColor: isDark ? "#1A365D" : "#FFF" },
          ]}
          onPress={() => handleSocial("Facebook")}
        >
          <MaterialIcons name="facebook" size={28} color="#4267B2" />
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={{ marginTop: 30 }}>
        <Text
          style={[
            styles.footerText,
            { color: isDark ? "#9CA3AF" : "#475569" },
          ]}
        >
          Don’t have an account?
          <Text
            style={styles.signupLink}
            onPress={() => navigation.navigate("SignUp")}
          >
            {" "}
            Sign Up
          </Text>
        </Text>
      </View>
    </SafeAreaView>
  );
};

// -----------------------------
// Styles
// -----------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  header: {
    paddingTop: 10,
    paddingBottom: 30,
  },

  title: {
    fontSize: 34,
    fontWeight: "700",
  },

  subtitle: {
    marginTop: 6,
    fontSize: 16,
  },

  form: {
    marginTop: 30,
    gap: 20,
  },

  label: {
    fontSize: 14,
    marginBottom: 6,
    fontWeight: "500",
  },

  input: {
    height: 56,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
  },

  forgot: {
    color: "#2196F3",
    fontSize: 14,
    fontWeight: "500",
  },

  signInButton: {
    height: 56,
    borderRadius: 12,
    marginTop: 30,
    backgroundColor: "#2196F3",
    justifyContent: "center",
    alignItems: "center",
  },

  signInText: {
    color: "#FFF",
    fontSize: 17,
    fontWeight: "700",
  },

  dividerWrap: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 28,
  },

  line: {
    flex: 1,
    borderBottomWidth: 1,
  },

  orText: {
    marginHorizontal: 10,
    fontSize: 14,
  },

  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },

  socialBtn: {
    height: 56,
    width: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  footerText: {
    textAlign: "center",
    fontSize: 14,
  },

  signupLink: {
    color: "#2196F3",
    fontWeight: "600",
  },
});

export default SignIn;
