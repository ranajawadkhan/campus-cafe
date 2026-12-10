import { useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import MenuCard from './components/MenuCard';

const CAFE_NAME = 'Campus R.jawad Cafe';

const MENU = [
  { id: '1', name: 'Chicken Burger', price: 250, details: 'Grilled chicken, cheese, lettuce' },
  { id: '2', name: 'French Fries',   price: 120 },
  { id: '3', name: 'Cold Coffee',    price: 180, details: 'Served chilled with ice cream' },
  { id: '4', name: 'Veg Sandwich',   price: 150, details: 'Fresh veggies, toasted bread' },
  { id: '5', name: 'Chocolate Cake', price: 220 },
];

export default function HomeScreen() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  function handleAddToOrder(item: any) {
    setCount(count + 1);
    setTotal(total + item.price);
  }

  function handleClear() {
    setCount(0);
    setTotal(0);
   
  }

  return (
    <View style={styles.container}>
      <Text style={styles.cafeName}>{CAFE_NAME}</Text>

      {MENU.length === 0 ? (
        <Text style={styles.empty}>No items found</Text>
      ) : (
        <Text style={styles.countText}>{MENU.length} items on the menu</Text>
      )}

      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddToOrder(item)}
          />
        )}
      />

      <View style={styles.footer}>
        <Text style={styles.summary}>Items: {count}</Text>
        <Text style={styles.summary}>Total: Rs. {total}</Text>
        <Button title="Clear Order" onPress={handleClear} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f4f4', paddingTop: 50 },
  cafeName:  { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  countText: { fontSize: 16, textAlign: 'center', marginBottom: 10 },
  empty:     { fontSize: 16, textAlign: 'center', marginTop: 30, color: '#999' },
  footer:    { padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#ccc' },
  summary:   { fontSize: 16, marginBottom: 6 },
});