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

export default function VendorFoodsScreen({ navigation }) {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchFoods = async () => {
    try {
      const token = await AsyncStorage.getItem("vendorToken");

      const res = await api.get("/api/vendor/foods", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data?.success) {
        setFoods(res.data.foods || []);
      } else {
        alert(res.data?.message || "Failed to load foods ❌");
      }
    } catch (err) {
      console.log("fetchFoods error:", err?.message);
      alert("Server error while loading foods ❌");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const unsub = navigation.addListener("focus", fetchFoods);
    return unsub;
  }, [navigation]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchFoods();
  }, []);

  const deleteFood = async (foodId) => {
    try {
      const token = await AsyncStorage.getItem("vendorToken");

      const res = await api.delete(`/api/vendor/foods/${foodId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data?.success) {
        alert("Food Deleted ✅");
        fetchFoods();
      } else {
        alert(res.data?.message || "Delete failed ❌");
      }
    } catch (err) {
      alert("Server error while deleting ❌");
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={ORANGE} />
        <Text style={{ color: "#aaa", marginTop: 10 }}>Loading Foods...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Foods ({foods.length})</Text>

      <Pressable
        style={styles.addBtn}
        onPress={() => navigation.navigate("VendorAddFood")}
      >
        <Text style={styles.addText}>+ Add New Food</Text>
      </Pressable>

      {foods.length === 0 ? (
        <Text style={styles.empty}>No foods added yet ✅</Text>
      ) : (
        <FlatList
          data={foods}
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
            <View style={styles.foodCard}>
              <Text style={styles.foodName}>{item.name}</Text>
              <Text style={styles.foodText}>₹{item.price}</Text>
              <Text style={styles.foodText}>
                Category: {item.category || "Food"}
              </Text>

              <View style={{ flexDirection: "row", gap: 10, marginTop: 12 }}>
                <Pressable
                  style={[styles.actionBtn, { backgroundColor: ORANGE }]}
                  onPress={() =>
                    navigation.navigate("VendorEditFood", { food: item })
                  }
                >
                  <Text style={styles.actionText}>Edit</Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.actionBtn,
                    {
                      backgroundColor: "#222",
                      borderWidth: 1,
                      borderColor: "#333",
                    },
                  ]}
                  onPress={() => deleteFood(item._id)}
                >
                  <Text style={[styles.actionText, { color: ORANGE }]}>
                    Delete
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 16 },
  title: { color: ORANGE, fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  addBtn: {
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "#222",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  addText: { color: ORANGE, fontWeight: "bold" },
  foodCard: {
    backgroundColor: "#111",
    borderRadius: 14,
    padding: 14,
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#222",
  },
  foodName: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  foodText: { color: "#aaa", marginTop: 6 },
  actionBtn: { flex: 1, padding: 12, borderRadius: 12, alignItems: "center" },
  actionText: { color: "#fff", fontWeight: "bold" },
  empty: { color: "#aaa", marginTop: 30, textAlign: "center" },
  center: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
});
