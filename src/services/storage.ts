/**
 * Serviço de armazenamento local usando AsyncStorage
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { CreateTaskInput, Task, UpdateTaskInput } from '../types';
import { generateId } from '../utils/validation';

const STORAGE_KEY = '@tasks_app:tasks';

export const storageService = {
  /**
   * Obtém todas as tarefas
   */
  async getAllTasks(): Promise<Task[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      let tasks = data ? JSON.parse(data) : [];
      
      // Migração: adiciona campos novos se não existirem
      tasks = tasks.map((task: any) => ({
        ...task,
        category: task.category || 'personal',
        priority: task.priority || 'medium',
        dueDate: task.dueDate || undefined,
        tags: task.tags || [],
      }));
      
      return tasks;
    } catch (error) {
      console.error('Erro ao buscar tarefas:', error);
      return [];
    }
  },

  /**
   * Obtém uma tarefa por ID
   */
  async getTaskById(id: string): Promise<Task | null> {
    try {
      const tasks = await this.getAllTasks();
      return tasks.find(task => task.id === id) || null;
    } catch (error) {
      console.error('Erro ao buscar tarefa:', error);
      return null;
    }
  },

  /**
   * Cria uma nova tarefa
   */
  async createTask(input: CreateTaskInput): Promise<Task> {
    try {
      const tasks = await this.getAllTasks();
      const now = new Date().toISOString();

      const newTask: Task = {
        id: generateId(),
        title: input.title.trim(),
        description: input.description.trim(),
        completed: false,
        category: input.category || 'personal',
        priority: input.priority || 'medium',
        dueDate: input.dueDate,
        tags: input.tags || [],
        createdAt: now,
        updatedAt: now,
      };

      tasks.push(newTask);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

      return newTask;
    } catch (error) {
      console.error('Erro ao criar tarefa:', error);
      throw error;
    }
  },

  /**
   * Atualiza uma tarefa existente
   */
  async updateTask(id: string, input: UpdateTaskInput): Promise<Task | null> {
    try {
      const tasks = await this.getAllTasks();
      const taskIndex = tasks.findIndex(task => task.id === id);

      if (taskIndex === -1) {
        return null;
      }

      const updatedTask: Task = {
        ...tasks[taskIndex],
        ...input,
        id,
        createdAt: tasks[taskIndex].createdAt,
        updatedAt: new Date().toISOString(),
      };

      tasks[taskIndex] = updatedTask;
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

      return updatedTask;
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error);
      throw error;
    }
  },

  /**
   * Deleta uma tarefa
   */
  async deleteTask(id: string): Promise<boolean> {
    try {
      const tasks = await this.getAllTasks();
      const filteredTasks = tasks.filter(task => task.id !== id);

      if (filteredTasks.length === tasks.length) {
        return false;
      }

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filteredTasks));
      return true;
    } catch (error) {
      console.error('Erro ao deletar tarefa:', error);
      throw error;
    }
  },

  /**
   * Limpa todas as tarefas
   */
  async clearAllTasks(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Erro ao limpar tarefas:', error);
      throw error;
    }
  },
};
