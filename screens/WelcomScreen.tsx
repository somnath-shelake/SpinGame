// screens/WithdrawScreen.tsx
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Appearance,
} from 'react-native';
import Step from '../components/Step';
import MethodItem from '../components/MethodItem';
import ReviewCard from '../components/ReviewCard';
import { MaterialIcons } from '@expo/vector-icons';

// --- Define a strict type for iconType ---
type IconType = 'bank' | 'upi' | 'usdt';

// --- Define type for each withdrawal method ---
interface WithdrawMethod {
  title: string;
  subtitle: string;
  key: string;
  iconType: IconType;
}

const WithdrawScreen: React.FC = () => {
  const colorScheme = Appearance.getColorScheme();
  const darkMode = colorScheme === 'dark';

  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('Bank Transfer');

  // --- NOW the methods array is strictly typed ---
  const methods: WithdrawMethod[] = [
    {
      title: 'Bank Transfer',
      subtitle: 'Direct to your bank account.',
      key: 'Bank Transfer',
      iconType: 'bank',
    },
    {
      title: 'UPI (India Only)',
      subtitle: 'Instant payment to your UPI ID.',
      key: 'UPI',
      iconType: 'upi',
    },
    {
      title: 'USDT (TRC20)',
      subtitle: 'Withdraw via the TRON network.',
      key: 'USDT',
      iconType: 'usdt',
    },
  ];

  const MIN_AMOUNT = 100;
  const MAX_AMOUNT = 50000;
  const FEE_PERCENT = 2;

  const handleAmountChange = (text: string) => {
    const numeric = text.replace(/[^0-9]/g, '');
    if (parseInt(numeric) <= MAX_AMOUNT) setAmount(numeric);
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: darkMode ? '#0B1D38' : '#F0F8FF' },
      ]}
    >
      <ScrollView contentContainerStyle={{ paddingBottom: 80 }}>
        {/* Header */}
        <View style={styles.header}>
          <MaterialIcons
            name="arrow-back"
            size={28}
            color={darkMode ? '#ccc' : '#555'}
          />
          <Text
            style={[styles.headerTitle, { color: darkMode ? '#fff' : '#000' }]}
          >
            Withdraw Funds
          </Text>
          <View style={{ width: 28 }} />
        </View>

        {/* Balance Card */}
        <View
          style={[
            styles.balanceCard,
            { backgroundColor: darkMode ? '#1A365D' : '#fff' },
          ]}
        >
          <Text
            style={[
              styles.balanceLabel,
              { color: darkMode ? '#ccc' : '#666' },
            ]}
          >
            Your Withdrawable Balance
          </Text>
          <Text
            style={[
              styles.balanceValue,
              { color: darkMode ? '#fff' : '#000' },
            ]}
          >
            ₹1,250.00
          </Text>
        </View>

        {/* Step 1 – Amount */}
        <Step stepNumber={1} title="Enter Amount" darkMode={darkMode}>
          <TextInput
            style={[
              styles.amountInput,
              {
                color: darkMode ? '#fff' : '#000',
                borderColor: darkMode ? '#365380' : '#ccc',
                backgroundColor: darkMode ? '#1A365D' : '#fff',
              },
            ]}
            placeholder="₹0.00"
            placeholderTextColor={darkMode ? '#888' : '#aaa'}
            keyboardType="numeric"
            value={amount}
            onChangeText={handleAmountChange}
          />
          <Text
            style={[styles.amountHint, { color: darkMode ? '#ccc' : '#666' }]}
          >
            Min: ₹{MIN_AMOUNT.toFixed(2)}, Max: ₹{MAX_AMOUNT.toFixed(2)}
          </Text>
        </Step>

        {/* Step 2 – Select Method */}
        <Step stepNumber={2} title="Choose Method" darkMode={darkMode}>
          {methods.map((method) => (
            <MethodItem
              key={method.key}
              title={method.title}
              subtitle={method.subtitle}
              iconType={method.iconType} // <-- NOW VALID
              selected={selectedMethod === method.key}
              onPress={() => setSelectedMethod(method.key)}
              darkMode={darkMode}
            />
          ))}
        </Step>

        {/* Step 3 – Review */}
        <Step stepNumber={3} title="Review & Confirm" darkMode={darkMode}>
          <ReviewCard amount={amount} feePercent={FEE_PERCENT} darkMode={darkMode} />

          <Text
            style={{
              marginLeft: 48,
              marginTop: 8,
              color: darkMode ? '#ccc' : '#666',
              textAlign: 'center',
            }}
          >
            Estimated Arrival: 1–3 Business Days
          </Text>

          <TouchableOpacity
            style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 8 }}
          >
            <MaterialIcons name="history" size={16} color="#2196F3" />
            <Text style={{ color: '#2196F3', fontWeight: '500' }}>
              {' '}
              View Withdrawal History
            </Text>
          </TouchableOpacity>
        </Step>
      </ScrollView>

      {/* Bottom Footer */}
      <View
        style={[
          styles.footer,
          { backgroundColor: darkMode ? '#0B1D38' : '#F0F8FF' },
        ]}
      >
        <View style={styles.securityRow}>
          <MaterialIcons name="verified-user" size={20} color="#2196F3" />
          <Text
            style={{
              marginLeft: 4,
              color: '#2196F3',
              fontWeight: '500',
              fontSize: 14,
            }}
          >
            Secure Transaction: Your funds are secured.
          </Text>
        </View>

        <TouchableOpacity style={styles.withdrawButton}>
          <Text style={styles.withdrawButtonText}>Withdraw Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// Styles
const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  headerTitle: { fontSize: 18, fontWeight: '700' },
  balanceCard: {
    margin: 16,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  balanceLabel: { fontSize: 16 },
  balanceValue: { fontSize: 32, fontWeight: '700' },
  amountInput: {
    marginLeft: 48,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 24,
    fontWeight: '700',
  },
  amountHint: { marginLeft: 48, marginTop: 4 },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -2 },
  },
  securityRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  withdrawButton: {
    height: 56,
    backgroundColor: '#2196F3',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  withdrawButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default WithdrawScreen;
