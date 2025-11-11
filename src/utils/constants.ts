/**
 * Constantes do aplicativo
 */

export const CONSTANTS = {
  // Armazenamento
  STORAGE_KEY: '@tasks_app:tasks',

  // Validação
  VALIDATION: {
    TITLE_MIN: 3,
    TITLE_MAX: 50,
    DESCRIPTION_MIN: 5,
    DESCRIPTION_MAX: 500,
  },

  // Cores
  COLORS: {
    PRIMARY: '#2196F3',
    PRIMARY_DARK: '#1976D2',
    SUCCESS: '#4CAF50',
    ERROR: '#F44336',
    WARNING: '#FF9800',
    INFO: '#2196F3',
    BACKGROUND: '#F5F5F5',
    SURFACE: '#FFFFFF',
    TEXT_PRIMARY: '#212121',
    TEXT_SECONDARY: '#666',
    TEXT_DISABLED: '#999',
    BORDER: '#E0E0E0',
    DIVIDER: '#E0E0E0',
  },

  // Categorias
  CATEGORIES: {
    work: { label: 'Trabalho', icon: '💼', color: '#2196F3' },
    personal: { label: 'Pessoal', icon: '👤', color: '#4CAF50' },
    shopping: { label: 'Compras', icon: '🛒', color: '#FF9800' },
    health: { label: 'Saúde', icon: '🏥', color: '#F44336' },
    other: { label: 'Outro', icon: '📌', color: '#9C27B0' },
  },

  // Prioridades
  PRIORITIES: {
    low: { label: 'Baixa', color: '#4CAF50', emoji: '🟢' },
    medium: { label: 'Média', color: '#FF9800', emoji: '🟡' },
    high: { label: 'Alta', color: '#F44336', emoji: '🔴' },
    urgent: { label: 'Urgente', color: '#9C27B0', emoji: '🔶' },
  },

  // Toast
  TOAST_DURATION: 3000,

  // Tipagens de toast
  TOAST_TYPES: {
    SUCCESS: 'success' as const,
    ERROR: 'error' as const,
    INFO: 'info' as const,
    WARNING: 'warning' as const,
  },

  // Filtros
  FILTERS: {
    ALL: 'all' as const,
    ACTIVE: 'active' as const,
    COMPLETED: 'completed' as const,
  },

  // Mensagens
  MESSAGES: {
    TASK_CREATED: 'Tarefa criada com sucesso!',
    TASK_UPDATED: 'Tarefa atualizada com sucesso!',
    TASK_DELETED: 'Tarefa deletada com sucesso!',
    TASK_COMPLETED: 'Tarefa concluída!',
    TASK_REOPENED: 'Tarefa reaberta',
    ERROR_LOADING: 'Erro ao carregar tarefas',
    ERROR_SAVING: 'Erro ao salvar tarefa',
    ERROR_DELETING: 'Erro ao deletar tarefa',
    ERROR_UPDATING: 'Erro ao atualizar tarefa',
    CONFIRM_DELETE: 'Tem certeza que deseja deletar esta tarefa?',
    EMPTY_TASKS: 'Nenhuma tarefa cadastrada',
    EMPTY_ACTIVE: 'Nenhuma tarefa ativa',
    EMPTY_COMPLETED: 'Nenhuma tarefa concluída',
  },
};

export default CONSTANTS;
