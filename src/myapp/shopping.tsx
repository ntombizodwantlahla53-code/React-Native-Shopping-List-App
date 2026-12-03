import { useEffect, useState } from "react";
import {View,Text,TextInput,TouchableOpacity,FlatList,Alert,StyleSheet,} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./../Redux/store";
import {addItem,editItem,deleteItem,togglePurchased,setItems,ShoppingItem as ShoppingItemType,} from "./../components/features/shopping/shoppingSlice";
import ShoppingItem from "../components/shhoppingitem/shoppingItem";

export default function Shopping() {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.shopping.items);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [editingItem, setEditingItem] = useState<ShoppingItemType | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadItems = async () => {
      try {
        const savedItems = await AsyncStorage.getItem("shoppingItems");
        if (savedItems !== null) {
          dispatch(setItems(JSON.parse(savedItems)));
        }
      } catch {
        Alert.alert("Error", "Could not load shopping items.");
      } finally {
        setLoaded(true);
      }
    };
    loadItems();
  }, [dispatch]);

  useEffect(() => {
    if (loaded) {
      AsyncStorage.setItem("shoppingItems", JSON.stringify(items)).catch(() => {
        Alert.alert("Error", "Could not save shopping items.");
      });
    }
  }, [items, loaded]);
  const handleSave = () => {
    const trimmedName = name.trim();
    const itemQuantity = Number(quantity);
    if (!trimmedName || !quantity.trim() || !Number.isInteger(itemQuantity) || itemQuantity <= 0) {
      Alert.alert("Invalid input", "Enter an item name and a valid quantity.");
      return;
    }
    if (editingItem) {
      dispatch(
        editItem({
          ...editingItem,
          name: trimmedName,
          quantity: itemQuantity,
        })
      );
      Alert.alert("Success", "Item updated.");
      setEditingItem(null);
    } else {
      dispatch(
        addItem({
          id: Date.now().toString(),
          name: trimmedName,
          quantity: itemQuantity,
          purchased: false,
        })
      );
      Alert.alert("Success", "Item added.");
    }
    setName("");
    setQuantity("");
  };
  const handleEdit = (item: ShoppingItemType) => {
    setEditingItem(item);
    setName(item.name);
    setQuantity(item.quantity.toString());
  };
  const handleDelete = (id: string) => {
    Alert.alert("Delete item", "Are you sure you want to delete this item?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          dispatch(deleteItem(id));
          Alert.alert("Success", "Item deleted.");
        },
      },
    ]);
  };
  const cancelEdit = () => {
    setEditingItem(null);
    setName("");
    setQuantity("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Shopping List</Text>
      <TextInput style={styles.input}
        placeholder="Enter item name"
        value={name}
        onChangeText={setName}/>

      <TextInput style={styles.input}
        placeholder="Enter quantity"
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="numeric"/>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveText}>
          {editingItem ? "Update Item" : "Add Item"}
        </Text>
      </TouchableOpacity>
      {editingItem && (
        <TouchableOpacity onPress={cancelEdit}>
          <Text style={styles.cancel}>Cancel Edit</Text>
        </TouchableOpacity>
      )}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ShoppingItem
            item={item}
            onToggle={() => dispatch(togglePurchased(item.id))}
            onEdit={() => handleEdit(item)}
            onDelete={() => handleDelete(item.id)}/>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No shopping items added yet.</Text>
        }/>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 20,
    paddingTop: 60,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cccccc",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
  },
  saveButton: {
    backgroundColor: "#333333",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  saveText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  cancel: {
    color: "red",
    marginBottom: 15,
  },
  empty: {
    textAlign: "center",
    marginTop: 30,
    color: "gray",
  },
});