import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ActivityIndicator,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ORANGE = "#FF6A00";

export default function VendorLoginScreen({ navigation }) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Auto login if already logged in
  useEffect(() => {
    (async () => {
      try {
        const token = await AsyncStorage.getItem("vendorToken");
        if (token) {
          navigation.replace("VendorHome");
        }
      } catch (e) {}
    })();
  }, [navigation]);

  // ✅ NO POPUP — Direct navigate to OTP screen
  const sendOtp = () => {
    if (phone.trim().length !== 10) {
      alert("Enter valid 10 digit phone number");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      // ✅ Direct Next Screen (NO ALERT)
      navigation.navigate("VendorOtp", { phone });
    }, 200);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <Text style={styles.title}>Bite Safari</Text>
        <Text style={styles.subtitle}>Vendor Login</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter phone number"
          placeholderTextColor="#888"
          keyboardType="phone-pad"
          maxLength={10}
          value={phone}
          onChangeText={setPhone}
        />

        <Pressable style={styles.btn} onPress={sendOtp} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.btnText}>Send OTP</Text>
          )}
        </Pressable>

        <Text style={styles.noteText}>
          (Demo OTP will be verified on OTP screen)
        </Text>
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
    color: ORANGE,
    fontSize: 34,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    marginTop: 6,
    marginBottom: 25,
  },
  input: {
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "#222",
    padding: 14,
    borderRadius: 12,
    color: "#fff",
    fontSize: 16,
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
  noteText: {
    marginTop: 12,
    color: "#666",
    fontSize: 12,
    textAlign: "center",
  },
});
