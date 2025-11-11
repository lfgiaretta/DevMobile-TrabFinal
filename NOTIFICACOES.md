# 🔔 Sistema de Notificações por Data de Vencimento

## Visão Geral

Implementado um sistema automático de notificações que alerta o usuário sobre tarefas com datas de vencimento próximas.

## Funcionamento

### 1. **Notificações ao Carregar a Tela**

Quando o usuário entra na tela de tarefas, o app verifica automaticamente:

- **Tarefas vencidas hoje** 📌 - Recebe notificação URGENTE em vermelho/warning
- **Tarefas vencidas amanhã** 📅 - Recebe notificação de aviso em azul/normal (apenas se não houver tarefas de hoje)

### 2. **Notificação ao Criar Tarefa com Data de Hoje**

Quando você cria uma tarefa com data de vencimento para **hoje mesmo**, recebe uma notificação:

```
⚡ "Titulo da tarefa" adicionada com vencimento para hoje!
```

Com fundo **verde** (success) indicando que a tarefa foi criada.

### 3. **Formato das Notificações**

**Tarefas de hoje:**

```
📌 Tarefas para hoje: "Tarefa 1", "Tarefa 2" +2 mais
```

- Aparece por **5 segundos**
- Cor: **Laranja/Warning**
- Prioridade: **Alta**

**Tarefas de amanhã:**

```
📅 Tarefas para amanhã: "Tarefa 1", "Tarefa 2" +1 mais
```

- Aparece por **4 segundos**
- Cor: **Azul/Normal**
- Prioridade: **Média**

**Tarefa criada com data de hoje:**

```
⚡ "Nome da tarefa" adicionada com vencimento para hoje!
```

- Aparece por **3 segundos**
- Cor: **Verde/Success**
- Prioridade: **Alta**

## Arquivos Envolvidos

### 🆕 Novo Arquivo: `src/services/notifications.ts`

Implementa toda a lógica de notificações:

- `checkAndNotifyDueTasks(tasks)` - Verifica tarefas com vencimento hoje/amanhã
- `formatNotificationMessage(tasks, timeframe)` - Formata mensagem da notificação
- `useTaskNotifications()` - Hook para notificar tarefas do dia
- `useTaskCreationNotification()` - Hook para notificar criação de tarefa

### Modificados:

**`app/_layout.tsx`**

- Adicionado `ToastProvider` do `react-native-toast-notifications`
- Necessário para que as notificações funcionem em toda a app

**`src/screens/TasksListScreen.tsx`**

- Importado hooks de notificações
- Integrado `notifyDueTasks()` no `loadTasks()`
- Integrado `notifyTaskCreatedToday()` no `handleFormSubmit()`

## Comportamento Detalhado

### Cenário 1: Abrir app com tarefas vencidas hoje

```
1. Usuário abre o app
2. App carrega tarefas do AsyncStorage
3. Detecta: ["Estudar", "Exercício"] com data de hoje
4. Mostra notificação: "📌 Tarefas para hoje: \"Estudar\", \"Exercício\""
```

### Cenário 2: Criar tarefa com data de hoje

```
1. Usuário cria tarefa: "Ir ao supermercado" 🛒 com data de hoje
2. Tarefa é salva no AsyncStorage
3. App detecta que tem data de hoje
4. Mostra notificação: "⚡ \"Ir ao supermercado\" adicionada com vencimento para hoje!"
5. Tarefa também aparece na tela com ícone de data
```

### Cenário 3: Apenas tarefas para amanhã

```
1. Usuário abre app
2. App detecta: sem tarefas para hoje, mas 3 tarefas para amanhã
3. Mostra notificação: "📅 Tarefas para amanhã: \"Reunião\", \"Compras\" +1 mais"
```

### Cenário 4: Concluir tarefa

```
1. Usuário marca tarefa como concluída
2. Notificação mostra: "Tarefa concluída!" (mensagem de toast existente)
3. Não é mostrada novamente em notificações de vencimento
```

## Observações Importantes

1. **Notificações não são bloqueadas** - Funcionam apenas com toast notifications (não requer permissões)
2. **Aparecem no topo da tela** - Layout position: "top"
3. **Desaparecem automaticamente** - Após o tempo definido (3-5 segundos)
4. **Integradas com Toast existente** - Usa o mesmo sistema de notificações da app
5. **Não aparecem para tarefas completas** - Tarefas marcadas como concluídas são ignoradas

## Futuras Melhorias Possíveis

- [ ] Push notifications nativas (Expo Notifications)
- [ ] Notificações agendadas para hora específica
- [ ] Som de notificação customizável
- [ ] Vibração do dispositivo
- [ ] Notificações para prioridades (urgentes mais destacadas)
- [ ] Estatísticas de tarefas vencidas vs pendentes
- [ ] Notificação para tarefas que já passaram da data

## Testes

Para testar o sistema:

1. **Criar tarefa com data de hoje:**

   - Abra o formulário
   - Coloque data atual (11/11/2025)
   - Veja notificação verde aparecer

2. **Verificar ao carregar:**

   - Crie tarefa com data de hoje
   - Feche o app
   - Reabra - deve ver notificação warning

3. **Múltiplas tarefas:**
   - Crie 3 tarefas com mesma data
   - Veja mensagem "+1 mais" na notificação
