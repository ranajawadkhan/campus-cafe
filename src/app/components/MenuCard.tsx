import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function MenuCard({ name, price, details, onPress }: any) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>{details ? details : 'No details yet'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 10,
    padding: 14,
    marginVertical: 6,
    marginHorizontal: 12,
    backgroundColor: '#fff',
  },
  name:    { fontSize: 18, fontWeight: 'bold' },
  price:   { fontSize: 16, color: '#0a7', marginTop: 4 },
  details: { fontSize: 14, color: '#555', marginTop: 6 },
});