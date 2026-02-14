import React from "react";
import { View, Text, StyleSheet } from "react-native";

const GREEN = "#2bb673";

export default function DeliveryTrackingScreen({ route }) {
  const { orderId = "BS12345", status = "Picked" } = route.params || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Tracking</Text>

      <View style={styles.card}>
        <Text style={styles.order}>Order ID: {orderId}</Text>

        <Step label="Order Ready" done />
        <Step label="Picked by Rider" done={status !== "Ready"} />
        <Step label="Out for Delivery" done={status === "Picked"} />
        <Step label="Delivered" done={status === "Delivered"} />
      </View>

      <Text style={styles.note}>
        * Live map tracking can be added next
      </Text>
    </View>
  );
}

const Step = ({ label, done }) => (
  <View style={styles.step}>
    <View
      style={[
        styles.dot,
        { backgroundColor: done ? GREEN : "#333" },
      ]}
    />
    <Text style={{ color: done ? "#fff" : "#777" }}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 20 },
  title: { color: "#fff", fontSize: 22, fontWeight: "900", marginBottom: 20 },
  card: {
    backgroundColor: "#111",
    padding: 20,
    borderRadius: 16,
  },
  order: { color: "#fff", fontWeight: "700", marginBottom: 20 },
  step: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  note: { color: "#555", textAlign: "center", marginTop: 20 },
});
