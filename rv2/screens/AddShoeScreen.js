import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, Alert, ActivityIndicator,
} from 'react-native';
import { shoeService } from './shoeService';

export default function AddShoeScreen({ navigation, route }) {
  const editingShoe = route.params?.shoe || null;

  const [formData, setFormData] = useState({
    productCode: editingShoe?.productCode || '',
    productName: editingShoe?.productName || '',
    size: editingShoe?.size?.toString() || '',
    price: editingShoe?.price?.toString() || '',
    quantity: editingShoe?.quantity?.toString() || '',
    description: editingShoe?.description || '',
    image: editingShoe?.image || 'https://via.placeholder.com/150',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    if (!formData.productCode || !formData.productName || !formData.price || !formData.quantity) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin');
      return;
    }

    setLoading(true);
    try {
      if (editingShoe) {
        await shoeService.updateShoe(editingShoe._id || editingShoe.id, formData);
        Alert.alert('✅ Thành công', 'Đã cập nhật sản phẩm');
      } else {
        await shoeService.createShoe(formData);
        Alert.alert('✅ Thành công', 'Đã thêm sản phẩm mới');
      }
      navigation.goBack();
    } catch (error) {
      console.log(error.message);
      Alert.alert('❌ Lỗi', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{editingShoe ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}</Text>

      {['productCode', 'productName', 'size', 'price', 'quantity', 'description'].map((field) => (
        <TextInput
          key={field}
          style={styles.input}
          placeholder={`Nhập ${field}`}
          value={formData[field]}
          onChangeText={(text) => handleChange(field, text)}
        />
      ))}

      <TouchableOpacity
        style={[styles.button, loading && { backgroundColor: '#ccc' }]}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>{editingShoe ? 'Cập nhật' : 'Thêm sản phẩm'}</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff', flexGrow: 1 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 12 },
  button: { backgroundColor: '#007AFF', padding: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: 'bold' },
});
