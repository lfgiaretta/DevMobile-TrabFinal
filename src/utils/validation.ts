/**
 * Utilitários de validação
 */

export const validateTask = (title: string, description: string): string | null => {
  if (!title || title.trim().length === 0) {
    return 'Título é obrigatório';
  }

  if (title.trim().length < 3) {
    return 'Título deve ter pelo menos 3 caracteres';
  }

  if (title.trim().length > 50) {
    return 'Título não pode exceder 50 caracteres';
  }

  if (!description || description.trim().length === 0) {
    return 'Descrição é obrigatória';
  }

  if (description.trim().length < 5) {
    return 'Descrição deve ter pelo menos 5 caracteres';
  }

  if (description.trim().length > 500) {
    return 'Descrição não pode exceder 500 caracteres';
  }

  return null;
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
