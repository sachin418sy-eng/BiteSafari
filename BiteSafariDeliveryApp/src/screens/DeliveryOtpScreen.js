import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, Pressable } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function DeliveryOtpScreen({ navigation }) {
  const [otp, setOtp] = useState("");

  const verifyOtp = async () => {
    if (otp === "1234") {
      await AsyncStorage.setItem("deliveryToken", "demo-token");
      navigation.reset({
        index: 0,
        routes: [{ name: "DeliveryHome" }],
      });
    } else {
      alert("Invalid OTP");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter OTP</Text>

      <TextInput
        value={otp}
        onChangeText={setOtp}
        placeholder="1234"
        placeholderTextColor="#666"
        keyboardType="number-pad"
        style={styles.input}
      />

      <Pressable style={styles.btn} onPress={verifyOtp}>
        <Text style={styles.btnText}>Verify OTP</Text>
      </Pressable>
    </View>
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
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#111",
    borderRadius: 14,
    padding: 14,
    color: "#fff",
    marginBottom: 12,
  },
  btn: {
    backgroundColor: "#2bb673",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "900" },
});
