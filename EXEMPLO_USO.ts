/**
 * Exemplo de uso da aplicação
 * Este arquivo demonstra como a aplicação funciona
 */

// 1. ADICIONAR TAREFA
// Quando o usuário toca em "+" e preenche o formulário:
const exemploNovasTarefas = [
  {
    id: '1731312345001',
    title: 'Comprar mantimentos',
    description: 'Ir ao supermercado comprar leite, ovos e pão',
    completed: false,
    createdAt: '2024-11-11T10:00:00.000Z',
    updatedAt: '2024-11-11T10:00:00.000Z',
  },
  {
    id: '1731312345002',
    title: 'Estudar React Native',
    description: 'Aprender sobre hooks e estados em React Native',
    completed: false,
    createdAt: '2024-11-11T11:30:00.000Z',
    updatedAt: '2024-11-11T11:30:00.000Z',
  },
  {
    id: '1731312345003',
    title: 'Fazer exercício',
    description: 'Correr 5 km ou fazer 30 minutos de musculação',
    completed: true,
    createdAt: '2024-11-11T08:00:00.000Z',
    updatedAt: '2024-11-11T14:00:00.000Z',
  },
];

// 2. ESTRUTURA DE RESPOSTA DO CRUD

// CREATE - Ao criar nova tarefa:
const respostaCreate = {
  id: '1731312345001',
  title: 'Comprar mantimentos',
  description: 'Ir ao supermercado',
  completed: false,
  createdAt: '2024-11-11T10:00:00.000Z',
  updatedAt: '2024-11-11T10:00:00.000Z',
};

// READ - Ao carregar tarefas:
const respostaRead = {
  totalTasks: 3,
  tasks: exemploNovasTarefas,
  activeTasks: 2, // Não concluídas
  completedTasks: 1, // Concluídas
};

// UPDATE - Ao editar tarefa:
const respostaUpdate = {
  ...exemploNovasTarefas[0],
  title: 'Comprar mantimentos (urgente)',
  completed: true,
  updatedAt: '2024-11-11T15:00:00.000Z',
};

// DELETE - Ao deletar tarefa:
const respostaDelete = {
  success: true,
  deletedId: '1731312345001',
  message: 'Tarefa deletada com sucesso',
};

// 3. FILTROS DISPONÍVEIS

const filtros = {
  all: 'Mostra todas as 3 tarefas',
  active: 'Mostra apenas 2 tarefas ativas (não concluídas)',
  completed: 'Mostra apenas 1 tarefa concluída',
};

// 4. VALIDAÇÕES

const exemplosValidacao = {
  valido: {
    title: 'Comprar leite',
    description: 'Ir ao supermercado comprar leite',
  },
  erros: {
    tituloMuitoCurto: {
      title: 'ab', // Erro: mínimo 3
      description: 'Descrição normal aqui',
      erro: 'Título deve ter pelo menos 3 caracteres',
    },
    tituloMuitoLongo: {
      title: 'a'.repeat(51), // Erro: máximo 50
      description: 'Descrição normal aqui',
      erro: 'Título não pode exceder 50 caracteres',
    },
    descricaoMuitoCurta: {
      title: 'Comprar',
      description: 'abc', // Erro: mínimo 5
      erro: 'Descrição deve ter pelo menos 5 caracteres',
    },
    descricaoMuitoLonga: {
      title: 'Comprar',
      description: 'a'.repeat(501), // Erro: máximo 500
      erro: 'Descrição não pode exceder 500 caracteres',
    },
  },
};

// 5. FLUXO COMPLETO DE USO

/*
PASSO 1: Usuário abre o app
- TasksListScreen carrega tarefas do AsyncStorage
- Se vazio, mostra EmptyState com "Nenhuma tarefa cadastrada"

PASSO 2: Usuário toca em "+"
- Modal com TaskForm abre
- Formulário vazio para nova tarefa

PASSO 3: Usuário preenche dados e toca "Adicionar"
- Validação ocorre
- Se válido: storageService.createTask() é chamado
- Nova tarefa é adicionada ao AsyncStorage
- Toast success aparece: "Tarefa criada com sucesso!"
- Lista é atualizada automaticamente
- Modal fecha

PASSO 4: Usuário toca no checkbox
- handleToggleComplete é chamado
- Tarefa é marcada como completed: true
- Toast success aparece: "Tarefa concluída!"
- Linha é riscada visualmente

PASSO 5: Usuário toca no ícone de editar
- Modal abre com dados da tarefa
- Usuário modifica os dados
- Toca "Atualizar"
- storageService.updateTask() é chamado
- Toast success aparece: "Tarefa atualizada com sucesso!"

PASSO 6: Usuário toca no ícone de deletar
- Alert de confirmação aparece
- Se confirmar: storageService.deleteTask() é chamado
- Tarefa é removida do AsyncStorage
- Toast success aparece: "Tarefa deletada com sucesso!"
- Lista é atualizada

PASSO 7: Usuário usa filtros
- Toca em "Ativas" para ver apenas tarefas não concluídas
- Toca em "Concluídas" para ver apenas tarefas concluídas
- Toca em "Todas" para voltar a ver tudo
*/

export const exemploUso = 'Este é um exemplo da estrutura de dados';
