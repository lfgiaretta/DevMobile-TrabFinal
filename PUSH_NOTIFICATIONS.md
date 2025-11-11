# 🔔 Push Notifications Nativas - Sistema Completo

## Novidade: Notificações no Celular!

Implementado um sistema **completo de push notifications nativas** que envia notificações diretamente no seu celular (fora do app), usando Expo Notifications.

## 🎯 Como Funciona

### 1. **Inicialização Automática**

Quando o app inicia:

- ✅ Configura os handlers de notificação
- ✅ Solicita permissões de notificação do usuário
- ✅ Pronto para receber notificações

### 2. **Tipos de Notificações Enviadas**

#### 📌 **Tarefas com Vencimento Hoje** (Prioridade: ALTA)

```
Título: "📌 Tarefas para Hoje"
Mensagem: "Tarefa 1, Tarefa 2 e +1 mais"
Notificação: Aparece no centro de notificações do celular
Som: Ativado
Badge: +1 na app
```

Enviada quando:

- ✅ Usuário abre a tela de tarefas
- ✅ Há tarefas ativas com data de vencimento de **hoje**

---

#### 📅 **Tarefas com Vencimento Amanhã** (Prioridade: MÉDIA)

```
Título: "📅 Tarefas para Amanhã"
Mensagem: "Reunião, Estudar e +2 mais"
Notificação: Aparece no centro de notificações
Som: Ativado
Badge: +1 na app
```

Enviada quando:

- ✅ Usuário abre a tela
- ✅ Há tarefas com data de vencimento **amanhã**
- ⚠️ Só é enviada se não houver tarefas para **hoje**

---

#### ⚡ **Tarefa Criada para Hoje** (Prioridade: ALTA)

```
Título: "⚡ Tarefa para Hoje"
Mensagem: "\"Ir ao supermercado\" foi adicionada com vencimento para hoje!"
Notificação: Aparece imediatamente
Som: Ativado
Badge: +1 na app
```

Enviada quando:

- ✅ Você cria uma **nova tarefa**
- ✅ E define a data de vencimento para o **dia atual**

---

### 3. **Dados Transmitidos**

Cada notificação carrega metadados úteis:

```json
{
  "type": "tasks_due_today",
  "taskCount": 3,
  "taskIds": ["id1", "id2", "id3"]
}
```

Permite que o app saiba qual tipo de notificação abrir quando você clica nela.

---

## 📁 Arquivos Envolvidos

### 🆕 Novo Arquivo: `src/services/pushNotifications.ts`

Contém:

- `setupNotificationHandlers()` - Configura comportamento de notificações
- `requestNotificationPermissions()` - Solicita permissões do usuario
- `sendPushNotification()` - Envia notificação imediata
- `scheduleNotificationForDate()` - Agenda notificação para data específica
- `notifyTaskDueToday()` - Envia notificação de tarefas de hoje
- `notifyTaskDueTomorrow()` - Envia notificação de tarefas de amanhã
- `notifyTaskCreatedForToday()` - Envia notificação ao criar tarefa
- `scheduleTaskDueNotification()` - Agenda lembrete para o dia de vencimento
- `usePushNotifications()` - Hook para usar no componente

### Modificados:

**`app/_layout.tsx`**

- Adicionado `useEffect` para inicializar notificações
- Chama `setupNotificationHandlers()` e `requestNotificationPermissions()`
- Garante que permissões sejam solicitadas na primeira vez

**`src/screens/TasksListScreen.tsx`**

- Importado `usePushNotifications` hook
- Integrado no `loadTasks()` para enviar notificações ao carregar
- Integrado no `handleFormSubmit()` para enviar ao criar tarefa

**`package.json`**

- Adicionada dependência: `expo-notifications`

---

## 🔧 Fluxo de Funcionamento

### Ao Abrir o App

