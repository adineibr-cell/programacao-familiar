# Estrutura Completa do Projeto - Planilha de Horários da Família

## 1. ÁRVORE DO PROJETO

```
planilha_horarios_familia/
├── client/
│   ├── index.html                 ✅ Arquivo HTML principal
│   ├── public/
│   │   └── __manus__/            (Pasta Manus - não modificar)
│   └── src/
│       ├── main.tsx              ✅ Entry point React
│       ├── App.tsx               ✅ Componente raiz
│       ├── index.css             ✅ Estilos globais (Tailwind)
│       ├── pages/
│       │   ├── Home.tsx          ✅ Página principal com grade semanal
│       │   └── NotFound.tsx
│       ├── components/
│       │   ├── ActivityFormModal.tsx
│       │   ├── ActivityNotesModal.tsx
│       │   ├── UniversalActivityModal.tsx
│       │   ├── TimeRangePickerScroll.tsx
│       │   ├── ErrorBoundary.tsx
│       │   ├── Map.tsx
│       │   └── ui/               (Componentes shadcn/ui)
│       ├── hooks/
│       │   ├── useActivities.ts              ✅ Gerencia atividades customizadas
│       │   ├── useDateNotes.ts               ✅ Gerencia notas por data
│       │   ├── useDefaultActivityOverrides.ts ✅ Edita atividades padrão
│       │   └── outros...
│       ├── contexts/
│       │   └── ThemeContext.tsx
│       ├── lib/
│       │   └── utils.ts
│       └── const.ts
├── server/
│   └── index.ts                  ✅ Servidor Express (backend opcional)
├── shared/
│   └── const.ts
├── package.json                  ✅ Dependências do projeto
├── vite.config.ts                ✅ Configuração Vite
├── tsconfig.json                 ✅ Configuração TypeScript
├── components.json               (Configuração shadcn/ui)
├── pnpm-lock.yaml               (Lock file)
└── dist/                         (Build output)
```

## 2. ARQUIVOS IMPORTANTES SOLICITADOS

### ✅ 1. package.json
**Localização:** `/home/ubuntu/planilha_horarios_familia/package.json`
**Conteúdo:** Define dependências e scripts de build
**Scripts principais:**
- `dev` - Inicia servidor de desenvolvimento
- `build` - Compila frontend + backend (esbuild)
- `start` - Inicia servidor em produção
- `check` - Verifica tipos TypeScript

**Dependências principais:**
- React 19.2.1
- Tailwind CSS 4.1.14
- Radix UI (componentes)
- Express (backend)
- Lucide Icons
- Wouter (roteamento)

### ✅ 2. vite.config.ts
**Localização:** `/home/ubuntu/planilha_horarios_familia/vite.config.ts`
**Conteúdo:** Configuração Vite com plugins
**Plugins:**
- @vitejs/plugin-react
- @tailwindcss/vite
- vite-plugin-manus-runtime
- Custom debug collector

### ✅ 3. index.html
**Localização:** `/home/ubuntu/planilha_horarios_familia/client/index.html`
**Conteúdo:** HTML principal com:
- Meta tags responsivas
- Fonts do Google (Poppins, Lora)
- Script de analytics (Umami)
- Div root para React

### ✅ 4. src/main.tsx
**Localização:** `/home/ubuntu/planilha_horarios_familia/client/src/main.tsx`
**Conteúdo:** Entry point React que renderiza App

### ✅ 5. src/App.tsx
**Localização:** `/home/ubuntu/planilha_horarios_familia/client/src/App.tsx`
**Conteúdo:** Componente raiz com:
- Roteamento (Wouter)
- ThemeProvider (light theme)
- TooltipProvider
- ErrorBoundary
- Toaster (notificações)

