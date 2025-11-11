/**
 * Tela principal - Lista de tarefas
 */

import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Modal,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { EmptyState, FilterButtons, FilterType, SearchInput, StatsBar, TaskForm, TaskItem, Toast, ToastType } from '../components';
import { useTaskCreationNotification, useTaskNotifications } from '../services/notifications';
import { usePushNotifications } from '../services/pushNotifications';
import { storageService } from '../services/storage';
import { CreateTaskInput, Task } from '../types';
import { CONSTANTS } from '../utils/constants';

export const TasksListScreen: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [toast, setToast] = useState<{
    type: ToastType;
    message: string;
  } | null>(null);

  const { notifyDueTasks } = useTaskNotifications();
  const { notifyTaskCreatedToday } = useTaskCreationNotification();
  const { notifyDueToday, notifyDueTomorrow, notifyCreatedToday } = usePushNotifications();

  // Use refs para armazenar funções e evitar deps cíclicas
  const notificationsRef = useRef({ notifyDueTasks, notifyDueToday, notifyDueTomorrow });
  
  useEffect(() => {
    notificationsRef.current = { notifyDueTasks, notifyDueToday, notifyDueTomorrow };
  }, [notifyDueTasks, notifyDueToday, notifyDueTomorrow]);

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      const loadedTasks = await storageService.getAllTasks();
      setTasks(loadedTasks);
      
      // Verificar e notificar tarefas com data de vencimento (toast interno)
      notificationsRef.current.notifyDueTasks(loadedTasks);
      
      // Enviar push notifications nativas
      const dueTodayTasks = loadedTasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate).toDateString() === new Date().toDateString());
      const dueTomorrowTasks = loadedTasks.filter(t => {
        if (!t.dueDate || t.completed) return false;
        const dueDate = new Date(t.dueDate);
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        return dueDate.toDateString() === tomorrow.toDateString();
      });
      
      if (dueTodayTasks.length > 0) {
        await notificationsRef.current.notifyDueToday(dueTodayTasks);
      } else if (dueTomorrowTasks.length > 0) {
        await notificationsRef.current.notifyDueTomorrow(dueTomorrowTasks);
      }
    } catch {
      showToast('error', 'Erro ao carregar tarefas');
    } finally {
      setLoading(false);
    }
  }, []);

  const applyFilter = useCallback(() => {
    let filtered = tasks;

    // Aplicar filtro de status
    if (filter === 'active') {
      filtered = tasks.filter(task => !task.completed);
    } else if (filter === 'completed') {
      filtered = tasks.filter(task => task.completed);
    }

    // Aplicar busca
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        task =>
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredTasks(filtered);
  }, [tasks, filter, searchQuery]);

  // Carrega tarefas ao montar o componente
  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [loadTasks])
  );

  // Aplica filtro quando tarefas, filtro ou busca mudam
  useEffect(() => {
    applyFilter();
  }, [applyFilter]);

  const handleAddNewTask = () => {
    setSelectedTask(null);
    setShowForm(true);
  };

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setShowForm(true);
  };

  const handleDeleteTask = async (task: Task) => {
    try {
      setFormLoading(true);
      const success = await storageService.deleteTask(task.id);
      if (success) {
        setTasks(prev => prev.filter(t => t.id !== task.id));
        showToast('success', 'Tarefa deletada com sucesso!');
      } else {
        showToast('error', 'Erro ao deletar tarefa');
      }
    } catch {
      showToast('error', 'Erro ao deletar tarefa');
    } finally {
      setFormLoading(false);
    }
  };

  const handleToggleComplete = async (task: Task) => {
    try {
      const updated = await storageService.updateTask(task.id, {
        completed: !task.completed,
      });

      if (updated) {
        setTasks(prev =>
          prev.map(t => (t.id === task.id ? updated : t))
        );
        showToast(
          'success',
          task.completed ? 'Tarefa reaberta' : 'Tarefa concluída!'
        );
      }
    } catch {
      showToast('error', 'Erro ao atualizar tarefa');
    }
  };

  const handleFormSubmit = async (data: CreateTaskInput) => {
    try {
      setFormLoading(true);

      if (selectedTask) {
        // Atualizar tarefa existente
        const updated = await storageService.updateTask(selectedTask.id, data);
        if (updated) {
          setTasks(prev =>
            prev.map(t => (t.id === selectedTask.id ? updated : t))
          );
          showToast('success', 'Tarefa atualizada com sucesso!');
        }
      } else {
        // Criar nova tarefa
        const newTask = await storageService.createTask(data);
        setTasks(prev => [newTask, ...prev]);
        showToast('success', 'Tarefa criada com sucesso!');
        
        // Notificar se tarefa foi criada com data de hoje (toast)
        notifyTaskCreatedToday(newTask);
        
        // Enviar push notification nativa se data de hoje
        if (newTask.dueDate) {
          const dueDate = new Date(newTask.dueDate);
          const today = new Date();
          if (dueDate.toDateString() === today.toDateString()) {
            await notifyCreatedToday(newTask);
          }
        }
      }

      setShowForm(false);
      setSelectedTask(null);
    } catch {
      showToast('error', 'Erro ao salvar tarefa');
    } finally {
      setFormLoading(false);
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setSelectedTask(null);
  };

  const showToast = (type: ToastType, message: string) => {
    setToast({ type, message });
  };

  // Calcular estatísticas
  const completedCount = tasks.filter(t => t.completed).length;
  const activeCount = tasks.length - completedCount;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={CONSTANTS.COLORS.PRIMARY} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Minhas Tarefas</Text>
          <Text style={styles.headerSubtitle}>
            {tasks.length} tarefas • {completedCount} concluídas
          </Text>
        </View>
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddNewTask}
        >
          <MaterialIcons name="add" size={28} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Estatísticas */}
      {tasks.length > 0 && (
        <StatsBar
          total={tasks.length}
          completed={completedCount}
          active={activeCount}
        />
      )}

      {/* Busca */}
      {tasks.length > 0 && (
        <SearchInput
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      )}

      {/* Filtros */}
      {tasks.length > 0 && (
        <FilterButtons
          activeFilter={filter}
          onFilterChange={setFilter}
          totalTasks={tasks.length}
          completedTasks={completedCount}
        />
      )}

      {/* Lista de tarefas */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={CONSTANTS.COLORS.PRIMARY} />
        </View>
      ) : filteredTasks.length === 0 ? (
        <View style={styles.centerContainer}>
          <EmptyState
            icon={
              filter === 'completed'
                ? 'done-all'
                : filter === 'active'
                  ? 'schedule'
                  : 'inbox'
            }
            title={
              tasks.length === 0
                ? 'Nenhuma tarefa cadastrada'
                : searchQuery
                  ? 'Nenhuma tarefa encontrada'
                  : filter === 'completed'
                    ? 'Nenhuma tarefa concluída'
                    : 'Nenhuma tarefa ativa'
            }
            message={
              tasks.length === 0
                ? 'Toque no botão + para criar sua primeira tarefa'
                : undefined
            }
          />
        </View>
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onToggleComplete={handleToggleComplete}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Modal de formulário */}
      <Modal
        visible={showForm}
        animationType="slide"
        transparent={false}
      >
        <SafeAreaView style={styles.modalContainer}>
          <TaskForm
            task={selectedTask}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
            isLoading={formLoading}
          />
        </SafeAreaView>
      </Modal>

      {/* Toast */}
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onHide={() => setToast(null)}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CONSTANTS.COLORS.BACKGROUND,
  },
  header: {
    backgroundColor: CONSTANTS.COLORS.PRIMARY,
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#E3F2FD',
    marginTop: 4,
  },
  addButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: CONSTANTS.COLORS.PRIMARY_DARK,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 20,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: CONSTANTS.COLORS.BACKGROUND,
  },
});
