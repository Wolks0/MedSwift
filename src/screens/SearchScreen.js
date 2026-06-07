// src/screens/SearchScreen.js

import React, {
  useState,
} from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import Ionicons from '@expo/vector-icons/Ionicons';

import {
  medicines,
  CATEGORIES,
} from '../data/sampleData';

import MedicineCard from '../components/MedicineCard';

export default function SearchScreen({
  navigation,
}) {
  const [query, setQuery] =
    useState('');

  const [selectedCat, setSelectedCat] =
    useState('All');

  const filtered =
    Array.isArray(medicines)
      ? medicines.filter(
          (m) => {
            const matchQ =
              m?.name
                ?.toLowerCase()
                .includes(
                  query.toLowerCase()
                ) ||
              m?.brand
                ?.toLowerCase()
                .includes(
                  query.toLowerCase()
                );

            const matchC =
              selectedCat ===
                'All' ||
              m?.category ===
                selectedCat;

            return (
              matchQ &&
              matchC
            );
          }
        )
      : [];

  return (
    <SafeAreaView style={styles.safe}>
      {/* TOPBAR */}

      <View style={styles.topbar}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() =>
            navigation.goBack()
          }
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color="#111827"
          />
        </TouchableOpacity>

        <View
          style={styles.searchBox}
        >
          <Ionicons
            name="search-outline"
            size={20}
            color="#9ca3af"
          />

          <TextInput
            style={styles.input}
            value={query}
            onChangeText={
              setQuery
            }
            placeholder="Search medicines..."
            placeholderTextColor="#9ca3af"
            autoFocus
          />

          {query ? (
            <TouchableOpacity
              onPress={() =>
                setQuery('')
              }
            >
              <Ionicons
                name="close"
                size={18}
                color="#6b7280"
              />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* CATEGORIES */}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={
          false
        }
        style={styles.chips}
      >
        {Array.isArray(
          CATEGORIES
        ) &&
          CATEGORIES.map(
            (cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.chip,

                  selectedCat ===
                    cat.label &&
                    styles.chipActive,
                ]}
                onPress={() =>
                  setSelectedCat(
                    cat.label
                  )
                }
              >
                <Text
                  style={[
                    styles.chipText,

                    selectedCat ===
                      cat.label &&
                      styles.chipTextActive,
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            )
          )}
      </ScrollView>

      {/* RESULTS */}

      <FlatList
        data={filtered}
        numColumns={2}
        keyExtractor={(item) =>
          item.id
        }
        columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 6 }}
        contentContainerStyle={{
          padding: 10,
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={
          false
        }
        renderItem={({
          item,
        }) => (
          <MedicineCard
            medicine={item}
            onPress={() =>
              navigation.navigate(
                'ProductDetail',
                {
                  medicine:
                    item,
                }
              )
            }
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <View style={{ width: 80, height: 80, backgroundColor: '#eef2ff', borderRadius: 40, justifyContent: 'center', alignItems: 'center' }}>
              <Ionicons
                name="search-outline"
                size={40}
                color="#1E2394"
              />
            </View>

            <Text
              style={
                styles.emptyTitle
              }
            >
              No Medicines Found
            </Text>

            <Text
              style={
                styles.emptySub
              }
            >
              Try searching with a
              different keyword
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F0FFF0',
  },

  topbar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
    backgroundColor: '#F0FFF0',
  },

  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingHorizontal: 16,
    height: 52,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: '#111827',
    marginLeft: 10,
  },

  chips: {
    backgroundColor: '#F0FFF0',
    maxHeight: 65,
    paddingVertical: 12,
    paddingLeft: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    marginBottom: 10,
  },

  chip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    backgroundColor: '#F0FFF0',
    marginRight: 10,
    height: 40,
    justifyContent: 'center',
  },

  chipActive: {
    borderColor: '#1E2394',
    backgroundColor: '#1E2394',
  },

  chipText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#6b7280',
  },

  chipTextActive: {
    color: '#fff',
  },

  emptyWrap: {
    marginTop: 90,
    alignItems: 'center',
    paddingHorizontal: 30,
  },

  emptyTitle: {
    marginTop: 20,
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },

  emptySub: {
    marginTop: 10,
    color: '#6b7280',
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
  },
});
