/**
 * Componente para filtrar tarefas
 */

import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export type FilterType = 'all' | 'active' | 'completed';

interface FilterButtonsProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  totalTasks: number;
  completedTasks: number;
}

export const FilterButtons: React.FC<FilterButtonsProps> = ({
  activeFilter,
  onFilterChange,
  totalTasks,
  completedTasks,
}) => {
  const activeTasks = totalTasks - completedTasks;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          activeFilter === 'all' && styles.activeButton,
        ]}
        onPress={() => onFilterChange('all')}
      >
        <MaterialIcons name="list" size={18} color={activeFilter === 'all' ? '#FFF' : '#666'} />
        <Text
          style={[
            styles.buttonText,
            activeFilter === 'all' && styles.activeButtonText,
          ]}
          numberOfLines={1}
        >
          Todas ({totalTasks})
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.button,
          activeFilter === 'active' && styles.activeButton,
        ]}
        onPress={() => onFilterChange('active')}
      >
        <MaterialIcons name="schedule" size={18} color={activeFilter === 'active' ? '#FFF' : '#666'} />
        <Text
          style={[
            styles.buttonText,
            activeFilter === 'active' && styles.activeButtonText,
          ]}
          numberOfLines={1}
        >
          Ativas ({activeTasks})
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.button,
          activeFilter === 'completed' && styles.activeButton,
        ]}
        onPress={() => onFilterChange('completed')}
      >
        <MaterialIcons name="done-all" size={18} color={activeFilter === 'completed' ? '#FFF' : '#666'} />
        <Text
          style={[
            styles.buttonText,
            activeFilter === 'completed' && styles.activeButtonText,
          ]}
          numberOfLines={1}
        >
          Concluídas ({completedTasks})
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingVertical: 10,
    gap: 8,
    overflow: 'hidden',
  },
  button: {
    flex: 1,
    flexBasis: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
    gap: 6,
    minHeight: 44,
  },
  activeButton: {
    backgroundColor: '#2196F3',
    borderColor: '#2196F3',
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#666',
  },
  activeButtonText: {
    color: '#FFFFFF',
  },
});
