import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Alert,
  StatusBar,
} from "react-native";

const GREEN = "#2bb673";

export default function DeliveryLoginScreen({ navigation }) {
  const [phone, setPhone] = useState("");

  const isValid = phone.length === 10;

  const sendOtp = () => {
    if (!isValid) {
      Alert.alert(
        "Invalid Mobile Number",
        "Please enter a valid 10 digit Indian mobile number"
      );
      return;
    }

    // You can send +91phone to backend later
    navigation.navigate("DeliveryOtp", {
      phone: `+91${phone}`,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* LOGO / TITLE */}
      <View style={styles.header}>
        <Text style={styles.appName}>Bite Safari</Text>
        <Text style={styles.subtitle}>Delivery Partner Login</Text>
      </View>

      {/* INPUT */}
      <View style={styles.inputBox}>
        <Text style={styles.country}>🇮🇳 +91</Text>

        <TextInput
          value={phone}
          onChangeText={(text) =>
            setPhone(text.replace(/[^0-9]/g, ""))
          }
          placeholder="Enter 10 digit mobile number"
          placeholderTextColor="#777"
          keyboardType="number-pad"
          maxLength={10}
          style={styles.input}
        />
      </View>

      {/* BUTTON */}
      <Pressable
        style={[
          styles.btn,
          !isValid && { backgroundColor: "#444" },
        ]}
        disabled={!isValid}
        onPress={sendOtp}
      >
        <Text style={styles.btnText}>Send OTP</Text>
      </Pressable>

      {/* DEMO */}
      <Text style={styles.demo}>Demo OTP: 1234</Text>

      {/* FOOTER */}
      <Text style={styles.footer}>
        By continuing, you agree to Bite Safari terms
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 24,
    justifyContent: "center",
  },

  header: {
    marginBottom: 40,
  },
  appName: {
    color: GREEN,
    fontSize: 28,
    fontWeight: "900",
  },
  subtitle: {
    color: "#fff",
    fontSize: 16,
    marginTop: 6,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111",
    borderRadius: 16,
    paddingHorizontal: 14,
    marginBottom: 20,
    height: 56,
  },
  country: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: "#fff",
    fontSize: 16,
  },

  btn: {
    backgroundColor: GREEN,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "900",
  },

  demo: {
    color: "#888",
    textAlign: "center",
    marginTop: 14,
  },

  footer: {
    color: "#555",
    textAlign: "center",
    marginTop: 40,
    fontSize: 12,
  },
});
