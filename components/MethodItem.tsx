// components/MethodItem.tsx
import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

// ---- Strict union type for icons ----
export type IconType = 'bank' | 'upi' | 'usdt';

// ---- Props for MethodItem ----
export interface MethodItemProps {
  title: string;
  subtitle: string;
  iconType: IconType;
  selected: boolean;
  darkMode: boolean;
  onPress: () => void;
}

// ---- Map icon types to MaterialIcons names ----
const iconMap: Record<IconType, keyof typeof MaterialIcons.glyphMap> = {
  bank: 'account-balance',
  upi: 'qr-code',
  usdt: 'currency-bitcoin',
};

const MethodItem: React.FC<MethodItemProps> = ({
  title,
  subtitle,
  iconType,
  selected,
  darkMode,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.container,
        {
          backgroundColor: darkMode ? '#13284A' : '#fff',
          borderColor: selected ? '#2196F3' : darkMode ? '#2a3b55' : '#ccc',
        },
      ]}
    >
      {/* Icon */}
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: darkMode ? '#0E1C33' : '#e8f1ff' },
        ]}
      >
        <MaterialIcons
          name={iconMap[iconType]}
          size={28}
          color={selected ? '#2196F3' : darkMode ? '#9bb8d3' : '#555'}
        />
      </View>

      {/* Text */}
      <View style={{ flex: 1 }}>
        <Text
          style={[
            styles.title,
            { color: darkMode ? '#fff' : '#000' },
          ]}
        >
          {title}
        </Text>
        <Text
          style={[
            styles.subtitle,
            { color: darkMode ? '#ccc' : '#666' },
          ]}
        >
          {subtitle}
        </Text>
      </View>

      {/* Selection Indicator */}
      <MaterialIcons
        name={selected ? 'radio-button-checked' : 'radio-button-unchecked'}
        size={22}
        color={selected ? '#2196F3' : darkMode ? '#aaa' : '#999'}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 14,
    borderWidth: 1,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
  },
});

export default MethodItem;