```
1. App inicia (RootLayout)
   ↓
2. useEffect no layout chama:
   - setupNotificationHandlers()
   - requestNotificationPermissions()
   ↓
3. Usuário vê popup pedindo permissão
   ↓
4. Se permitido: Notificações ativadas
   Se negado: Só mostra toast interno
```

### Ao Carregar Tarefas

```
1. Usuário entra na tela de tarefas
   ↓
2. loadTasks() executa
   ↓
3. Carrega tarefas do AsyncStorage
   ↓
4. Verifica: Há tarefas com data de hoje?
   ├─ SIM → Envia notificação 📌
   └─ NÃO → Verifica: Há tarefas para amanhã?
      ├─ SIM → Envia notificação 📅
      └─ NÃO → Sem notificação
   ↓
5. Mostra toast internal também
```

### Ao Criar Tarefa

```
1. Usuário cria tarefa e coloca data
   ↓
2. handleFormSubmit() executa
   ↓
3. Tarefa é salva
   ↓
4. Verifica: Data de hoje?
   ├─ SIM → Envia notificação ⚡
   └─ NÃO → Sem notificação
   ↓
5. Mostra toast internal: "Tarefa criada!"
```

---

## 📱 O Que o Usuário Vê

### Android

- Notificação aparece na **bandeja de notificações** (topo)
- Som de notificação padrão do sistema
- Badge com +1 no ícone do app
- Pode deslizar para ver mais informações

### iOS

- Notificação aparece como **alert** na tela
- Som de notificação personalizado
- Badge com +1 no ícone do app
- Pode clicar para voltar ao app

---

## ✅ Permissões Necessárias

O app pede permissão **na primeira vez**:

```
Android: Permissão de notificações (POST_NOTIFICATIONS)
iOS: Permissão de notificações locais
Web: Não suportado
```

Se o usuário negar, apenas **toasts internos** aparecem (sem push notifications).

---

## 🚀 Recursos Avançados (Futuros)

- [ ] Notificações agendadas para hora específica (9:00 da manhã)
- [ ] Som customizável por prioridade
- [ ] Vibração do celular
- [ ] Ações customizadas ("Concluir", "Adiar")
- [ ] Deep linking (clicar na notificação vai direto à tarefa)
- [ ] Notificações recorrentes para tarefas importantes

---

## 🧪 Como Testar

### Teste 1: Notificação ao Abrir App

1. Crie 2 tarefas com data de hoje
2. Feche o app
3. Reabra → Veja notificação aparecer

### Teste 2: Notificação ao Criar Tarefa

1. Abra o formulário de nova tarefa
2. Coloque data de hoje (11/11/2025)
3. Salve → Notificação ⚡ aparece imediatamente

### Teste 3: Múltiplas Tarefas

1. Crie 4 tarefas com data de hoje
2. Reabra app → Veja "Tarefa1, Tarefa2 e +2 mais"

---

## ⚠️ Observações Importantes

1. **Permissões**: Aparece popup apenas 1 vez
2. **Sons**: Ativados por padrão
3. **Badge**: +1 no ícone do app
4. **Centro de Notificações**: Todas as notificações ficam lá
5. **Não Requer Internet**: Funciona com o app offline
6. **Não Requer Servidor**: Tudo é local no dispositivo

---

## 📊 Comparação: Toast vs Push Notification

| Recurso                    | Toast       | Push               |
| -------------------------- | ----------- | ------------------ |
| Dentro do App              | ✅ Sim      | ❌ Não             |
| Fora do App                | ❌ Não      | ✅ Sim             |
| Centro de Notificações     | ❌ Não      | ✅ Sim             |
| Som                        | ⚠️ Opcional | ✅ Sempre          |
| Badge                      | ❌ Não      | ✅ Sim             |
| Vibração                   | ❌ Não      | ✅ Sim             |
| Desaparece Automaticamente | ✅ Sim      | ❌ Fica na bandeja |

---

## 🎯 Conclusão

Agora o app envia **notificações nativas do celular**, avisando o usuário mesmo quando o app está **fechado**! Perfeito para lembrar das tarefas importantes. 🎉
