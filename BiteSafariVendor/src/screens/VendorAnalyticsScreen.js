import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Platform,
} from "react-native";

const ORANGE = "#FF6A00";

const API_BASE =
  Platform.OS === "web"
    ? "http://localhost:3000"
    : "http://192.168.0.141:3000"; // 🔴 change IP

export default function VendorAnalyticsScreen({ navigation }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/api/orders`)
      .then((r) => r.json())
      .then((d) => d?.success && setOrders(d.orders || []));
  }, []);

  const today = new Date().toDateString();

  const todayOrders = orders.filter(
    (o) => new Date(o.createdAt).toDateString() === today
  );

  const completed = orders.filter((o) => o.status === "Picked");
  const cancelled = orders.filter((o) => o.status === "Rejected");

  const sum = (arr) => arr.reduce((s, o) => s + (o.total || 0), 0);

  const statusCount = (status) =>
    orders.filter((o) => o.status === status).length;

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>Analytics</Text>
      </View>

      {/* Today */}
      <View style={styles.card}>
        <Text style={styles.label}>Today Earnings</Text>
        <Text style={styles.big}>₹{sum(todayOrders)}</Text>
        <Text style={styles.gray}>Orders: {todayOrders.length}</Text>
      </View>

      {/* Total */}
      <View style={styles.card}>
        <Text style={styles.label}>Total Earnings</Text>
        <Text style={styles.big}>₹{sum(completed)}</Text>
        <Text style={styles.gray}>
          Completed Orders: {completed.length}
        </Text>
      </View>

      {/* Cancelled */}
      <View style={styles.card}>
        <Text style={styles.label}>Cancelled Orders</Text>
        <Text style={styles.big}>{cancelled.length}</Text>
      </View>

      {/* Status Breakdown */}
      <View style={styles.card}>
        <Text style={styles.label}>Order Status</Text>

        {["New", "Accepted", "Preparing", "Ready", "Picked", "Rejected"].map(
          (s) => (
            <View key={s} style={styles.row}>
              <Text style={styles.gray}>{s}</Text>
              <Text style={styles.count}>{statusCount(s)}</Text>
            </View>
          )
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 16 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  back: { color: "#fff", fontWeight: "900" },
  title: { color: "#fff", fontSize: 18, fontWeight: "900" },

  card: {
    backgroundColor: "#0f0f0f",
    borderWidth: 1,
    borderColor: "#222",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  label: { color: "#aaa", marginBottom: 6 },
  big: { color: ORANGE, fontSize: 24, fontWeight: "900" },
  gray: { color: "#888" },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },
  count: { color: "#fff", fontWeight: "900" },
});
