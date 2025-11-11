/\*\*

- IMPLEMENTAÇÃO DE MELHORIAS - Exemplos Práticos
-
- 3 ideias já desenvolvidas passo a passo para você implementar
  \*/

# 🔧 Como Implementar 3 Melhorias Agora

## 1️⃣ BUSCA DE TAREFAS (Fácil - 30 min)

### Passo 1: Adicione state na TasksListScreen

```typescript
// No topo de TasksListScreen, adicione:
const [searchQuery, setSearchQuery] = useState("");
```

### Passo 2: Crie função de filtro

```typescript
// Após a função applyFilter, adicione:
const applySearch = useCallback(() => {
  let results = filteredTasks;

  if (searchQuery.trim().length > 0) {
    results = results.filter(
      (task) =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  return results;
}, [filteredTasks, searchQuery]);

// Use essa função
const searchResults = applySearch();
```

### Passo 3: Adicione input na UI

```typescript
// Após o header, antes dos filtros:
<View style={styles.searchContainer}>
  <MaterialIcons
    name="search"
    size={20}
    color="#999"
    style={styles.searchIcon}
  />
  <TextInput
    placeholder="🔍 Buscar tarefas..."
    value={searchQuery}
    onChangeText={setSearchQuery}
    placeholderTextColor="#CCC"
    style={styles.searchInput}
  />
  {searchQuery.length > 0 && (
    <TouchableOpacity onPress={() => setSearchQuery("")}>
      <MaterialIcons name="close" size={20} color="#999" />
    </TouchableOpacity>
  )}
</View>
```

### Passo 4: Adicione estilos

```typescript
// No StyleSheet final:
searchContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#FFFFFF',
  marginHorizontal: 16,
  marginVertical: 12,
  paddingHorizontal: 12,
  borderRadius: 8,
  borderWidth: 1,
  borderColor: '#E0E0E0',
  elevation: 1,
},
searchIcon: {
  marginRight: 8,
},
searchInput: {
  flex: 1,
  paddingVertical: 10,
  fontSize: 14,
  color: '#212121',
},
```

### Passo 5: Use searchResults em vez de filteredTasks

```typescript
// Mude a FlatList de:
data = { filteredTasks };
// Para:
data = { searchResults };
```

### ✅ Pronto! Agora tem busca funcional!

---

## 2️⃣ CONTADOR DE PROGRESSO (Fácil - 20 min)

### Passo 1: Crie componente ProgressBar

Crie arquivo `src/components/ProgressBar.tsx`:

```typescript
import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface ProgressBarProps {
  total: number;
  completed: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  total,
  completed,
}) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <View style={styles.container}>
      <View style={styles.infoRow}>
        <Text style={styles.label}>Progresso</Text>
        <Text style={styles.percentage}>{percentage}%</Text>
      </View>
      <View style={styles.barBackground}>
        <View style={[styles.barFill, { width: `${percentage}%` }]} />
      </View>
      <View style={styles.statsRow}>
        <Text style={styles.stat}>✅ {completed} concluídas</Text>
        <Text style={styles.stat}>⏳ {total - completed} pendentes</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginVertical: 8,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#212121",
  },
  percentage: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2196F3",
  },
  barBackground: {
    height: 8,
    backgroundColor: "#E0E0E0",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 8,
  },
  barFill: {
    height: "100%",
    backgroundColor: "#4CAF50",
    borderRadius: 4,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  stat: {
    fontSize: 12,
    color: "#666",
  },
});
```

### Passo 2: Importe e use em TasksListScreen

```typescript
// No topo das imports:
import { ProgressBar } from "../components/ProgressBar";

// Na renderização (após header):
<ProgressBar total={tasks.length} completed={completedCount} />;
```

### ✅ Pronto! Agora mostra progresso visual!

---

## 3️⃣ MARCAR COMO IMPORTANTE (Médio - 45 min)

### Passo 1: Atualize o tipo Task

Em `src/types/index.ts`:

```typescript
export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  starred?: boolean; // ✨ NOVO
}
```

### Passo 2: Atualize o serviço

Em `src/services/storage.ts`, adicione método:

```typescript
async toggleStar(id: string): Promise<Task | null> {
  try {
    const task = await this.getTaskById(id);
    if (!task) return null;

    return await this.updateTask(id, {
      starred: !task.starred,
    });
  } catch (error) {
    console.error('Erro ao marcar favorito:', error);
    return null;
  }
},
```

