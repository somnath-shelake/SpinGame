import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

export default function Header() {
  const navigation = useNavigation();

  return (
    <View className="flex-row items-center p-4">
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <MaterialIcons name="arrow-back-ios-new" size={24} color="white" />
      </TouchableOpacity>

      <Text className="flex-1 text-center text-xl font-medium text-white -ml-8">
        Select Payment Method
      </Text>
    </View>
  );
}
