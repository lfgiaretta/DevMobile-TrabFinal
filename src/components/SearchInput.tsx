/**
 * Componente de Input de Busca
 */

import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { CONSTANTS } from '../utils/constants';

interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onClear?: () => void;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChangeText,
  onClear,
}) => {
  const handleClear = () => {
    onChangeText('');
    onClear?.();
  };

  return (
    <View style={styles.container}>
      <MaterialIcons
        name="search"
        size={20}
        color={CONSTANTS.COLORS.TEXT_SECONDARY}
        style={styles.icon}
      />
      <TextInput
        style={styles.input}
        placeholder="🔍 Buscar tarefas..."
        placeholderTextColor={CONSTANTS.COLORS.TEXT_DISABLED}
        value={value}
        onChangeText={onChangeText}
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
          <MaterialIcons
            name="close"
            size={20}
            color={CONSTANTS.COLORS.TEXT_SECONDARY}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CONSTANTS.COLORS.SURFACE,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: CONSTANTS.COLORS.BORDER,
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 12,
  },
  icon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 44,
    fontSize: 16,
    color: CONSTANTS.COLORS.TEXT_PRIMARY,
  },
  clearButton: {
    padding: 4,
  },
});