### ✅ 6. tsconfig.json
**Localização:** `/home/ubuntu/planilha_horarios_familia/tsconfig.json`
**Conteúdo:** Configuração TypeScript com:
- Paths aliases (@/*, @shared/*)
- Strict mode habilitado
- JSX preserve

### ❌ 7. tailwind.config.ts
**Status:** NÃO EXISTE
**Motivo:** Tailwind 4 usa configuração inline via @tailwindcss/vite
**Localização do CSS:** `client/src/index.css`

### ❌ 8. postcss.config.js
**Status:** NÃO EXISTE
**Motivo:** Não necessário com @tailwindcss/vite

## 3. ARQUIVOS ESPECIAIS

### ✅ server/index.ts
**Status:** EXISTE
**Conteúdo:** Servidor Express que:
- Serve arquivos estáticos
- Faz fallback para index.html (SPA)
- Roda na porta 3000

### ❌ public/manifest.json
**Status:** NÃO EXISTE
**Necessário para:** PWA (Progressive Web App)

### ❌ src/sw.ts
**Status:** NÃO EXISTE
**Necessário para:** Service Worker (PWA)

### ❌ public/icon.png, favicon.ico
**Status:** NÃO EXISTEM
**Necessário para:** Ícones e branding

## 4. INFORMAÇÕES IMPORTANTES

### Tipo de Projeto Atual
- ✅ **Sistema web (SPA - Single Page Application)**
- ✅ Roda no navegador
- ✅ Persistência local (localStorage)
- ❌ Não é PWA (não instalável)
- ❌ Não é app nativo (Android/iOS)

### Backend
- ✅ **Existe server/index.ts** (Express)
- ✅ Usado para servir arquivos estáticos em produção
- ✅ Faz fallback para index.html (SPA routing)
- ❌ Não tem API endpoints customizados

### Escopo Atual
- ✅ **Apenas para sua família**
- ✅ Dados salvos localmente (localStorage)
- ❌ Sem sincronização em nuvem
- ❌ Sem autenticação
- ❌ Sem banco de dados

## 5. RESUMO DO QUE ESTÁ IMPLEMENTADO

### ✅ Funcionalidades Prontas
1. Grade semanal com 5 dias
2. Atividades padrão (pré-configuradas)
3. Atividades customizadas (criar/editar/remover)
4. Sistema de notas (gerais e por data)
5. Edição de atividades padrão (overrides)
6. Filtros por pessoa (checkboxes)
7. Time picker para horários
8. Persistência em localStorage
9. Interface responsiva (Tailwind CSS)
10. Componentes UI (Radix UI)

### ❌ Funcionalidades Não Implementadas
1. PWA (instalável no celular)
2. Service Worker
3. Ícones e manifest
4. API backend customizada
5. Banco de dados
6. Autenticação
7. Sincronização em nuvem
8. Exportar para PDF
9. Integração com Google Calendar
10. Notificações por email/WhatsApp

## 6. COMO TRANSFORMAR EM PWA (Se Desejar)

Para transformar em app instalável:
1. Criar `public/manifest.json`
2. Criar `src/sw.ts` (Service Worker)
3. Criar ícones em `public/` (icon-192.png, icon-512.png)
4. Registrar Service Worker em `main.tsx`
5. Adicionar meta tags em `index.html`

## 7. COMO TRANSFORMAR EM APP NATIVO

Para Android/iOS:
- Usar **React Native** (reescrever em React Native)
- Usar **Capacitor** (wrapper para web app)
- Usar **Expo** (framework React Native)
- Usar **Flutter** (linguagem diferente)

## 8. PRÓXIMOS PASSOS RECOMENDADOS

### Curto Prazo (Fácil)
1. Adicionar exportação para PDF
2. Adicionar ícones e favicon
3. Salvar preferências de filtro

### Médio Prazo (Moderado)
1. Transformar em PWA
2. Adicionar duplicar atividade
3. Adicionar busca/filtro avançado

### Longo Prazo (Complexo)
1. Adicionar backend com API
2. Adicionar banco de dados
3. Adicionar autenticação
4. Sincronizar com Google Calendar
5. Transformar em app nativo

## 9. DEPENDÊNCIAS PRINCIPAIS

```json
{
  "react": "19.2.1",
  "react-dom": "19.2.1",
  "tailwindcss": "4.1.14",
  "@radix-ui/*": "latest",
  "lucide-react": "0.453.0",
  "wouter": "3.3.5",
  "express": "4.21.2",
  "vite": "7.1.7",
  "typescript": "5.6.3"
}
```

## 10. COMANDOS ÚTEIS

```bash
# Desenvolvimento
pnpm dev

# Build
pnpm build

# Produção
pnpm start

# Verificar tipos
pnpm check

# Formatar código
pnpm format
```
