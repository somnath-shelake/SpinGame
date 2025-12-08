// components/Step.tsx
import React, { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface StepProps {
  stepNumber: number;
  title: string;
  children: ReactNode;
  darkMode?: boolean;
}

const Step: React.FC<StepProps> = ({ stepNumber, title, children, darkMode = false }) => {
  return (
    <View style={styles.stepContainer}>
      <View
        style={[
          styles.stepCircle,
          { backgroundColor: darkMode ? '#0B1D38' : '#F0F8FF', borderColor: '#2196F3' },
        ]}
      >
        <Text style={[styles.stepNumber, { color: '#2196F3' }]}>{stepNumber}</Text>
      </View>
      <Text style={[styles.stepTitle, { color: darkMode ? '#fff' : '#000' }]}>{title}</Text>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  stepContainer: { marginHorizontal: 16, marginVertical: 16 },
  stepCircle: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumber: { fontWeight: '700' },
  stepTitle: { marginLeft: 48, fontSize: 18, fontWeight: '700', marginBottom: 8 },
});

export default Step;
