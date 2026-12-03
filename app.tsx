import React, { useEffect, useState } from "react";
import {Alert,Modal,SafeAreaView,ScrollView,StyleSheet,Text,TextInput,TouchableOpacity,View,} from "react-native";
import { Provider } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { store } from "./src/app/store";
import {useAppDispatch,useAppSelector,} from "./src/app/hooks";
import {addItem,editItem,deleteItem,togglePurchased,setItems,ShoppingItem,} from "./src/components/features/shopping/shoppingSlice";

const STORAGE_KEY = "shoppingItems";
function ShoppingListScreen() {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.shopping.items);
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [editingItem, setEditingItem] =useState<ShoppingItem | null>(null);
  const [editName, setEditName] = useState("");
  const [editQuantity, setEditQuantity] = useState("1");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadItems() {
      try {
        const savedItems = await AsyncStorage.getItem(STORAGE_KEY);
        if (savedItems) {
          dispatch(setItems(JSON.parse(savedItems)));
        }
      } catch (error) {
        Alert.alert("Error", "Could not load shopping items.");
      } finally {
        setLoading(false);
      }
    }

    loadItems();
  }, [dispatch]);

  useEffect(() => {
    if (!loading) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)
      ).catch(() => {
        Alert.alert("Error", "Could not save shopping items.");
      });
    }
  }, [items, loading]);

  function handleAddItem() {
    if (!itemName.trim()) {
      Alert.alert("Error", "Please enter an item name.");
      return;
    }
    const itemQuantity = Number(quantity);
    if (!Number.isInteger(itemQuantity) || itemQuantity < 1) {
      Alert.alert("Error", "Please enter a valid quantity.");
      return;
    }
    const newItem: ShoppingItem = {
      id: Date.now().toString(),
      name: itemName.trim(),
      quantity: itemQuantity,
      purchased: false,
    };
    dispatch(addItem(newItem));

    setItemName("");
    setQuantity("1");
    Alert.alert("Success", "Item added to your shopping list.");
  }
  function openEdit(item: ShoppingItem) {
    setEditingItem(item);
    setEditName(item.name);
    setEditQuantity(item.quantity.toString());
  }

  function handleEditItem() {
    if (!editingItem || !editName.trim()) {
      Alert.alert("Error", "Please enter an item name.");
      return;
    }
    const itemQuantity = Number(editQuantity);
    if (!Number.isInteger(itemQuantity) || itemQuantity < 1) {
      Alert.alert("Error", "Please enter a valid quantity.");
      return;
    }
    dispatch(
      editItem({
        id: editingItem.id,
        name: editName.trim(),
        quantity: itemQuantity,
      })
    );

    setEditingItem(null);
    setEditName("");
    setEditQuantity("1");

    Alert.alert("Success", "Shopping item updated.");
  }

  function handleDeleteItem(item: ShoppingItem) {
    Alert.alert(
      "Delete item",
      `Delete ${item.name} from your shopping list?`,
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            dispatch(deleteItem(item.id));
            Alert.alert("Deleted", "Item removed from your list.");
          },
        },
      ]
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Shopping List</Text>
        <Text style={styles.subtitle}>
          Keep track of what you need to buy
        </Text>
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Add New Item</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter item name"
            value={itemName}
            onChangeText={setItemName}/>

          <TextInput
            style={styles.input}
            placeholder="Enter quantity"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="number-pad"/>

          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddItem}>
            <Text style={styles.buttonText}>Add Item</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>My Shopping Items</Text>
          <Text style={styles.itemCount}>
            {items.length} items
          </Text>
        </View>
        {loading ? (
          <Text style={styles.emptyText}>
            Loading shopping list...
          </Text>
        ) : items.length === 0 ? (
          <Text style={styles.emptyText}>
            No shopping items added yet.
          </Text>
        ) : (
          items.map((item) => (
            <View style={styles.itemCard} key={item.id}>
              <View style={styles.itemInformation}>
                <TouchableOpacity
                  style={[
                    styles.checkbox,
                    item.purchased && styles.checkedBox,
                  ]}
                  onPress={() => dispatch(togglePurchased(item.id))}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: item.purchased }}
                  accessibilityLabel={`Mark ${item.name} as purchased`}>
                  <Text style={styles.checkText}>
                    {item.purchased ? "✓" : ""}
                  </Text>
                </TouchableOpacity>

                <View style={styles.itemDetails}>
                  <Text
                    style={[
                      styles.itemName,
                      item.purchased && styles.purchasedText,
                    ]}>
                    {item.name}
                  </Text>

                  <Text style={styles.quantityText}>
                    Quantity: {item.quantity}
                  </Text>
                  <Text style={styles.statusText}>
                    {item.purchased ? "Purchased" : "Not purchased"}
                  </Text>
                </View>
              </View>
              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => openEdit(item)}>
                  <Text style={styles.buttonText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDeleteItem(item)}>
                  <Text style={styles.buttonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>
      <Modal
        visible={editingItem !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setEditingItem(null)}>
        <View style={styles.modalBackground}>
          <View style={styles.modalCard}>
            <Text style={styles.sectionTitle}>Edit Shopping Item</Text>

            <TextInput
              style={styles.input}
              placeholder="Item name"
              value={editName}
              onChangeText={setEditName}/>

            <TextInput
              style={styles.input}
              placeholder="Quantity"
              value={editQuantity}
              onChangeText={setEditQuantity}
              keyboardType="number-pad"/>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.addButton}
                onPress={handleEditItem}>
                <Text style={styles.buttonText}>Save Changes</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setEditingItem(null)}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
export default function App() {
  return (
    <Provider store={store}>
      <ShoppingListScreen />
    </Provider>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#222222",
    textAlign: "center",
    marginTop: 20,
  },
  subtitle: {
    fontSize: 15,
    color: "#777777",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 25,
  },
  formCard: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 12,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#222222",
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DDDDDD",
    borderRadius: 8,
    padding: 13,
    marginTop: 12,
    color: "#222222",
  },
  addButton: {
    backgroundColor: "#333333",
    padding: 13,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  itemCount: {
    color: "#777777",
  },
  emptyText: {
    textAlign: "center",
    color: "#777777",
    marginTop: 25,
  },
  itemCard: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 10,
    marginBottom: 15,
  },
  itemInformation: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 25,
    height: 25,
    borderWidth: 1,
    borderColor: "#777777",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
  },
  checkedBox: {
    backgroundColor: "#333333",
    borderColor: "#333333",
  },
  checkText: {
    color: "white",
    fontWeight: "bold",
  },
  itemDetails: {
    marginLeft: 12,
    flex: 1,
  },
  itemName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222222",
  },
  purchasedText: {
    textDecorationLine: "line-through",
    color: "#888888",
  },
  quantityText: {
    color: "#555555",
    marginTop: 5,
  },
  statusText: {
    color: "#777777",
    fontSize: 12,
    marginTop: 4,
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 15,
  },
  editButton: {
    backgroundColor: "#333333",
    padding: 10,
    borderRadius: 7,
  },
  deleteButton: {
    backgroundColor: "#A33D3D",
    padding: 10,
    borderRadius: 7,
  },
  cancelButton: {
    backgroundColor: "#777777",
    padding: 13,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  modalCard: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
  },
});