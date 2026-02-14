import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ORANGE = "#FF6A00";

export default function VendorOtpScreen({ navigation, route }) {
  const phone = route?.params?.phone || "";
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const verifyOtp = async () => {
    if (otp.length !== 6) {
      alert("Enter 6 digit OTP");
      return;
    }

    // ✅ Demo OTP check
    if (otp !== "123456") {
      alert("Invalid OTP ❌ (Demo OTP is 123456)");
      return;
    }

    setLoading(true);

    try {
      // ✅ Save vendor token (login success)
      await AsyncStorage.setItem("vendorToken", "demo_vendor_token");

      // ✅ Go to VendorHome
      navigation.reset({
        index: 0,
        routes: [{ name: "VendorHome" }],
      });
    } catch (e) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <Text style={styles.title}>Verify OTP</Text>

        <Text style={styles.subtitle}>
          OTP sent to: <Text style={{ color: ORANGE }}>{phone}</Text>
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Enter OTP"
          placeholderTextColor="#888"
          keyboardType="number-pad"
          maxLength={6}
          value={otp}
          onChangeText={setOtp}
        />

        <Pressable
          style={[styles.btn, loading && { opacity: 0.7 }]}
          onPress={verifyOtp}
          disabled={loading}
        >
          <Text style={styles.btnText}>
            {loading ? "Verifying..." : "Verify OTP"}
          </Text>
        </Pressable>

        <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>

        <Text style={styles.demoText}>Demo OTP: 123456</Text>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    color: "#aaa",
    fontSize: 14,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 25,
  },
  input: {
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "#222",
    padding: 14,
    borderRadius: 12,
    color: "#fff",
    fontSize: 18,
    letterSpacing: 4,
    textAlign: "center",
  },
  btn: {
    backgroundColor: ORANGE,
    padding: 14,
    borderRadius: 12,
    marginTop: 15,
    alignItems: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  backBtn: {
    marginTop: 16,
    alignItems: "center",
  },
  backText: {
    color: "#fff",
    fontSize: 14,
  },
  demoText: {
    marginTop: 25,
    textAlign: "center",
    color: "#666",
  },
});
