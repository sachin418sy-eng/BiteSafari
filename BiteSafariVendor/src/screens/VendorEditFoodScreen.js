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

export default function VendorEditFoodScreen({ navigation, route }) {
  const { food } = route.params;

  const [name, setName] = useState(food?.name || "");
  const [price, setPrice] = useState(String(food?.price || ""));
  const [category, setCategory] = useState(food?.category || "");
  const [image, setImage] = useState(food?.image || "");
  const [loading, setLoading] = useState(false);

  const updateFood = async () => {
    if (!name || !price) return alert("Name and Price required ❌");

    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("vendorToken");

      const res = await api.put(
        `/api/vendor/foods/${food._id}`,
        { name, price: Number(price), category, image },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data?.success) {
        alert("Food Updated ✅");
        navigation.goBack();
      } else {
        alert(res.data?.message || "Update failed ❌");
      }
    } catch (err) {
      alert("Server error while updating food ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <Text style={styles.title}>Edit Food ✏️</Text>

        <TextInput
          style={styles.input}
          placeholder="Food Name"
          placeholderTextColor="#888"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Price (₹)"
          placeholderTextColor="#888"
          keyboardType="number-pad"
          value={price}
          onChangeText={setPrice}
        />

        <TextInput
          style={styles.input}
          placeholder="Category (optional)"
          placeholderTextColor="#888"
          value={category}
          onChangeText={setCategory}
        />

        <TextInput
          style={styles.input}
          placeholder="Image URL (optional)"
          placeholderTextColor="#888"
          value={image}
          onChangeText={setImage}
        />

        <Pressable style={styles.btn} onPress={updateFood} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Save Changes</Text>}
        </Pressable>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 16 },
  title: { color: ORANGE, fontSize: 22, fontWeight: "bold", marginBottom: 16 },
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
  btn: { backgroundColor: ORANGE, padding: 14, borderRadius: 12, alignItems: "center", marginTop: 6 },
  btnText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
