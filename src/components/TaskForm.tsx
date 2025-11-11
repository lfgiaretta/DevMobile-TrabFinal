/**
 * Componente de formulário para criar/editar tarefas
 */

import { MaterialIcons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { CreateTaskInput, Task, TaskCategory, TaskPriority } from '../types';
import { CONSTANTS } from '../utils/constants';
import { validateTask } from '../utils/validation';

interface TaskFormProps {
  task?: Task | null;
  onSubmit: (data: CreateTaskInput) => void;
  onCancel: () => void;
  isLoading: boolean;
}

export const TaskForm: React.FC<TaskFormProps> = ({
  task,
  onSubmit,
  onCancel,
  isLoading,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<TaskCategory>(task?.category || 'personal');
  const [priority, setPriority] = useState<TaskPriority>(task?.priority || 'medium');
  const [dueDate, setDueDate] = useState<string | undefined>(task?.dueDate);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateInput, setDateInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setCategory(task.category);
      setPriority(task.priority);
      setDueDate(task.dueDate);
    }
  }, [task]);

  const handleValidation = (): boolean => {
    const error = validateTask(title, description);
    if (error) {
      setErrors({ form: error });
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSubmit = () => {
    if (handleValidation()) {
      onSubmit({
        title,
        description,
        category,
        priority,
        dueDate,
      });
    }
  };

  const formatDateForDisplay = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  const handleDatePickerOpen = () => {
    if (dueDate) {
      const date = new Date(dueDate);
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();
      setDateInput(`${day}/${month}/${year}`);
    }
    setShowDatePicker(true);
  };

  // Formatar input de data com / automático
  const handleDateInput = (text: string) => {
    // Remover caracteres não numéricos
    const numericOnly = text.replace(/\D/g, '');
    
    // Limitar a 8 dígitos (DDMMYYYY)
    if (numericOnly.length > 8) {
      return;
    }

    // Adicionar / automaticamente
    let formatted = '';
    if (numericOnly.length <= 2) {
      formatted = numericOnly;
    } else if (numericOnly.length <= 4) {
      formatted = `${numericOnly.slice(0, 2)}/${numericOnly.slice(2)}`;
    } else {
      formatted = `${numericOnly.slice(0, 2)}/${numericOnly.slice(2, 4)}/${numericOnly.slice(4)}`;
    }

    setDateInput(formatted);
  };

  const isValidDate = (day: number, month: number, year: number): boolean => {
    // Validar dia (1-31)
    if (day < 1 || day > 31) return false;
    
    // Validar mês (1-12)
    if (month < 1 || month > 12) return false;
    
    // Validar ano (mínimo 4 dígitos)
    if (year < 1900) return false;

    // Validar número de dias no mês
    const daysInMonth = new Date(year, month, 0).getDate();
    if (day > daysInMonth) return false;

    return true;
  };

  const handleDateConfirm = () => {
    if (!dateInput || dateInput.length < 10) {
      alert('Por favor, digite a data completa no formato DD/MM/YYYY');
      return;
    }

    const parts = dateInput.split('/');
    if (parts.length !== 3) {
      alert('Formato inválido. Use DD/MM/YYYY');
      return;
    }

    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10);
    const year = parseInt(parts[2], 10);

    // Validar data
    if (!isValidDate(day, month, year)) {
      alert('Data inválida. Verifique dia, mês e ano.');
      return;
    }

    // Criar data
    const selectedDate = new Date(year, month - 1, day);

    // Validar que é data futura (incluindo hoje)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      alert('A data deve ser hoje ou no futuro. Selecione uma data válida.');
      return;
    }

    // Salvar data em ISO format
    setDueDate(selectedDate.toISOString());
    setShowDatePicker(false);
    setDateInput('');
  };

  const handleDateClear = () => {
    setDueDate(undefined);
    setShowDatePicker(false);
    setDateInput('');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <Text style={styles.headerTitle}>
            {task ? 'Editar Tarefa' : 'Nova Tarefa'}
          </Text>

          {errors.form && (
            <View style={styles.errorContainer}>
              <MaterialIcons name="error" size={20} color="#F44336" />
              <Text style={styles.errorText}>{errors.form}</Text>
            </View>
          )}

          {/* Título */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Título *</Text>
            <TextInput
              style={styles.input}
              placeholder="Digite o título da tarefa"
              value={title}
              onChangeText={setTitle}
              editable={!isLoading}
              maxLength={50}
              placeholderTextColor="#CCC"
            />
            <Text style={styles.charCount}>{title.length}/50</Text>
          </View>

          {/* Descrição */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Descrição *</Text>
            <TextInput
              style={[styles.input, styles.textarea]}
              placeholder="Digite a descrição da tarefa"
              value={description}
              onChangeText={setDescription}
              editable={!isLoading}
              maxLength={500}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              placeholderTextColor="#CCC"
            />
            <Text style={styles.charCount}>{description.length}/500</Text>
          </View>

          {/* Categoria */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Categoria</Text>
            <View style={styles.optionsGrid}>
              {(Object.entries(CONSTANTS.CATEGORIES) as [TaskCategory, any][]).map(([key, value]) => (
                <TouchableOpacity
                  key={key}
                  style={[
                    styles.optionButton,
                    category === key && styles.optionButtonActive,
                  ]}
                  onPress={() => setCategory(key)}
                  disabled={isLoading}
                >
                  <Text style={styles.optionEmoji}>{value.icon}</Text>
                  <Text style={[
                    styles.optionLabel,
                    category === key && styles.optionLabelActive,
                  ]}>
                    {value.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Prioridade */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Prioridade</Text>
            <View style={styles.priorityContainer}>
              {(Object.entries(CONSTANTS.PRIORITIES) as [TaskPriority, any][]).map(([key, value]) => (
                <TouchableOpacity
                  key={key}
                  style={[
                    styles.priorityButton,
                    { borderColor: value.color },
                    priority === key && { backgroundColor: value.color },
                  ]}
                  onPress={() => setPriority(key)}
                  disabled={isLoading}
                >
                  <Text style={[
                    styles.priorityLabel,
                    priority === key && styles.priorityLabelActive,
                  ]}>
                    {value.emoji} {value.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Data de Vencimento */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Data de Vencimento (Opcional)</Text>
            <TouchableOpacity
              style={[styles.input, styles.dateInput]}
              onPress={handleDatePickerOpen}
              disabled={isLoading}
            >
              <MaterialIcons name="calendar-today" size={20} color={CONSTANTS.COLORS.PRIMARY} />
              <Text style={[
                styles.dateText,
                !dueDate && { color: '#CCC' }
              ]}>
                {dueDate ? formatDateForDisplay(dueDate) : 'Selecionar data'}
              </Text>
              {dueDate && (
                <TouchableOpacity onPress={handleDateClear}>
                  <MaterialIcons name="close" size={18} color={CONSTANTS.COLORS.TEXT_SECONDARY} />
                </TouchableOpacity>
              )}
            </TouchableOpacity>
            <Text style={styles.hint}>Formato: DD/MM/YYYY (apenas datas futuras)</Text>
          </View>

          {/* Modal Date Picker */}
          <Modal
            visible={showDatePicker}
            transparent
            animationType="slide"
            onRequestClose={() => setShowDatePicker(false)}
          >
            <View style={styles.datePickerModal}>
              <View style={styles.datePickerContent}>
                <Text style={styles.datePickerTitle}>Selecionar Data</Text>
                
                <TextInput
                  style={styles.datePickerInput}
                  placeholder="DD/MM/YYYY"
                  value={dateInput}
                  onChangeText={handleDateInput}
                  keyboardType="numeric"
                  placeholderTextColor="#CCC"
                  maxLength={10}
                />

                <Text style={styles.datePickerHint}>
                  Apenas números • Formato: DD/MM/YYYY{'\n'}
                  Apenas datas futuras são aceitas
                </Text>

                <View style={styles.datePickerButtons}>
                  <TouchableOpacity
                    style={[styles.datePickerButton, styles.datePickerCancelBtn]}
                    onPress={() => setShowDatePicker(false)}
                  >
                    <Text style={styles.datePickerButtonText}>Cancelar</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.datePickerButton, styles.datePickerConfirmBtn]}
                    onPress={handleDateConfirm}
                  >
                    <Text style={styles.datePickerButtonTextConfirm}>Confirmar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </View>

        {/* Botões */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={onCancel}
            disabled={isLoading}
          >
            <MaterialIcons name="close" size={20} color="#666" />
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.button,
              styles.submitButton,
              isLoading && styles.buttonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={isLoading}
          >
            <MaterialIcons
              name={task ? 'update' : 'add'}
              size={20}
              color="#FFF"
            />
            <Text style={styles.submitButtonText}>
              {isLoading
                ? 'Salvando...'
                : task
                  ? 'Atualizar'
                  : 'Adicionar'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CONSTANTS.COLORS.BACKGROUND,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: CONSTANTS.COLORS.TEXT_PRIMARY,
    marginBottom: 20,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEBEE',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: CONSTANTS.COLORS.ERROR,
  },
  errorText: {
    color: CONSTANTS.COLORS.ERROR,
    marginLeft: 10,
    fontSize: 14,
    flex: 1,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: CONSTANTS.COLORS.TEXT_PRIMARY,
    marginBottom: 8,
  },
  input: {
    backgroundColor: CONSTANTS.COLORS.SURFACE,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: CONSTANTS.COLORS.BORDER,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: CONSTANTS.COLORS.TEXT_PRIMARY,
  },
  textarea: {
    minHeight: 120,
    paddingTop: 12,
  },
  charCount: {
    fontSize: 12,
    color: CONSTANTS.COLORS.TEXT_DISABLED,
    marginTop: 6,
    textAlign: 'right',
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    flex: 1,
    minWidth: '48%',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: CONSTANTS.COLORS.SURFACE,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: CONSTANTS.COLORS.BORDER,
  },
  optionButtonActive: {
    borderColor: CONSTANTS.COLORS.PRIMARY,
    backgroundColor: 'rgba(33, 150, 243, 0.1)',
  },
  optionEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  optionLabel: {
    fontSize: 12,
    color: CONSTANTS.COLORS.TEXT_SECONDARY,
    fontWeight: '500',
  },
  optionLabelActive: {
    color: CONSTANTS.COLORS.PRIMARY,
    fontWeight: '600',
  },
  priorityContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  priorityButton: {
    flex: 1,
    minWidth: '48%',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    backgroundColor: CONSTANTS.COLORS.SURFACE,
    borderRadius: 8,
    borderWidth: 2,
  },
  priorityLabel: {
    fontSize: 13,
    color: CONSTANTS.COLORS.TEXT_PRIMARY,
    fontWeight: '500',
  },
  priorityLabelActive: {
    color: CONSTANTS.COLORS.SURFACE,
    fontWeight: '600',
  },
  dateInput: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
  },
  dateText: {
    flex: 1,
    fontSize: 14,
    color: CONSTANTS.COLORS.TEXT_PRIMARY,
  },
  hint: {
    fontSize: 12,
    color: CONSTANTS.COLORS.TEXT_DISABLED,
    marginTop: 6,
    fontStyle: 'italic',
  },
  datePickerModal: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  datePickerContent: {
    backgroundColor: CONSTANTS.COLORS.SURFACE,
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 20,
    width: '85%',
    minHeight: 220,
  },
  datePickerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: CONSTANTS.COLORS.TEXT_PRIMARY,
    marginBottom: 16,
    textAlign: 'center',
  },
  datePickerInput: {
    backgroundColor: CONSTANTS.COLORS.BACKGROUND,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: CONSTANTS.COLORS.BORDER,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: CONSTANTS.COLORS.TEXT_PRIMARY,
    marginBottom: 12,
    textAlign: 'center',
  },
  datePickerHint: {
    fontSize: 12,
    color: CONSTANTS.COLORS.TEXT_SECONDARY,
    marginBottom: 20,
    textAlign: 'center',
  },
  datePickerButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  datePickerButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  datePickerCancelBtn: {
    backgroundColor: CONSTANTS.COLORS.BORDER,
  },
  datePickerConfirmBtn: {
    backgroundColor: CONSTANTS.COLORS.PRIMARY,
  },
  datePickerButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: CONSTANTS.COLORS.TEXT_SECONDARY,
  },
  datePickerButtonTextConfirm: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 30,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    paddingVertical: 12,
    gap: 8,
  },
  cancelButton: {
    backgroundColor: CONSTANTS.COLORS.BORDER,
    borderWidth: 1,
    borderColor: CONSTANTS.COLORS.DIVIDER,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: CONSTANTS.COLORS.TEXT_SECONDARY,
  },
  submitButton: {
    backgroundColor: CONSTANTS.COLORS.PRIMARY,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});
