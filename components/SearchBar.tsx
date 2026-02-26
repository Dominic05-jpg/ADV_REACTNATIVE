import React, { useEffect, useRef, useState } from 'react';
import { Animated, Platform, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';

type Props = {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
};

export default function SearchBar({ value = '', onChangeText, placeholder = '🐱 Search cats...' }: Props) {
  const [text, setText] = useState(value);
  const [focused, setFocused] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setText(value);
  }, [value]);

  useEffect(() => {
    if (!onChangeText) return;
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    debounceRef.current = setTimeout(() => onChangeText(text), 300);
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
        debounceRef.current = null;
      }
    };
  }, [text, onChangeText]);

  function onClear() {
    setText('');
    onChangeText?.('');
  }

  function pressIn() {
    Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start();
  }

  function pressOut() {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  }

  return (
    <Animated.View style={[styles.container, { transform: [{ scale }] }] }>
      <Text style={styles.emoji}>🐾</Text>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder={placeholder}
        placeholderTextColor="#8a8a8f"
        accessibilityLabel="search-input"
        style={[styles.input, focused && styles.inputFocused]}
        underlineColorAndroid="transparent"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {text.length > 0 && (
        <TouchableOpacity
          accessibilityLabel="clear-search"
          onPress={onClear}
          onPressIn={pressIn}
          onPressOut={pressOut}
          style={styles.clearButton}
        >
          <Text style={styles.clearText}>✕</Text>
        </TouchableOpacity>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  input: {
    backgroundColor: Platform.select({ ios: '#ffffff', android: '#fbfbfb' }),
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e6e6e6',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  inputFocused: {
    borderColor: '#FF9F1C',
    shadowOpacity: 0.08,
    elevation: 2,
  },
  emoji: { position: 'absolute', left: 18, top: 18, fontSize: 16 },
  clearButton: {
    position: 'absolute',
    right: 20,
    top: 18,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.06)'
  },
  clearText: { color: '#333', fontSize: 14, lineHeight: 18 },
});
