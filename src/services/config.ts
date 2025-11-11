/**
 * Configuração para integração com API backend
 */

/**
 * Habilite isso para usar um backend ao invés de AsyncStorage
 */
export const API_CONFIG = {
  // Mude para true para usar API
  USE_API: false,

  // URL base da sua API
  BASE_URL: 'https://sua-api.com/api',

  // Endpoints
  ENDPOINTS: {
    TASKS: '/tasks',
    TASKS_BY_ID: (id: string) => `/tasks/${id}`,
  },

  // Timeout das requisições (ms)
  TIMEOUT: 10000,

  // Headers padrão
  HEADERS: {
    'Content-Type': 'application/json',
    // 'Authorization': 'Bearer seu-token-aqui',
  },
};

/**
 * Exemplo de como integrar com API:
 * 
 * 1. Criar um novo serviço em src/services/api.ts:
 * 
 * import axios from 'axios';
 * import { Task, CreateTaskInput, UpdateTaskInput } from '../types';
 * import { API_CONFIG } from './config';
 * 
 * const api = axios.create({
 *   baseURL: API_CONFIG.BASE_URL,
 *   timeout: API_CONFIG.TIMEOUT,
 *   headers: API_CONFIG.HEADERS,
 * });
 * 
 * export const apiService = {
 *   async getAllTasks(): Promise<Task[]> {
 *     const response = await api.get(API_CONFIG.ENDPOINTS.TASKS);
 *     return response.data;
 *   },
 * 
 *   async getTaskById(id: string): Promise<Task | null> {
 *     try {
 *       const response = await api.get(API_CONFIG.ENDPOINTS.TASKS_BY_ID(id));
 *       return response.data;
 *     } catch (error) {
 *       return null;
 *     }
 *   },
 * 
 *   async createTask(input: CreateTaskInput): Promise<Task> {
 *     const response = await api.post(API_CONFIG.ENDPOINTS.TASKS, input);
 *     return response.data;
 *   },
 * 
 *   async updateTask(id: string, input: UpdateTaskInput): Promise<Task | null> {
 *     try {
 *       const response = await api.put(API_CONFIG.ENDPOINTS.TASKS_BY_ID(id), input);
 *       return response.data;
 *     } catch (error) {
 *       return null;
 *     }
 *   },
 * 
 *   async deleteTask(id: string): Promise<boolean> {
 *     try {
 *       await api.delete(API_CONFIG.ENDPOINTS.TASKS_BY_ID(id));
 *       return true;
 *     } catch (error) {
 *       return false;
 *     }
 *   },
 * };
 * 
 * 2. Instalar axios:
 * npm install axios
 * 
 * 3. Em src/screens/TasksListScreen.tsx, trocar o import:
 * import { apiService } from '../services/api'; // ao invés de storageService
 * 
 * 4. Trocar todas as chamadas de storageService para apiService
 */

export default API_CONFIG;
