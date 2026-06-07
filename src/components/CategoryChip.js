// src/components/CategoryChip.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const CategoryChip = ({ category, isSelected, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.chip, isSelected && styles.chipActive]}
      onPress={() => onPress(category.label)}
      activeOpacity={0.75}
    >
      <Text style={styles.emoji}>{category.emoji}</Text>
      <Text style={[styles.label, isSelected && styles.labelActive]}>
        {category.label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    backgroundColor: '#F0FFF0',
    marginRight: 8,
  },
  chipActive: {
    borderColor: '#CB4154',
    backgroundColor: '#fff5f5',
  },
  emoji: {
    fontSize: 14,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
  },
  labelActive: {
    color: '#CB4154',
  },
});

export default CategoryChip;
