# Arquivos Principais - Planilha de Horários da Família

## Estrutura do Projeto

```
client/src/
├── pages/
│   └── Home.tsx                    # Página principal com grade semanal e filtros
├── components/
│   ├── ActivityFormModal.tsx       # Modal para adicionar novas atividades
│   ├── ActivityNotesModal.tsx      # Modal para visualizar notas
│   ├── UniversalActivityModal.tsx  # Modal para editar atividades
│   ├── TimeRangePickerScroll.tsx   # Seletor de horário (início e fim)
│   └── ui/                         # Componentes shadcn/ui
├── hooks/
│   ├── useActivities.ts            # Hook para gerenciar atividades customizadas
│   ├── useDateNotes.ts             # Hook para notas por data
│   └── useDefaultActivityOverrides.ts  # Hook para editar atividades padrão
├── App.tsx                         # Componente raiz
├── main.tsx                        # Entry point
└── index.css                       # Estilos globais
```

## Arquivos Principais

### 1. **Home.tsx** (Página Principal)
- Grade semanal com 5 colunas (Segunda a Sexta)
- Legenda de cores com **checkboxes interativos** para filtrar por pessoa
- Filtros: Adinei, Carol, Meninas, Logística, Disponível
- Seção de "Janelas Disponíveis para Atividades Extracurriculares"
- Integração com todos os modais

**Funcionalidades:**
- Exibir/ocultar atividades em tempo real baseado em filtros
- Clique em atividade abre modal de notas
- Botão "Adicionar" para criar novas atividades

### 2. **useActivities.ts** (Hook)
- Gerencia atividades customizadas
- Salva/carrega do localStorage (chave: `family_schedule_activities`)
- Funções: `addActivity`, `updateActivity`, `deleteActivity`, `getActivitiesByDay`

### 3. **useDefaultActivityOverrides.ts** (Hook)
- Gerencia edições de atividades padrão
- Salva/carrega do localStorage (chave: `family_schedule_default_overrides`)
- Permite editar título, horário e notas de atividades padrão
- Funções: `updateDefaultActivity`, `getDefaultActivityOverride`, `deleteDefaultActivityOverride`

### 4. **useDateNotes.ts** (Hook)
- Gerencia notas por data específica
- Salva/carrega do localStorage (chave: `family_schedule_notes`)
- Suporta notas para datas futuras do mesmo dia da semana
- Funções: `addNote`, `updateNote`, `deleteNote`, `getNotesByActivityAndDayOfWeek`

### 5. **UniversalActivityModal.tsx** (Modal de Edição)
- Abas: "Detalhes" e "Notas por Data"
- Aba Detalhes: edita nome, horário e notas gerais
- Aba Notas por Data: adiciona notas para datas específicas
- Usa `TimeRangePickerScroll` para seleção de horário

### 6. **ActivityNotesModal.tsx** (Modal de Notas)
- Exibe todas as notas (gerais e por data)
- Botões: Editar, Arquivar, Remover (para customizadas)
- Barra de rolagem quando há muitas notas

### 7. **TimeRangePickerScroll.tsx** (Seletor de Horário)
- Dropdowns separados para hora/minuto de início e fim
- Formato: HH:MM-HH:MM
- Suporta horários especiais como "LOGÍSTICA"

## Dados Padrão

**Atividades Padrão (defaultSchedule):**
- Segunda: Prática Extensionista PNE, Aulas na escola, Estágio Integrado II
- Terça: Implanto, Farmacologia, Aulas na escola, Estágio, Bioquímica
- Quarta: TCC I, Introdução à Odontologia, Aulas na escola, Odonto Hospitalar, Genética, Odontologia Legal, Logística
- Quinta: Materiais Odontológicos, Aulas na escola, Estágio, Anatomia Humana
- Sexta: Disponível para atividades, Aulas na escola, Disponível

**Cores:**
- Azul: Adinei
- Rosa: Carol
- Amarelo: Vitória & Helena (Meninas)
- Vermelho: Logística/Transporte
- Verde: Disponível

## Sistema de Filtros

Os filtros são armazenados no estado React e funcionam em tempo real:

```javascript
const [filters, setFilters] = useState({
  adinei: true,
  carol: true,
  meninas: true,
  logistica: true,
  disponivel: true,
});
```

A função `shouldShowSlot()` verifica se um slot deve ser exibido baseado nos filtros ativos.

## LocalStorage Keys

- `family_schedule_activities` - Atividades customizadas
- `family_schedule_default_overrides` - Edições de atividades padrão
- `family_schedule_notes` - Notas por data

## Como Usar

1. **Adicionar Atividade:** Clique no botão "Adicionar" no topo
2. **Editar Atividade:** Clique no card da atividade → "Editar"
3. **Adicionar Notas:** Clique no card → "Editar" → Aba "Notas por Data"
4. **Filtrar:** Marque/desmarque checkboxes na legenda de cores
5. **Remover Atividade:** Clique no card → "Remover" (apenas customizadas)

## Dependências Principais

- React 19
- Tailwind CSS 4
- Radix UI (Dialog, Tabs, etc)
- Lucide Icons

