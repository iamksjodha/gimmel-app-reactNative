import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import styles from './style';

const CustomSwitchSelector = ({ options, value, onChange }) => {
  return (
    <View style={styles.container}>
      {options.map((opt, index) => {
        const isSelected = value === opt.value;
        return (
          <TouchableOpacity
            key={index}
            style={[styles.option, isSelected && styles.selectedOption]}
            onPress={() => {
              if (isSelected) {
                onChange(null); // unselect
              } else {
                onChange(opt.value); // select
              }
            }}
          >
            <Text style={[styles.optionText, isSelected && styles.selectedText, { flex: 1 }]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default CustomSwitchSelector;
