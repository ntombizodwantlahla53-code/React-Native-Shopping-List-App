import { useEffect, useState } from "react";
import {View,Text,TextInput,TouchableOpacity,FlatList,Alert,StyleSheet,} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./../Redux/store";
import {addItem,editItem,deleteItem,togglePurchased,setItems,setErrorMessage,ShoppingItem as ShoppingItemType,} from "./../components/features/shopping/shoppingSlice";
import ShoppingItem from "../components/shhoppingitem/shoppingItem";

export default function Shopping() {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((state: RootState) => state.shopping.items);
  const errorMessage = useSelector((state: RootState) => state.shopping.errorMessage);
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

    if (!trimmedName) {
      dispatch(setErrorMessage("Please enter the item name."));
      return;
    }
    if (!quantity.trim()) {
      dispatch(setErrorMessage("Please enter the quantity."));
      return;
    }

    if (!/^\d+$/.test(quantity.trim()) || itemQuantity <= 0) {
      dispatch(
        setErrorMessage("Invalid quantity. Please enter a number greater than zero.")
      );
      return;
    }
    dispatch(setErrorMessage(""));
    if (editingItem) {
      dispatch(
        editItem({
          ...editingItem,
          name: trimmedName,
          quantity: itemQuantity,
        })
      );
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
    }
    setName("");
    setQuantity("");
  };
  const handleEdit = (item: ShoppingItemType) => {
    setEditingItem(item);
    setName(item.name);
    setQuantity(item.quantity.toString());
    dispatch(setErrorMessage(""));
  };

  const handleDelete = (id: string) => {
    dispatch(deleteItem(id));
  };

  const cancelEdit = () => {
    setEditingItem(null);
    setName("");
    setQuantity("");
    dispatch(setErrorMessage(""));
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

      {errorMessage !== "" && (
        <Text style={styles.errorMessage}>{errorMessage}</Text>
      )}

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
  errorMessage: {
    color: "red",
    fontSize: 14,
    marginBottom: 10,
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