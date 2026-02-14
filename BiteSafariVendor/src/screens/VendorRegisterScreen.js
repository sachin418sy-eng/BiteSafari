import React, { useState } from "react";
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
import { api } from "../api/api";

const ORANGE = "#FF6A00";

export default function VendorRegisterScreen({ navigation, route }) {
  const { phone } = route.params;

  const [name, setName] = useState("");
  const [shopName, setShopName] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  const registerVendor = async () => {
    if (!name || !shopName || !address) return alert("Please fill all details ❌");

    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("vendorToken");

      const res = await api.post(
        "/api/vendor/register",
        { phone, name, shopName, address },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data?.success) {
        alert("Vendor Registered ✅");
        navigation.reset({ index: 0, routes: [{ name: "VendorHome" }] });
      } else {
        alert(res.data?.message || "Registration failed ❌");
      }
    } catch (err) {
      alert("Server error while registering ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <Text style={styles.title}>Register Vendor ✅</Text>
        <Text style={styles.subtitle}>Phone: +91 {phone}</Text>

        <TextInput
          style={styles.input}
          placeholder="Vendor Name"
          placeholderTextColor="#888"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Shop Name"
          placeholderTextColor="#888"
          value={shopName}
          onChangeText={setShopName}
        />

        <TextInput
          style={[styles.input, { height: 90 }]}
          placeholder="Shop Address"
          placeholderTextColor="#888"
          value={address}
          onChangeText={setAddress}
          multiline
        />

        <Pressable style={styles.btn} onPress={registerVendor} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Submit</Text>}
        </Pressable>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 20, justifyContent: "center" },
  title: { color: ORANGE, fontSize: 24, fontWeight: "bold", textAlign: "center" },
  subtitle: { color: "#aaa", fontSize: 13, textAlign: "center", marginTop: 6, marginBottom: 20 },
  input: {
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "#222",
    padding: 14,
    borderRadius: 12,
    color: "#fff",
    fontSize: 16,
    marginBottom: 12,
  },
  btn: { backgroundColor: ORANGE, padding: 14, borderRadius: 12, marginTop: 10, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
