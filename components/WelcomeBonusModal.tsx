// components/WelcomeBonusModal.tsx
import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, Dimensions } from 'react-native';
import { useColorScheme } from 'react-native';

interface WelcomeBonusModalProps {
  bonusAmount?: string;
  onClaim: () => void;
  onClose: () => void;
}

const WelcomeBonusModal: React.FC<WelcomeBonusModalProps> = ({
  bonusAmount = '₹500',
  onClaim,
  onClose,
}) => {
  const darkMode = useColorScheme() === 'dark';
  const screenWidth = Dimensions.get('window').width;
  const maxModalWidth = Math.min(screenWidth - 32, 360);

  return (
    <View style={styles.overlay}>
      <View style={[styles.modalContainer, { maxWidth: maxModalWidth, backgroundColor: darkMode ? '#1E1E1E' : '#fff' }]}>
        {/* Hero Image */}
        <View style={styles.imageContainer}>
          <ImageBackground
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD716pQPczpEZxwVr7lHHdsi9gG4-hAV-HJIDR2u92LX9-9vCHq0xP7iTDQl_D3jMmTCRaxDk_rZjDhjRCpnQgBqLZ-99Ehywmg2gthSs8eL4ypK4zx_V_CbbTNHx0ra8ZR7uU0kG-rz8OSiv7glnGNzqzVU3wqrPqPTLyPQvWlOdNW4jlFQP7KrpthmIzgKY7gQtlKXm2Ht-uChFjjiD9KJuMt4_FQd3SomviQpnf_769UPUEj4YlTevmc3GShYrFforyn7QjuXHKt' }}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        {/* Headline */}
        <Text style={[styles.headline, { color: '#fff' }]}>Your Welcome Bonus is Here!</Text>

        {/* Bonus Amount */}
        <Text style={[styles.bonusAmount, { color: '#fff' }]}>{bonusAmount}</Text>

        {/* Body */}
        <Text style={[styles.description, { color: '#ccc' }]}>
          Use your Bonus Cash to start playing.
        </Text>

        {/* Claim Button */}
        <TouchableOpacity
          style={[styles.claimButton, { backgroundColor: '#197fe6' }]}
          onPress={onClaim}
        >
          <Text style={styles.claimButtonText}>CLAIM MY BONUS</Text>
        </TouchableOpacity>

        {/* Close Button */}
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={[styles.closeButtonText, { color: darkMode ? '#ccc' : '#555' }]}>Maybe Later</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  imageContainer: {
    width: 160,
    height: 160,
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  headline: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  bonusAmount: {
    fontSize: 48,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
  },
  claimButton: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 8,
  },
  claimButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  closeButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  closeButtonText: {
    fontSize: 14,
  },
});

export default WelcomeBonusModal;
