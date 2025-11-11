/**
 * Serviço de Push Notifications nativas usando Expo Notifications
 */

import * as Notifications from 'expo-notifications';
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
 * Verifica se a data é amanhã
 */
const isTomorrow = (dateString: string): boolean => {
  const date = new Date(dateString);
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  return (
    date.getDate() === tomorrow.getDate() &&
    date.getMonth() === tomorrow.getMonth() &&
    date.getFullYear() === tomorrow.getFullYear()
  );
};

/**
 * Filtra tarefas com vencimento hoje
 */
export const getTasksDueToday = (tasks: Task[]): Task[] => {
  return tasks.filter((task) => !task.completed && task.dueDate && isToday(task.dueDate));
};

/**
 * Filtra tarefas com vencimento amanhã
 */
export const getTasksDueTomorrow = (tasks: Task[]): Task[] => {
  return tasks.filter((task) => !task.completed && task.dueDate && isTomorrow(task.dueDate));
};

/**
 * Configura o handler de notificações
 */
export const setupNotificationHandlers = () => {
  // Handler para notificações recebidas enquanto o app está aberto
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
};

/**
 * Requer permissões de notificação do usuário
 */
export const requestNotificationPermissions = async () => {
  try {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    return finalStatus === 'granted';
  } catch (error) {
    console.error('Erro ao solicitar permissões de notificação:', error);
    return false;
  }
};

/**
 * Envia notificação push imediata
 */
export const sendPushNotification = async (
  title: string,
  body: string,
  data?: Record<string, any>
) => {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data: data || {},
        sound: 'default',
        badge: 1,
      },
      trigger: null, // null = imediato
    });
  } catch (error) {
    console.error('Erro ao enviar notificação:', error);
  }
};

/**
 * Agenda notificação para ser enviada em data/hora específica
 */
export const scheduleNotificationForDate = async (
  title: string,
  body: string,
  date: Date,
  data?: Record<string, any>
) => {
  try {
    // Garante que a data está no futuro
    if (date <= new Date()) {
      console.warn('Data de agendamento está no passado, enviando imediatamente');
      await sendPushNotification(title, body, data);
      return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data: data || {},
        sound: 'default',
        badge: 1,
      },
      trigger: {
        date,
      },
    });
  } catch (error) {
    console.error('Erro ao agendar notificação:', error);
  }
};

/**
 * Envia notificação para tarefa vencida hoje
 */
export const notifyTaskDueToday = async (tasks: Task[]) => {
  if (tasks.length === 0) return;

  const taskNames = tasks
    .slice(0, 2)
    .map((t) => t.title)
    .join(', ');

  const moreCount = tasks.length > 2 ? ` e +${tasks.length - 2} mais` : '';

  await sendPushNotification(
    '📌 Tarefas para Hoje',
    `${taskNames}${moreCount}`,
    {
      type: 'tasks_due_today',
      taskCount: tasks.length,
      taskIds: tasks.map((t) => t.id),
    }
  );
};

/**
 * Envia notificação para tarefa vencida amanhã
 */
export const notifyTaskDueTomorrow = async (tasks: Task[]) => {
  if (tasks.length === 0) return;

  const taskNames = tasks
    .slice(0, 2)
    .map((t) => t.title)
    .join(', ');

  const moreCount = tasks.length > 2 ? ` e +${tasks.length - 2} mais` : '';

  await sendPushNotification(
    '📅 Tarefas para Amanhã',
    `${taskNames}${moreCount}`,
    {
      type: 'tasks_due_tomorrow',
      taskCount: tasks.length,
      taskIds: tasks.map((t) => t.id),
    }
  );
};

/**
 * Envia notificação quando tarefa é criada com data de hoje
 */
export const notifyTaskCreatedForToday = async (task: Task) => {
  await sendPushNotification(
    '⚡ Tarefa para Hoje',
    `"${task.title}" foi adicionada com vencimento para hoje!`,
    {
      type: 'task_created_today',
      taskId: task.id,
      taskTitle: task.title,
    }
  );
};

/**
 * Agenda notificação para avisar quando tarefa vencer
 */
export const scheduleTaskDueNotification = async (task: Task) => {
  if (!task.dueDate) return;

  const dueDate = new Date(task.dueDate);
  
  // Agenda notificação 9:00 da manhã no dia de vencimento
  const notificationDate = new Date(dueDate);
  notificationDate.setHours(9, 0, 0, 0);

  await scheduleNotificationForDate(
    '⏰ Lembrete de Tarefa',
    `Sua tarefa "${task.title}" vence hoje!`,
    notificationDate,
    {
      type: 'task_reminder',
      taskId: task.id,
      taskTitle: task.title,
    }
  );
};

/**
 * Cancela todas as notificações agendadas
 */
export const cancelAllNotifications = async () => {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch (error) {
    console.error('Erro ao cancelar notificações:', error);
  }
};

/**
 * Hook para gerenciar push notifications
 */
export const usePushNotifications = () => {
  const notifyDueToday = async (tasks: Task[]) => {
    await notifyTaskDueToday(tasks);
  };

  const notifyDueTomorrow = async (tasks: Task[]) => {
    await notifyTaskDueTomorrow(tasks);
  };

  const notifyCreatedToday = async (task: Task) => {
    await notifyTaskCreatedForToday(task);
  };

  const scheduleReminder = async (task: Task) => {
    await scheduleTaskDueNotification(task);
  };

  return {
    notifyDueToday,
    notifyDueTomorrow,
    notifyCreatedToday,
    scheduleReminder,
  };
};
