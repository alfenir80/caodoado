# Tasks: Correções e lacunas do Aplicativo Cão Doado

**Input**: Especificação e plano em `/specs/001-caodoado-app/`

**Prerequisites**: plan.md, spec.md, data-model.md

**Tests**: Não gerar tarefas de teste automatizado. Esta lista contém somente correções e lacunas, sem reimplementar funcionalidades já existentes.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: tarefa paralelizável em arquivo independente, sem dependência de tarefa incompleta
- **[Story]**: história a que a correção pertence
- Todas as tarefas incluem caminho de arquivo explícito

## Phase 1: Foundational (Blocking Prerequisites)

**Purpose**: Corrigir persistência e tipos compartilhados antes das tarefas de interface.

- [X] T001 Inicializar `loadingCases: true` no estado inicial e manter o gatilho de hidratação em src/store/AppStore.tsx, para impedir que o efeito de salvar persista `[]` antes da carga do AsyncStorage
- [X] T002 Alterar `saveCases` em src/store/AppStore.tsx para propagar a falha ao chamador e adicionar estado de erro de armazenamento à store (por exemplo, `storageError: string | null`) segundo FR-014
- [X] T003 Tornar a hidratação compatível com falha em src/store/AppStore.tsx: distinguir erro de acesso, JSON inválido e formato incompatível em `loadCases`, preservar os dados existentes e expor o problema sem substituir silenciosamente o conteúdo por `[]`, conforme FR-018 e data-model.md `CaseItem`
- [X] T004 [P] Remover o valor duplicado `RESOLVIDO` de `CaseStatus` e alinhar o tipo em src/types/case.ts com as chaves existentes em `STATUS_META` (`ABERTO`, `EM_ANDAMENTO`, `RESOLVIDO`, `CANCELADO`, `DUPLICADO`, `DESCONHECIDO`)
- [X] T005 [P] Remover o arquivo/esqueleto duplicado src/components/Button/Button.tsx e confirmar que as telas reutilizam somente src/components/UI.tsx

**Checkpoint**: Persistência protegida contra sobrescrita inicial, erros e dados incompatíveis; tipos alinhados.

---

## Phase 2: User Story 1 - Visualizar casos no mapa (Priority: P1) MVP

**Goal**: Corrigir aparência e recentralização do mapa sem alterar o fluxo já implementado.

**Independent Test**: Abrir o mapa com casos existentes, verificar marcadores e legenda com todos os status e recentralizar na posição atual.

- [X] T006 [P] [US1] Substituir `shadows.medium` por `colors.black` no `shadowColor` do FAB em src/screens/MapScreen.tsx
- [X] T007 [US1] Corrigir legenda e renderização dos marcadores em src/screens/MapScreen.tsx para consultar `STATUS_META[status]` com fallback seguro para status desconhecido, sem quebrar a UI
- [X] T008 [US1] Alterar o botão “minha localização” em src/screens/MapScreen.tsx para solicitar/usar a localização atual do usuário e animar o mapa para essas coordenadas, tratando permissão negada ou falha

**Checkpoint**: Mapa visualmente consistente e recentralizável na posição atual.

---

## Phase 3: User Story 2 - Registrar novo caso em três etapas (Priority: P1)

**Goal**: Corrigir posicionamento manual, feedback de permissões e resultado de persistência no cadastro já existente.

**Independent Test**: Executar o cadastro com permissões concedidas e negadas, incluindo GPS indisponível e falha de armazenamento.

- [X] T009 [P] [US2] Permitir posicionamento por toque simples ou corrigir a instrução para “toque e segure” em src/screens/NewCaseLocationScreen.tsx
- [X] T010 [US2] Garantir que o marcador e a localização selecionável sejam exibidos em src/screens/NewCaseLocationScreen.tsx mesmo quando GPS é negado ou lança erro, mantendo as coordenadas do toque/arraste válidas conforme data-model.md `NewCaseDraft.location.latitude/longitude`
- [X] T011 [P] [US2] Mostrar feedback claro ao negar câmera ou galeria em src/screens/NewCasePhotoScreen.tsx, mantendo a foto obrigatória e o botão de avanço desabilitado sem foto conforme FR-007
- [X] T012 [US2] Tratar o erro de gravação em src/screens/NewCaseSituationScreen.tsx usando o estado de armazenamento da store, exibir `Alert` claro e não executar `navigation.replace("CaseSuccess")` nem limpar o rascunho quando `saveCases` falhar

**Checkpoint**: Cadastro oferece localização manual e não confirma sucesso sem persistência.

---

## Phase 4: User Story 3 - Consultar detalhes de um caso (Priority: P2)

**Goal**: Completar a tela de detalhes com as fotos persistidas sem quebrar quando estiverem ausentes.

**Independent Test**: Abrir um caso com fotos e outro caso sem `photoUris`, verificando contagem e ausência segura de imagens.

- [X] T013 [P] [US3] Exibir em src/screens/CaseDetailsScreen.tsx as fotos presentes em `CaseItem.photoUris`, além de `CaseItem.photosCount`, usando uma apresentação segura conforme data-model.md `CaseItem.photoUris/photosCount`
- [X] T014 [US3] Tratar em src/screens/CaseDetailsScreen.tsx URI ausente, vazia ou inválida sem quebrar a tela e ocultar a seção ou mostrar estado vazio apropriado

**Checkpoint**: Detalhes exibem fotos disponíveis e não falham com dados incompletos.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Remover ruído e dependências não usadas sem alterar fluxos já implementados.

- [X] T015 [P] Revisar imports não usados e remover estilos mortos `badge` e `badgeText` em src/screens/CaseDetailsScreen.tsx
- [X] T016 [P] Revisar imports não usados e remover estilos mortos `check` e `checkSelected` em src/screens/NewCaseSituationScreen.tsx
- [X] T017 [P] Revisar imports não usados nas demais telas alteradas em src/screens/MapScreen.tsx e src/screens/NewCasePhotoScreen.tsx e src/screens/NewCaseLocationScreen.tsx
- [X] T018 Executar `npx tsc --noEmit` na raiz do projeto usando tsconfig.json e revisar o resultado

---

## Dependencies & Execution Order

- Phase 1 bloqueia todas as correções de interface.
- US1 pode começar após a correção do tipo/status da Phase 1.
- US2 depende das correções de armazenamento da Phase 1.
- US3 pode começar após a correção do modelo da Phase 1.
- Polish depende das tarefas das histórias e pode ser executado em paralelo quando não houver conflito no mesmo arquivo.

## Parallel Opportunities

- T004 e T005 podem rodar em paralelo na Phase 1.
- T006 pode rodar em paralelo a T008 dentro de US1, mas T007 depende do alinhamento de STATUS_META.
- T009 e T011 podem rodar em paralelo em US2.
- T013 pode ser paralela a T015 após estabilizar o modelo.
- T015-T017 podem rodar em paralelo em arquivos diferentes.

## Implementation Strategy

### MVP recomendado

1. Concluir a Phase 1.
2. Concluir US1.
3. Concluir US2.
4. Concluir US3.
5. Concluir polish e executar a verificação strict TypeScript.

## Notes

- Não criar arquivos ou tarefas de teste automatizado.
- Não reimplementar mapa, cadastro em três etapas, tela de detalhes básica ou AsyncStorage.
- Reutilizar src/components/UI.tsx e src/screens/themes.
- Todo novo estado de UI deve ser tipado estritamente e integrado à store única com reducer.
