import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";

const GREEN = "#2bb673";

export default function DeliveryEarningsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>My Earnings</Text>
      </View>

      {/* EARNINGS CARDS */}
      <View style={styles.card}>
        <Text style={styles.label}>Today</Text>
        <Text style={styles.amount}>₹450</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>This Week</Text>
        <Text style={styles.amount}>₹2,800</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>This Month</Text>
        <Text style={styles.amount}>₹9,200</Text>
      </View>

      <Text style={styles.note}>
        * Earnings calculated from delivered orders
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  back: {
    color: GREEN,
    fontSize: 16,
    fontWeight: "900",
    marginRight: 12,
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "900",
  },

  card: {
    backgroundColor: "#111",
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
  },
  label: {
    color: "#777",
  },
  amount: {
    color: GREEN,
    fontSize: 26,
    fontWeight: "900",
    marginTop: 6,
  },

  note: {
    color: "#555",
    textAlign: "center",
    marginTop: 20,
  },
});
