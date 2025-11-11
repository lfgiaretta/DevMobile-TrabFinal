/**
 * Componente para exibir um item da tarefa
 */

import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
    Alert,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Task } from '../types';
import { CONSTANTS } from '../utils/constants';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onEdit,
  onDelete,
  onToggleComplete,
}) => {
  const handleDelete = () => {
    Alert.alert(
      'Confirmar exclusão',
      `Tem certeza que deseja deletar "${task.title}"?`,
      [
        {
          text: 'Cancelar',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'Deletar',
          onPress: () => onDelete(task),
          style: 'destructive',
        },
      ]
    );
  };

  // Fallback para dados antigos
  const category = (task.category || 'personal') as keyof typeof CONSTANTS.CATEGORIES;
  const priority = (task.priority || 'medium') as keyof typeof CONSTANTS.PRIORITIES;
  
  const categoryInfo = CONSTANTS.CATEGORIES[category] || CONSTANTS.CATEGORIES.personal;
  const priorityInfo = CONSTANTS.PRIORITIES[priority] || CONSTANTS.PRIORITIES.medium;

  const formatDate = (dateString?: string) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { month: 'short', day: 'numeric' });
  };

  const dueDate = formatDate(task.dueDate);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => onToggleComplete(task)}
      >
        <MaterialIcons
          name={task.completed ? 'check-box' : 'check-box-outline-blank'}
          size={24}
          color={task.completed ? CONSTANTS.COLORS.SUCCESS : CONSTANTS.COLORS.TEXT_DISABLED}
        />
      </TouchableOpacity>

      <View style={styles.contentContainer}>
        <View style={styles.titleRow}>
          <Text
            style={[
              styles.title,
              task.completed && styles.completedText,
            ]}
            numberOfLines={1}
          >
            {task.title}
          </Text>
          <View style={[styles.priorityBadge, { backgroundColor: priorityInfo.color }]}>
            <Text style={styles.priorityEmoji}>{priorityInfo.emoji}</Text>
          </View>
        </View>

        <Text
          style={[
            styles.description,
            task.completed && styles.completedText,
          ]}
          numberOfLines={2}
        >
          {task.description}
        </Text>

        <View style={styles.metaContainer}>
          <View style={[styles.badge, { backgroundColor: categoryInfo.color + '20' }]}>
            <Text style={styles.badgeIcon}>{categoryInfo.icon}</Text>
            <Text style={[styles.badgeText, { color: categoryInfo.color }]}>
              {categoryInfo.label}
            </Text>
          </View>

          {dueDate && (
            <View style={styles.dateContainer}>
              <MaterialIcons name="calendar-today" size={14} color={CONSTANTS.COLORS.TEXT_SECONDARY} />
              <Text style={styles.dateText}>{dueDate}</Text>
            </View>
          )}
        </View>
      </View>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={() => onEdit(task)}
      >
        <MaterialIcons name="edit" size={20} color={CONSTANTS.COLORS.PRIMARY} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={handleDelete}
      >
        <MaterialIcons name="delete" size={20} color={CONSTANTS.COLORS.ERROR} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CONSTANTS.COLORS.SURFACE,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  checkboxContainer: {
    padding: 5,
    marginRight: 10,
  },
  contentContainer: {
    flex: 1,
    marginRight: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: CONSTANTS.COLORS.TEXT_PRIMARY,
    flex: 1,
  },
  priorityBadge: {
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  priorityEmoji: {
    fontSize: 14,
  },
  description: {
    fontSize: 13,
    color: CONSTANTS.COLORS.TEXT_SECONDARY,
    lineHeight: 18,
    marginBottom: 6,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: CONSTANTS.COLORS.TEXT_DISABLED,
  },
  metaContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    alignItems: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    gap: 4,
  },
  badgeIcon: {
    fontSize: 12,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '500',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingVertical: 4,
    paddingHorizontal: 6,
    backgroundColor: CONSTANTS.COLORS.BACKGROUND,
    borderRadius: 6,
  },
  dateText: {
    fontSize: 11,
    color: CONSTANTS.COLORS.TEXT_SECONDARY,
    fontWeight: '500',
  },
  actionButton: {
    padding: 8,
    marginLeft: 5,
  },
});
