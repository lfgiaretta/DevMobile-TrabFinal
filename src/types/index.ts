/**
 * Tipos e interfaces do aplicativo
 */

export type TaskCategory = 'work' | 'personal' | 'shopping' | 'health' | 'other';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  category: TaskCategory;
  priority: TaskPriority;
  dueDate?: string; // ISO format
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput {
  title: string;
  description: string;
  category?: TaskCategory;
  priority?: TaskPriority;
  dueDate?: string;
  tags?: string[];
}

export interface UpdateTaskInput extends Partial<CreateTaskInput> {
  completed?: boolean;
}
