import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ShoppingItem as ShoppingItemType } from "../features/shopping/shoppingSlice";

interface Props {
  item: ShoppingItemType;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function ShoppingItem({item,onToggle,onEdit,onDelete, }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onToggle} style={styles.checkbox}>
        <Text>{item.purchased ? "✓" : ""}</Text>
      </TouchableOpacity>

      <View style={styles.details}>
        <Text style={[
            styles.name,
            item.purchased && styles.purchased,
          ]}>
          {item.name}
        </Text>
        <Text>Quantity: {item.quantity}</Text>
      </View>

      <TouchableOpacity onPress={onEdit}>
        <Text style={styles.button}>Edit</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onDelete}>
        <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
  },
  checkbox: {
    width: 25,
    height: 25,
    borderWidth: 1,
    borderColor: "#333",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
  purchased: {
    textDecorationLine: "line-through",
    color: "gray",
  },
  button: {
    color: "blue",
    marginHorizontal: 8,
  },
  delete: {
    color: "red",
  },
});