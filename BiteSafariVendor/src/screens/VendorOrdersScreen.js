import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../api/api";

const ORANGE = "#FF6A00";

export default function VendorOrdersScreen({ navigation }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchOrders = async () => {
    try {
      const token = await AsyncStorage.getItem("vendorToken");

      const res = await api.get("/api/vendor/orders", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data?.success) {
        setOrders(res.data.orders || []);
      } else {
        alert(res.data?.message || "Failed to load orders ❌");
      }
    } catch (err) {
      console.log("fetchOrders error:", err?.message);
      alert("Server error while loading orders ❌");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={ORANGE} />
        <Text style={{ color: "#aaa", marginTop: 10 }}>Loading Orders...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Orders ({orders.length})</Text>

      {orders.length === 0 ? (
        <Text style={styles.empty}>No orders available ✅</Text>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item._id}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={ORANGE}
            />
          }
          contentContainerStyle={{ paddingBottom: 30 }}
          renderItem={({ item }) => (
            <Pressable
              style={styles.orderCard}
              onPress={() =>
                navigation.navigate("VendorOrderDetails", { order: item })
              }
            >
              <View
                style={{ flexDirection: "row", justifyContent: "space-between" }}
              >
                <Text style={styles.orderId}>#{String(item._id).slice(-6)}</Text>
                <Text style={styles.status}>{item.status || "Pending"}</Text>
              </View>

              <Text style={styles.text}>
                Customer: {item.customerName || "Customer"}
              </Text>
              <Text style={styles.text}>Total: ₹{item.totalPrice || 0}</Text>

              <Text style={styles.openText}>Open →</Text>
            </Pressable>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 16 },
  title: { color: ORANGE, fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  orderCard: {
    backgroundColor: "#111",
    borderRadius: 14,
    padding: 14,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#222",
  },
  orderId: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  status: { color: ORANGE, fontWeight: "bold" },
  text: { color: "#ccc", marginTop: 6 },
  openText: {
    color: "#fff",
    marginTop: 10,
    fontWeight: "bold",
    textAlign: "right",
  },
  empty: { color: "#aaa", marginTop: 30, textAlign: "center" },
  center: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
});
