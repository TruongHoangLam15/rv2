import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  Alert, ActivityIndicator, RefreshControl, Image,
} from 'react-native';
import { shoeService } from './shoeService';

export default function ShoeListScreen({ navigation }) {
  const [shoes, setShoes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchShoes = async () => {
    try {
      const data = await shoeService.getAllShoes();
      setShoes(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      Alert.alert('Lỗi', 'Không thể tải danh sách sản phẩm');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', fetchShoes);
    return unsubscribe;
  }, [navigation]);

  const handleDelete = async (id, name) => {
    Alert.alert('Xác nhận xóa', `Xóa "${name}"?`, [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: async () => {
          const ok = await shoeService.deleteShoe(id);
          if (ok) {
            Alert.alert('Thành công', 'Đã xóa sản phẩm');
            fetchShoes();
          } else Alert.alert('Lỗi', 'Không thể xóa sản phẩm');
        },
      },
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image || 'https://via.placeholder.com/70' }} style={styles.image} />
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.productName}</Text>
        <Text>Mã: {item.productCode}</Text>
        <Text>Giá: {item.price} VNĐ</Text>
        <Text>Kích cỡ: {item.size}</Text>
        <Text>Số lượng: {item.quantity}</Text>
      </View>
      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('AddShoe', { shoe: item })}
        >
          <Text style={{ color: 'white' }}>Sửa</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDelete(item._id || item.id, item.productName)}
        >
          <Text style={{ color: 'white' }}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('AddShoe')}>
        <Text style={styles.addButtonText}>+ Thêm mới</Text>
      </TouchableOpacity>

      <FlatList
        data={shoes}
        renderItem={renderItem}
        keyExtractor={(item) => item._id || item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchShoes} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  addButton: { backgroundColor: '#007AFF', padding: 10, borderRadius: 8, alignItems: 'center', marginBottom: 10 },
  addButtonText: { color: 'white', fontWeight: 'bold' },
  card: { flexDirection: 'row', backgroundColor: '#f2f2f2', borderRadius: 10, marginBottom: 10, padding: 10, alignItems: 'center' },
  image: { width: 70, height: 70, borderRadius: 10, marginRight: 10 },
  name: { fontWeight: 'bold', fontSize: 16 },
  deleteButton: { backgroundColor: '#FF3B30', padding: 8, borderRadius: 6, marginLeft: 5 },
  editButton: { backgroundColor: '#007AFF', padding: 8, borderRadius: 6, marginLeft: 5 },
});
