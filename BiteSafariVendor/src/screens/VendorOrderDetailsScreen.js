import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../api/api";

const ORANGE = "#FF6A00";

export default function VendorOrderDetailsScreen({ route, navigation }) {
  const { order } = route.params;

  const [status, setStatus] = useState(order.status || "Pending");
  const [loading, setLoading] = useState(false);

  const updateStatus = async (newStatus) => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem("vendorToken");

      const res = await api.patch(
        `/api/vendor/orders/${order._id}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data?.success) {
        setStatus(newStatus);
        alert("Status Updated ✅");
      } else {
        alert(res.data?.message || "Failed to update status ❌");
      }
    } catch (err) {
      console.log("updateStatus error:", err?.message);
      alert("Server error while updating status ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#000" }}>
      <View style={styles.container}>
        <Text style={styles.orderId}>Order #{String(order._id).slice(-6)}</Text>
        <Text style={styles.text}>
          Customer: {order.customerName || "Customer"}
        </Text>
        <Text style={styles.text}>Total Bill: ₹{order.totalPrice || 0}</Text>

        <View style={styles.box}>
          <Text style={styles.sectionTitle}>Items</Text>

          {(order.items || []).length === 0 ? (
            <Text style={{ color: "#888", marginTop: 6 }}>No items</Text>
          ) : (
            order.items.map((it, idx) => (
              <Text key={idx} style={styles.itemText}>
                • {it.name} × {it.qty} (₹{it.price})
              </Text>
            ))
          )}
        </View>

        <View style={styles.box}>
          <Text style={styles.sectionTitle}>Current Status</Text>
          <Text style={styles.statusText}>{status}</Text>
        </View>

        <Text style={styles.sectionTitle}>Update Status</Text>

        {loading && (
          <View style={{ marginTop: 10 }}>
            <ActivityIndicator color={ORANGE} />
          </View>
        )}

        <View style={{ gap: 10, marginTop: 10 }}>
          <Pressable
            style={styles.btn}
            onPress={() => updateStatus("Accepted")}
            disabled={loading}
          >
            <Text style={styles.btnText}>Accept Order</Text>
          </Pressable>

          <Pressable
            style={styles.btn}
            onPress={() => updateStatus("Preparing")}
            disabled={loading}
          >
            <Text style={styles.btnText}>Mark Preparing</Text>
          </Pressable>

          <Pressable
            style={styles.btn}
            onPress={() => updateStatus("Ready")}
            disabled={loading}
          >
            <Text style={styles.btnText}>Mark Ready</Text>
          </Pressable>

          <Pressable
            style={styles.btn}
            onPress={() => updateStatus("Picked Up")}
            disabled={loading}
          >
            <Text style={styles.btnText}>Mark Picked Up</Text>
          </Pressable>

          <Pressable
            style={[
              styles.btn,
              { backgroundColor: "#111", borderWidth: 1, borderColor: "#222" },
            ]}
            onPress={() => updateStatus("Rejected")}
            disabled={loading}
          >
            <Text style={[styles.btnText, { color: ORANGE }]}>
              Reject Order
            </Text>
          </Pressable>
        </View>

        <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>⬅ Back</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  orderId: { color: ORANGE, fontSize: 22, fontWeight: "bold" },
  text: { color: "#ccc", marginTop: 8 },
  box: {
    backgroundColor: "#111",
    borderRadius: 14,
    padding: 14,
    marginTop: 18,
    borderWidth: 1,
    borderColor: "#222",
  },
  sectionTitle: { color: "#fff", fontSize: 16, fontWeight: "bold", marginTop: 16 },
  itemText: { color: "#ddd", marginTop: 6 },
  statusText: { color: ORANGE, fontWeight: "bold", marginTop: 8, fontSize: 16 },
  btn: {
    backgroundColor: ORANGE,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "bold" },
  backBtn: {
    marginTop: 20,
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#222",
    alignItems: "center",
  },
});
