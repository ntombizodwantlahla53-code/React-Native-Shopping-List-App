import { Alert, View, Text, TextInput, Pressable, StyleSheet} from 'react-native';
import { useState ,useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router ,useLocalSearchParams } from 'expo-router';

interface List {
  id: string;
  category?: string;
  notes: string;
  description: string;
  dateAdded: string;
  dateUpdated?: string;
  email: string;
}
export default function Editlist() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [category, setCategory] = useState('');
  const [notes, setNotes] = useState('');
  const [description, setDescription] = useState('');
  const [originalList, setOriginalList] = useState<List | null>(null);
  useEffect(() => {
    const getList = async () => {
      try {
        const currentUserData = await AsyncStorage.getItem('currentUser');
        const savedLists = await AsyncStorage.getItem('lists');

        if (!currentUserData || !savedLists) {
          router.replace('/login');
          return;
        }
        const currentUser = JSON.parse(currentUserData);
        const allLists: List[] = JSON.parse(savedLists);
        const selectedList = allLists.find(
         list => list.id === id && list.email === currentUser.email
        );
        if (!selectedList) {
          Alert.alert('Error', 'List not found.');
          router.replace('/home');
          return;
        }
        setOriginalList(selectedList);
        setCategory(selectedList.category || '');
        setNotes(selectedList.notes);
        setDescription(selectedList.description);
      } catch (error) {
        Alert.alert('Error', 'Could not load the list.');
        console.log(error);
      }
    };
    getList();
  }, [id]);

  const handleUpdateList = async () => {
    if (!notes.trim() || !category.trim()) {
      Alert.alert('Error', 'Please enter your notes and category.');
      return;
    }
    try {
      const currentUserData = await AsyncStorage.getItem('currentUser');
      const savedLists = await AsyncStorage.getItem('lists');
      if (!currentUserData || !savedLists || !originalList) {
        Alert.alert('Error', 'Could not update the list.');
        return;
      }
      const currentUser = JSON.parse(currentUserData);
      const allLists: List[] = JSON.parse(savedLists);
      const updatedLists = allLists.map(list => {
        if (list.id === id && list.email === currentUser.email) {
          return {
            ...list,
            category: category.trim(),
            notes: notes.trim(),
            description: description.trim(),
            dateUpdated: new Date().toISOString()
          };
        }
        return list;
      });
      await AsyncStorage.setItem('lists', JSON.stringify(updatedLists));
      Alert.alert('Success', 'List updated successfully!');
      router.replace('/home');
    } catch (error) {
      Alert.alert('Error', 'Could not update the list.');
      console.log(error);
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Edit List</Text>
      <Text style={styles.label}>Category (Optional)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter category"
        placeholderTextColor="#717171"
        value={category}
        onChangeText={setCategory}/>

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={styles.description}
        placeholder="Enter description"
        placeholderTextColor="#717171"
        multiline
        value={description}
        onChangeText={setDescription}/>

      <Text style={styles.label}>Notes</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter notes"
        placeholderTextColor="#717171"
        value={notes}
        onChangeText={setNotes}/>

      <Pressable style={styles.saveButton} onPress={handleUpdateList}>
        <Text style={styles.buttonText}>Save Changes</Text>
      </Pressable>
      <Pressable
        style={styles.cancelButton}
        onPress={() => router.replace('/home')}>
        <Text style={styles.buttonText}>Cancel</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#010709',
    padding: 20,
    justifyContent: 'center',
  },
  heading: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  label: {
    color: '#ffffff',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#121c24',
    color: '#ffffff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 20,
  },
  description: {
    backgroundColor: '#121c24',
    color: '#ffffff',
    padding: 14,
    borderRadius: 8,
    height: 130,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  saveButton: {
    backgroundColor: '#306A68',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  cancelButton: {
    backgroundColor: '#555555',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});