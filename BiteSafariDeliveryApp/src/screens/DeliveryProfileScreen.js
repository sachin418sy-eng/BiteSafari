import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  FlatList,
} from "react-native";

const GREEN = "#2bb673";

export default function DeliveryProfileScreen({ navigation }) {
  const [tab, setTab] = useState("HISTORY"); // HISTORY | RATINGS

  const orderHistory = [
    { id: "1", orderId: "BS1023", amount: 180, date: "12 Sep" },
    { id: "2", orderId: "BS1024", amount: 240, date: "12 Sep" },
    { id: "3", orderId: "BS1025", amount: 320, date: "13 Sep" },
  ];

  const ratings = [
    { id: "1", stars: 5, comment: "Fast delivery" },
    { id: "2", stars: 4, comment: "Good service" },
    { id: "3", stars: 5, comment: "Polite rider" },
  ];

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </Pressable>
        <Text style={styles.title}>My Profile</Text>
      </View>

      {/* RIDER INFO */}
      <View style={styles.card}>
        <Text style={styles.name}>Demo Rider</Text>
        <Text style={styles.info}>📞 +91 9XXXXXXXXX</Text>
        <Text style={styles.info}>🏍 Bike Delivery</Text>
      </View>

      {/* TABS */}
      <View style={styles.tabs}>
        <Pressable
          style={[styles.tabBtn, tab === "HISTORY" && styles.activeTab]}
          onPress={() => setTab("HISTORY")}
        >
          <Text style={styles.tabText}>Orders</Text>
        </Pressable>

        <Pressable
          style={[styles.tabBtn, tab === "RATINGS" && styles.activeTab]}
          onPress={() => setTab("RATINGS")}
        >
          <Text style={styles.tabText}>Ratings</Text>
        </Pressable>
      </View>

      {/* TAB CONTENT */}
      {tab === "HISTORY" ? (
        <FlatList
          data={orderHistory}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <View style={styles.listCard}>
              <Text style={styles.bold}>{item.orderId}</Text>
              <Text style={styles.gray}>
                ₹{item.amount} • {item.date}
              </Text>
            </View>
          )}
        />
      ) : (
        <FlatList
          data={ratings}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <View style={styles.listCard}>
              <Text style={styles.bold}>
                {"⭐".repeat(item.stars)}
              </Text>
              <Text style={styles.gray}>{item.comment}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    padding: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  back: {
    color: GREEN,
    fontWeight: "900",
    marginRight: 12,
    fontSize: 16,
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "900",
  },

  card: {
    backgroundColor: "#111",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  name: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "900",
  },
  info: {
    color: "#aaa",
    marginTop: 6,
  },

  tabs: {
    flexDirection: "row",
    marginBottom: 12,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: "#111",
    borderRadius: 12,
    marginRight: 8,
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: GREEN,
  },
  tabText: {
    color: "#fff",
    fontWeight: "900",
  },

  listCard: {
    backgroundColor: "#111",
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
  },
  bold: {
    color: "#fff",
    fontWeight: "900",
  },
  gray: {
    color: "#aaa",
    marginTop: 4,
  },
});
