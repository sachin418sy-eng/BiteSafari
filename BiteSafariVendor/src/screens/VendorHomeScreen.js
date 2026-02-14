import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  Alert,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ORANGE = "#FF6A00";

const API_BASE =
  Platform.OS === "web"
    ? "http://localhost:3000"
    : "http://192.168.0.141:3000"; // 🔴 CHANGE IP

export default function VendorHomeScreen({ navigation }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [view, setView] = useState("ACTIVE"); // ACTIVE | HISTORY

  // ================= FETCH ORDERS =================
  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/orders`);
      const data = await res.json();
      if (data?.success) setOrders(data.orders || []);
    } catch (e) {
      Platform.OS === "web"
        ? window.alert("Backend not running")
        : alert("Backend not running");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ================= STATUS UPDATE =================
  const updateStatus = async (id, status) => {
    try {
      await fetch(`${API_BASE}/api/orders/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      fetchOrders();
    } catch {}
  };

  // ================= CANCEL =================
  const cancelOrder = (order) => {
    const doCancel = () => updateStatus(order._id, "Rejected");

    if (Platform.OS === "web") {
      if (window.confirm("Cancel this order?")) doCancel();
    } else {
      Alert.alert("Cancel Order", "Are you sure?", [
        { text: "No" },
        { text: "Yes", onPress: doCancel },
      ]);
    }
  };

  // ================= LOGOUT =================
  const logout = async () => {
    await AsyncStorage.removeItem("vendorToken");
    navigation.reset({
      index: 0,
      routes: [{ name: "VendorLogin" }],
    });
  };

  // ================= FILTER =================
  const visibleOrders = orders.filter((o) =>
    view === "ACTIVE"
      ? ["New", "Accepted", "Preparing", "Ready"].includes(o.status)
      : ["Picked", "Rejected"].includes(o.status)
  );

  // ================= EARNINGS =================
  const today = new Date().toDateString();
  const todayCompleted = orders.filter(
    (o) =>
      o.status === "Picked" &&
      new Date(o.updatedAt || o.createdAt).toDateString() === today
  );

  const todayEarnings = todayCompleted.reduce(
    (sum, o) => sum + (o.total || 0),
    0
  );

  // ================= RENDER ORDER =================
  const renderOrder = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.orderId}>
        {item.orderId} • {item.status}
      </Text>

      <Text style={styles.gray}>{item.customerName}</Text>
      <Text style={styles.total}>₹{item.total}</Text>

      {/* STATUS ACTIONS */}
      {item.status === "Accepted" && (
        <ActionBtn
          title="Start Preparing"
          onPress={() => updateStatus(item._id, "Preparing")}
        />
      )}

      {item.status === "Preparing" && (
        <ActionBtn
          title="Mark Ready"
          onPress={() => updateStatus(item._id, "Ready")}
        />
      )}

      {item.status === "Ready" && (
        <ActionBtn
          title="Picked"
          onPress={() => updateStatus(item._id, "Picked")}
        />
      )}

      {["Accepted", "Preparing"].includes(item.status) && (
        <ActionBtn
          title="Cancel Order"
          danger
          onPress={() => cancelOrder(item)}
        />
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Vendor Dashboard</Text>
        <Pressable onPress={logout}>
          <Text style={styles.logout}>Logout</Text>
        </Pressable>
      </View>

      {/* EARNINGS */}
      <View style={styles.earnCard}>
        <Text style={styles.gray}>Today Earnings</Text>
        <Text style={styles.earnAmount}>₹{todayEarnings}</Text>
        <Text style={styles.gray}>
          Orders: {todayCompleted.length}
        </Text>
      </View>

      {/* TOGGLE */}
      <View style={styles.toggleRow}>
        <ToggleBtn
          title="Active Orders"
          active={view === "ACTIVE"}
          onPress={() => setView("ACTIVE")}
        />
        <ToggleBtn
          title="History"
          active={view === "HISTORY"}
          onPress={() => setView("HISTORY")}
        />
      </View>

      {/* NAV BUTTONS */}
      <Pressable
        style={styles.navBtn}
        onPress={() => navigation.navigate("VendorMenu")}
      >
        <Text style={styles.navText}>🍽 Manage Menu</Text>
      </Pressable>

      <Pressable
        style={styles.navBtn}
        onPress={() => navigation.navigate("VendorAnalytics")}
      >
        <Text style={styles.navText}>📊 Analytics</Text>
      </Pressable>

      {loading ? (
        <ActivityIndicator color={ORANGE} style={{ marginTop: 30 }} />
      ) : (
        <FlatList
          data={visibleOrders}
          keyExtractor={(i) => i._id}
          renderItem={renderOrder}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                fetchOrders();
              }}
            />
          }
          ListEmptyComponent={
            <Text style={styles.empty}>No orders</Text>
          }
        />
      )}
    </View>
  );
}

// ================= SMALL COMPONENTS =================
const ActionBtn = ({ title, onPress, danger }) => (
  <Pressable
    onPress={onPress}
    style={[
      styles.actionBtn,
      danger && { backgroundColor: "#ff3b30" },
    ]}
  >
    <Text style={styles.actionText}>{title}</Text>
  </Pressable>
);

const ToggleBtn = ({ title, active, onPress }) => (
  <Pressable
    onPress={onPress}
    style={[
      styles.toggleBtn,
      active && { backgroundColor: ORANGE },
    ]}
  >
    <Text style={styles.toggleText}>{title}</Text>
  </Pressable>
);

// ================= STYLES =================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 16 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  title: { color: "#fff", fontSize: 18, fontWeight: "900" },
  logout: { color: ORANGE, fontWeight: "900" },

  earnCard: {
    backgroundColor: "#0f0f0f",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#222",
  },
  earnAmount: {
    color: ORANGE,
    fontSize: 26,
    fontWeight: "900",
    marginVertical: 6,
  },

  toggleRow: { flexDirection: "row", gap: 10, marginVertical: 12 },
  toggleBtn: {
    flex: 1,
    backgroundColor: "#111",
    padding: 12,
    borderRadius: 14,
    alignItems: "center",
  },
  toggleText: { color: "#fff", fontWeight: "900" },

  navBtn: {
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "#222",
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 10,
  },
  navText: { color: "#fff", fontWeight: "900" },

  card: {
    backgroundColor: "#111",
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
  },
  orderId: { color: "#fff", fontWeight: "900" },
  gray: { color: "#aaa", marginTop: 4 },
  total: { color: ORANGE, marginTop: 6 },

  actionBtn: {
    backgroundColor: ORANGE,
    padding: 10,
    borderRadius: 12,
    marginTop: 8,
    alignItems: "center",
  },
  actionText: { color: "#fff", fontWeight: "900" },

  empty: {
    color: "#777",
    textAlign: "center",
    marginTop: 40,
  },
});
