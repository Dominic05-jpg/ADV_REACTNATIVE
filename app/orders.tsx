import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Button,
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function OrdersScreen() {
  const router = useRouter();

  const [orders, setOrders] = useState([
    { id: 'o1', title: 'Mingkey — 2 yrs', fedCount: 0 },
    { id: 'o2', title: 'Mikey — 1 yr', fedCount: 0 },
    { id: 'o3', title: 'Nana — 4 yrs', fedCount: 0 },
  ]);
  const [name, setName] = useState('');
  const [selectedCatId, setSelectedCatId] = useState<string | null>(null);
  const [feedModalVisible, setFeedModalVisible] = useState(false);

  const STORAGE_KEY = 'myapp_orders_v1';

  useEffect(() => {
    async function load() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setOrders(JSON.parse(raw));
      } catch (e) { console.error(e); }
    }
    load();
  }, []);

  useEffect(() => {
    async function save() {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
      } catch (e) { console.error(e); }
    }
    save();
  }, [orders]);

  // Requirement: Button/TouchableOpacity must respond to press
  function addCat() {
    const trimmed = name.trim();
    if (!trimmed) {
      // Requirement: Show alert when button is pressed (Validation case)
      Alert.alert('Validation', 'Please enter a cat name');
      return;
    }
    const newCat = { id: String(Date.now()), title: trimmed, fedCount: 0 };
    setOrders((prev) => [newCat, ...prev]);
    setName('');
    // Requirement: Show alert when button is pressed (Success case)
    Alert.alert('Success', `${trimmed} has been added!`);
  }

  function handleCatPress(catId: string) {
    setSelectedCatId(catId);
    setFeedModalVisible(true);
  }

  function handleCloseModal() {
    setFeedModalVisible(false);
    setSelectedCatId(null);
    // Requirement: Show alert when Modal is closed
    Alert.alert('Modal Status', 'This is a modal closing alert');
  }

  function handleFeedChoice(food: string) {
    if (!selectedCatId) return;
    setOrders((prev) =>
      prev.map((o) => (o.id === selectedCatId ? { ...o, fedCount: (o.fedCount || 0) + 1 } : o))
    );
    handleCloseModal();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Cats</Text>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleCatPress(item.id)} style={styles.item}>
            <Text style={styles.catName}>{item.title}</Text>
            <Text style={styles.fedText}>Fed {item.fedCount || 0}x today</Text>
          </TouchableOpacity>
        )}
      />

      {/* Requirement: Modal Section */}
      <Modal visible={feedModalVisible} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            {/* Requirement: Display text: "This is a modal" */}
            <Text style={styles.modalTitle}>This is a modal</Text>
            
            <TouchableOpacity style={styles.foodButton} onPress={() => handleFeedChoice('Kibble')}>
              <Text style={styles.foodText}>Feed Kibble</Text>
            </TouchableOpacity>

            {/* Requirement: Include a close button */}
            <Button title="Close Modal" onPress={handleCloseModal} />
          </View>
        </View>
      </Modal>

      {/* Requirement: KeyboardAvoidingView wrapping input section */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inputSection}
      >
        {/* Requirement: TextInput must accept user input */}
        <TextInput
          placeholder="New cat name..."
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
        {/* Requirement: Button to respond to press */}
        <Button title="Add Cat" color="#FF9F1C" onPress={addCat} />
      </KeyboardAvoidingView>

      <View style={styles.footer}>
        <Button title="Back to Home" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f9f9f9' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  item: { padding: 16, backgroundColor: '#fff', borderRadius: 12, marginBottom: 10, elevation: 2 },
  catName: { fontSize: 18, fontWeight: '500' },
  fedText: { marginTop: 4, color: '#FF9F1C' },
  modalBackdrop: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalCard: { width: '80%', backgroundColor: '#fff', padding: 24, borderRadius: 20, alignItems: 'center' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 20 },
  foodButton: { width: '100%', padding: 15, borderRadius: 12, backgroundColor: '#FF9F1C', alignItems: 'center', marginBottom: 12 },
  foodText: { color: '#fff', fontWeight: 'bold' },
  inputSection: { padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#eee' },
  input: { backgroundColor: '#f0f0f0', padding: 12, borderRadius: 8, marginBottom: 10 },
  footer: { padding: 10 }
});