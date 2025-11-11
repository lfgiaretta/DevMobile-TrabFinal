import { useToast } from 'react-native-toast-notifications';
import { Task } from '../types';

/**
 * Verifica se a data é hoje
 */
const isToday = (dateString: string): boolean => {
  const date = new Date(dateString);
  const today = new Date();
  
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

/**
 * Verifica tarefas com data de vencimento e envia notificações
 */
export const checkAndNotifyDueTasks = (tasks: Task[]) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Tarefas com vencimento hoje
  const dueTodayTasks = tasks.filter((task) => {
    if (!task.dueDate || task.completed) return false;
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate.getTime() === today.getTime();
  });

  // Tarefas com vencimento amanhã
  const dueTomorrowTasks = tasks.filter((task) => {
    if (!task.dueDate || task.completed) return false;
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return dueDate.getTime() === tomorrow.getTime();
  });

  return {
    dueTodayTasks,
    dueTomorrowTasks,
  };
};

/**
 * Formata mensagem de notificação
 */
export const formatNotificationMessage = (tasks: Task[], timeframe: 'today' | 'tomorrow'): string => {
  if (tasks.length === 0) return '';

  const taskNames = tasks
    .slice(0, 2)
    .map((t) => `"${t.title}"`)
    .join(', ');

  const moreCount = tasks.length > 2 ? ` +${tasks.length - 2} mais` : '';

  if (timeframe === 'today') {
    return `📌 Tarefas para hoje: ${taskNames}${moreCount}`;
  } else {
    return `📅 Tarefas para amanhã: ${taskNames}${moreCount}`;
  }
};

/**
 * Hook customizado para mostrar notificações de tarefas
 */
export const useTaskNotifications = () => {
  const toast = useToast();

  const notifyDueTasks = (tasks: Task[]) => {
    const { dueTodayTasks, dueTomorrowTasks } = checkAndNotifyDueTasks(tasks);

    // Notificar tarefas de hoje
    if (dueTodayTasks.length > 0) {
      const message = formatNotificationMessage(dueTodayTasks, 'today');
      toast.show(message, {
        type: 'warning',
        placement: 'top',
        duration: 5000,
        animationType: 'slide-in',
      });
    }

    // Notificar tarefas de amanhã (apenas se não houver tarefas de hoje)
    if (dueTomorrowTasks.length > 0 && dueTodayTasks.length === 0) {
      const message = formatNotificationMessage(dueTomorrowTasks, 'tomorrow');
      toast.show(message, {
        type: 'normal',
        placement: 'top',
        duration: 4000,
        animationType: 'slide-in',
      });
    }
  };

  return { notifyDueTasks };
};

/**
 * Hook para notificar quando uma tarefa é criada com data no mesmo dia
 */
export const useTaskCreationNotification = () => {
  const toast = useToast();

  const notifyTaskCreatedToday = (task: Task) => {
    if (task.dueDate && isToday(task.dueDate)) {
      toast.show(
        `⚡ "${task.title}" adicionada com vencimento para hoje!`,
        {
          type: 'success',
          placement: 'top',
          duration: 3000,
          animationType: 'slide-in',
        }
      );
    }
  };

  return { notifyTaskCreatedToday };
};
