// src/components/TrackingStep.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TrackingStep = ({ step, isLast }) => {
  return (
    <View style={styles.container}>
      {/* Icon + line column */}
      <View style={styles.iconCol}>
        <View style={[
          styles.iconCircle,
          step.done && styles.iconDone,
          step.active && styles.iconActive,
        ]}>
          <Text style={styles.iconText}>{step.icon}</Text>
        </View>
        {!isLast && (
          <View style={[styles.line, step.done && styles.lineDone]} />
        )}
      </View>

      {/* Label + description */}
      <View style={styles.textCol}>
        <Text style={[
          styles.label,
          step.done && styles.labelDone,
          step.active && styles.labelActive,
        ]}>
          {step.label}
        </Text>
        <Text style={styles.description}>{step.description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 4,
  },
  iconCol: {
    alignItems: 'center',
    width: 36,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconDone: {
    backgroundColor: '#e8f5e9',
  },
  iconActive: {
    backgroundColor: '#fff3e0',
    borderWidth: 2,
    borderColor: '#CB4154',
  },
  iconText: {
    fontSize: 16,
  },
  line: {
    width: 2,
    flex: 1,
    minHeight: 28,
    backgroundColor: '#e5e7eb',
    marginVertical: 4,
  },
  lineDone: {
    backgroundColor: '#00897B',
  },
  textCol: {
    flex: 1,
    paddingBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#9ca3af',
    marginBottom: 2,
  },
  labelDone: {
    color: '#1a1a2e',
  },
  labelActive: {
    color: '#CB4154',
  },
  description: {
    fontSize: 12,
    color: '#6b7280',
    lineHeight: 18,
  },
});

export default TrackingStep;
