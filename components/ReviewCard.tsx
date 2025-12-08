// components/ReviewCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface ReviewCardProps {
  amount: string;
  feePercent: number;
  darkMode?: boolean;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ amount, feePercent, darkMode = false }) => {
  const numericAmount = parseFloat(amount) || 0;
  const fee = numericAmount * (feePercent / 100);
  const receive = numericAmount - fee;

  return (
    <View style={[styles.card, { backgroundColor: darkMode ? '#1A365D' : '#fff' }]}>
      <View style={styles.row}>
        <Text style={[styles.label, { color: darkMode ? '#ccc' : '#666' }]}>Withdrawal Amount</Text>
        <Text style={[styles.value, { color: darkMode ? '#fff' : '#000' }]}>₹{numericAmount.toFixed(2)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={[styles.label, { color: darkMode ? '#ccc' : '#666' }]}>Service Fee ({feePercent}%)</Text>
        <Text style={[styles.value, { color: darkMode ? '#fff' : '#000' }]}>₹{fee.toFixed(2)}</Text>
      </View>
      <View style={[styles.divider, { borderBottomColor: darkMode ? '#365380' : '#ccc' }]} />
      <View style={styles.row}>
        <Text style={[styles.totalLabel, { color: darkMode ? '#fff' : '#000' }]}>You Will Receive</Text>
        <Text style={[styles.totalValue, { color: '#2196F3' }]}>₹{receive.toFixed(2)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: { marginLeft: 48, padding: 12, borderRadius: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 4 },
  label: { fontSize: 14 },
  value: { fontWeight: '500' },
  divider: { borderBottomWidth: 1, marginVertical: 4 },
  totalLabel: { fontWeight: '700' },
  totalValue: { fontWeight: '700' },
});

export default ReviewCard;