### Passo 3: Atualize TaskItem

Em `src/components/TaskItem.tsx`:

```typescript
// Adicione no interface:
interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
  onToggleStar: (task: Task) => void; // ✨ NOVO
}

// Na renderização (após checkbox, antes do contentContainer):
<TouchableOpacity
  style={styles.starButton}
  onPress={() => onToggleStar(task)}
>
  <MaterialIcons
    name={task.starred ? 'star' : 'star-outline'}
    size={24}
    color={task.starred ? '#FFD700' : '#CCC'}
  />
</TouchableOpacity>

// Adicione no StyleSheet:
starButton: {
  padding: 8,
  marginRight: 5,
},
```

### Passo 4: Implemente em TasksListScreen

```typescript
// Adicione função:
const handleToggleStar = async (task: Task) => {
  try {
    const updated = await storageService.toggleStar(task.id);
    if (updated) {
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
      showToast(
        "info",
        task.starred
          ? "⭐ Removido dos favoritos"
          : "⭐ Adicionado aos favoritos"
      );
    }
  } catch {
    showToast("error", "Erro ao marcar favorito");
  }
};

// No renderItem da FlatList:
<TaskItem
  task={item}
  onEdit={handleEditTask}
  onDelete={handleDeleteTask}
  onToggleComplete={handleToggleComplete}
  onToggleStar={handleToggleStar} // ✨ NOVO
/>;

// Adicione filtro para favoritos (opcional):
// Na função applyFilter, adicione opção:
const handleFilterByStarred = () => {
  const starred = tasks.filter((t) => t.starred);
  setFilteredTasks(starred);
};
```

### ✅ Pronto! Agora pode marcar como importante!

---

## 🎯 Próximas 3 Ideias Recomendadas

Depois de implementar essas 3, recomendo:

### 4️⃣ Deletar com Swipe (Médio - 1h)

```typescript
// Use Swipeable do react-native-gesture-handler
import Swipeable from "react-native-gesture-handler/Swipeable";

<Swipeable
  renderRightActions={renderDeleteAction}
  onSwipeableRightOpen={() => handleDeleteTask(task)}
>
  <TaskItem task={task} {...props} />
</Swipeable>;

const renderDeleteAction = () => (
  <View
    style={{
      backgroundColor: "#F44336",
      justifyContent: "center",
      paddingRight: 20,
    }}
  >
    <MaterialIcons name="delete" size={24} color="#FFF" />
  </View>
);
```

### 5️⃣ Data de Vencimento (Médio - 2h)

Adicione campo `dueDate?: string` no Task e um DatePicker no formulário.

### 6️⃣ Categorias Simples (Médio - 1.5h)

```typescript
// Adicione category field e alguns botões para categorizar
export interface Task {
  category: "work" | "personal" | "shopping" | "other";
}
```

---

## 📊 Verificação: O Que Fazer Primeiro?

Use essa matriz para decidir:

| Necessidade                | Recomendação                        |
| -------------------------- | ----------------------------------- |
| Usuários não acham tarefas | Implemente **Busca** (#1)           |
| Quer motivar usuários      | Implemente **Progresso** (#2)       |
| Quer priorizar tarefas     | Implemente **Favoritos** (#3)       |
| Quer deletar rápido        | Implemente **Swipe** (#4)           |
| Tem prazos importantes     | Implemente **Data Vencimento** (#5) |
| Quer organizar melhor      | Implemente **Categorias** (#6)      |

---

## 🚀 Comandos para Começar

Se quiser começar agora:

```bash
# 1. Abra o projeto
cd "c:\Users\Usuario\Desktop\Des. Mobile\Dev-Mobile"

# 2. Crie os arquivos novos
touch src/components/ProgressBar.tsx

# 3. Inicie o servidor
npm start

# 4. Teste as mudanças
# Pressione 'r' para recarregar
```

---

## 🎓 Aprender Fazendo

Essas 3 implementações te ensinam:

1. **Busca**: TextInput + filtros em arrays
2. **Progresso**: Cálculos e StyleSheet dinâmico
3. **Favoritos**: Atualização de estado + UI responsiva

---

**Próximo Passo**: Escolha uma das 3 e comece agora! 🚀
