import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  FlatList,
  TextInput,
  Alert,
  Platform,
  Modal,
} from "react-native";

const ORANGE = "#FF6A00";

// ✅ Web = localhost, Mobile = PC IP
const API_BASE =
  Platform.OS === "web"
    ? "http://localhost:3000"
    : "http://192.168.0.141:3000"; // ✅ change to your PC IP

export default function VendorMenuScreen({ navigation }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // add/edit modal
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const showMsg = (msg) => {
    Platform.OS === "web" ? window.alert(msg) : alert(msg);
  };

  const fetchMenu = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/api/menu`);
      const data = await res.json();
      if (data?.success) setItems(data.items || []);
    } catch (e) {
      showMsg("❌ Failed to load menu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const openAddModal = () => {
    setEditingItem(null);
    setName("");
    setPrice("");
    setCategory("");
    setModalVisible(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setName(item.name || "");
    setPrice(String(item.price ?? ""));
    setCategory(item.category || "");
    setModalVisible(true);
  };

  const saveItem = async () => {
    if (!name.trim()) return showMsg("Enter item name");
    if (!price.trim()) return showMsg("Enter price");

    try {
      // ✅ EDIT
      if (editingItem) {
        const res = await fetch(`${API_BASE}/api/menu/${editingItem._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            price: Number(price),
            category: category || "General",
            isAvailable: editingItem.isAvailable ?? true,
          }),
        });

        const data = await res.json();

        if (data?.success) {
          setItems((prev) =>
            prev.map((x) => (x._id === editingItem._id ? data.item : x))
          );
          setModalVisible(false);
          setEditingItem(null);
          showMsg("✅ Item updated");
        } else {
          showMsg("❌ Update failed");
        }
        return;
      }

      // ✅ ADD
      const res = await fetch(`${API_BASE}/api/menu`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          price: Number(price),
          category: category || "General",
        }),
      });

      const data = await res.json();

      if (data?.success) {
        setItems((prev) => [data.item, ...prev]);
        setModalVisible(false);
        showMsg("✅ Item added");
      } else {
        showMsg("❌ Add failed");
      }
    } catch (e) {
      showMsg("❌ Save failed");
    }
  };

  const toggleAvailability = async (item) => {
    try {
      const res = await fetch(`${API_BASE}/api/menu/${item._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          isAvailable: !item.isAvailable,
        }),
      });

      const data = await res.json();
      if (data?.success) {
        setItems((prev) =>
          prev.map((x) => (x._id === item._id ? data.item : x))
        );
      }
    } catch (e) {
      showMsg("❌ Toggle failed");
    }
  };

  const deleteItem = async (item) => {
    const doDelete = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/menu/${item._id}`, {
          method: "DELETE",
        });

        const data = await res.json();
        if (data?.success) {
          setItems((prev) => prev.filter((x) => x._id !== item._id));
          showMsg("✅ Deleted");
        } else {
          showMsg("❌ Delete failed");
        }
      } catch (e) {
        showMsg("❌ Delete failed");
      }
    };

    if (Platform.OS === "web") {
      const ok = window.confirm(`Delete "${item.name}"?`);
      if (ok) doDelete();
      return;
    }

    Alert.alert("Delete Item", `Delete "${item.name}"?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: doDelete },
    ]);
  };

  const renderItem = ({ item }) => {
    return (
      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.price}>₹{item.price}</Text>
        </View>

        <Text style={styles.gray}>
          {item.category || "General"} •{" "}
          <Text style={{ color: item.isAvailable ? "#2bb673" : "#ff3b30" }}>
            {item.isAvailable ? "Available" : "Unavailable"}
          </Text>
        </Text>

        <View style={styles.btnRow}>
          <Pressable
            style={[styles.smallBtn, { backgroundColor: ORANGE }]}
            onPress={() => openEditModal(item)}
          >
            <Text style={styles.smallBtnText}>Edit</Text>
          </Pressable>

          <Pressable
            style={[
              styles.smallBtn,
              {
                backgroundColor: "#111",
                borderWidth: 1,
                borderColor: "#222",
              },
            ]}
            onPress={() => toggleAvailability(item)}
          >
            <Text style={styles.smallBtnText}>
              {item.isAvailable ? "Disable" : "Enable"}
            </Text>
          </Pressable>

          <Pressable
            style={[styles.smallBtn, { backgroundColor: "#ff3b30" }]}
            onPress={() => deleteItem(item)}
          >
            <Text style={styles.smallBtnText}>Delete</Text>
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Top header */}
      <View style={styles.header}>
        <Pressable style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={{ color: "#fff", fontWeight: "900" }}>← Back</Text>
        </Pressable>

        <Text style={styles.headerTitle}>Menu</Text>

        <Pressable style={styles.addBtn} onPress={openAddModal}>
          <Text style={{ color: "#fff", fontWeight: "900" }}>+ Add</Text>
        </Pressable>
      </View>

      <Text style={styles.apiText}>API: {API_BASE}</Text>

      <Pressable style={styles.refreshBtn} onPress={fetchMenu}>
        <Text style={{ color: "#fff", fontWeight: "900" }}>
          {loading ? "Loading..." : "Refresh Menu"}
        </Text>
      </Pressable>

      <FlatList
        data={items}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 40, paddingTop: 10 }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No menu items yet ✅</Text>
        }
      />

      {/* Add/Edit Modal */}
      <Modal transparent visible={modalVisible} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              {editingItem ? "Edit Item" : "Add New Item"}
            </Text>

            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Item Name"
              placeholderTextColor="#666"
              style={styles.input}
            />

            <TextInput
              value={price}
              onChangeText={setPrice}
              placeholder="Price (e.g. 80)"
              placeholderTextColor="#666"
              keyboardType="number-pad"
              style={styles.input}
            />

            <TextInput
              value={category}
              onChangeText={setCategory}
              placeholder="Category (Optional)"
              placeholderTextColor="#666"
              style={styles.input}
            />

            <View style={{ flexDirection: "row", gap: 10, marginTop: 10 }}>
              <Pressable
                style={[
                  styles.modalBtn,
                  {
                    backgroundColor: "#111",
                    borderWidth: 1,
                    borderColor: "#222",
                  },
                ]}
                onPress={() => {
                  setModalVisible(false);
                  setEditingItem(null);
                }}
              >
                <Text style={styles.modalBtnText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={[styles.modalBtn, { backgroundColor: ORANGE }]}
                onPress={saveItem}
              >
                <Text style={styles.modalBtnText}>
                  {editingItem ? "Update" : "Save"}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 16 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
  },
  headerTitle: { color: "#fff", fontWeight: "900", fontSize: 18 },

  backBtn: {
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "#222",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
  },
  addBtn: {
    backgroundColor: ORANGE,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },

  apiText: { color: "#666", fontSize: 12, marginTop: 6 },

  refreshBtn: {
    marginTop: 10,
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "#222",
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
  },

  card: {
    backgroundColor: "#0f0f0f",
    borderWidth: 1,
    borderColor: "#222",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
  },
  rowBetween: { flexDirection: "row", justifyContent: "space-between" },
  itemName: { color: "#fff", fontWeight: "900", fontSize: 16 },
  price: { color: ORANGE, fontWeight: "900" },
  gray: { color: "#aaa", marginTop: 6 },

  btnRow: { flexDirection: "row", gap: 10, marginTop: 12 },
  smallBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: "center",
  },
  smallBtnText: { color: "#fff", fontWeight: "900", fontSize: 13 },

  emptyText: {
    color: "#777",
    textAlign: "center",
    marginTop: 60,
    fontWeight: "800",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.75)",
    justifyContent: "center",
    padding: 18,
  },
  modalBox: {
    backgroundColor: "#0f0f0f",
    borderWidth: 1,
    borderColor: "#222",
    borderRadius: 18,
    padding: 16,
  },
  modalTitle: { color: "#fff", fontWeight: "900", fontSize: 18 },
  input: {
    marginTop: 12,
    backgroundColor: "#111",
    borderWidth: 1,
    borderColor: "#222",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: "#fff",
  },
  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: "center",
  },
  modalBtnText: { color: "#fff", fontWeight: "900" },
});
