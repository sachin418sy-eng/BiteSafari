import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function DeliveryHomeScreen({ navigation }) {
  const logout = async () => {
    await AsyncStorage.removeItem("deliveryToken");
    navigation.reset({
      index: 0,
      routes: [{ name: "DeliveryLogin" }],
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚴 Delivery Home Screen</Text>

      <Text style={styles.subtitle}>
        If you see this screen, file is loading correctly ✅
      </Text>

      <Pressable
        style={styles.btn}
        onPress={() => navigation.navigate("DeliveryProfile")}
      >
        <Text style={styles.btnText}>Go to Profile</Text>
      </Pressable>

      <Pressable
        style={styles.btn}
        onPress={() =>
          navigation.navigate("DeliveryTracking", {
            orderId: "TEST123",
            status: "Picked",
          })
        }
      >
        <Text style={styles.btnText}>Go to Tracking</Text>
      </Pressable>

      <Pressable style={[styles.btn, styles.logout]} onPress={logout}>
        <Text style={styles.btnText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    color: "#2bb673",
    fontSize: 26,
    fontWeight: "900",
    marginBottom: 10,
  },
  subtitle: {
    color: "#aaa",
    textAlign: "center",
    marginBottom: 30,
  },
  btn: {
    backgroundColor: "#2bb673",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 14,
    marginBottom: 14,
    width: "100%",
    alignItems: "center",
  },
  logout: {
    backgroundColor: "#333",
  },
  btnText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 16,
  },
});
