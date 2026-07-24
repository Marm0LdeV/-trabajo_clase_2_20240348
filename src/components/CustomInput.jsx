import React from "react";
import { View, TextInput } from "react-native";
import styles from "../styles/globalStyle";

const CustomInput = ({ value, onChangeText, placeholder, style, ...props }) => {
  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={[styles.input, style]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder || "Buscar por nombre..."}
        placeholderTextColor="#888"
        {...props}
      />
    </View>
  );
};

export default CustomInput;
