# Feature Specification: Aplicativo Cão Doado

**Feature Branch**: Não criada

**Created**: 2026-11-30

**Status**: Draft

**Input**: User description: "Gere um spec.md tendo como base o projeto Cão Doado"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visualizar casos próximos no mapa (Priority: P1)

Uma pessoa abre o aplicativo e vê os casos de animais registrados em um mapa. Ela identifica a situação e o status de cada ocorrência, consulta os detalhes e decide se há algo que possa ajudar.

**Why this priority**: O mapa é a entrada principal do aplicativo e permite descobrir rapidamente ocorrências que precisam de atenção.

**Independent Test**: Com casos previamente registrados, o usuário abre o aplicativo, localiza marcadores no mapa e abre os detalhes de um deles.

**Acceptance Scenarios**:

1. **Given** que existem casos registrados, **When** o usuário abre o mapa, **Then** cada caso válido aparece como um marcador com sua situação e status.
2. **Given** que o usuário concedeu acesso à localização, **When** o mapa termina de carregar, **Then** a área de visualização pode ser centralizada na posição atual.
3. **Given** que o usuário seleciona um marcador, **When** abre a chamada do caso, **Then** pode navegar para a tela de detalhes.

---

### User Story 2 - Registrar um novo caso em três etapas (Priority: P1)

Uma pessoa encontra um animal que precisa de ajuda e registra o caso informando fotos, localização, situação e observações. Ao finalizar, recebe um identificador para acompanhar o registro.

**Why this priority**: Registrar ocorrências é a principal ação de contribuição do usuário e gera os dados exibidos no mapa.

**Independent Test**: Um usuário inicia o cadastro, adiciona fotos, confirma a localização, escolhe uma situação e conclui o relatório.

**Acceptance Scenarios**:

1. **Given** que o usuário iniciou um novo caso, **When** adiciona entre uma e três fotos, **Then** pode avançar para a confirmação da localização.
2. **Given** que o usuário está na etapa de localização, **When** usa a localização atual, toca no mapa ou arrasta o marcador, **Then** a localização do caso é atualizada.
3. **Given** que uma situação foi selecionada, **When** o usuário confirma o cadastro, **Then** o caso é criado com status "Aberto" e uma mensagem de sucesso mostra seu identificador.

---

### User Story 3 - Consultar detalhes de um caso (Priority: P2)

Uma pessoa seleciona um caso no mapa para entender o que ocorreu, onde aconteceu, quais fotos foram anexadas e quais atualizações ou responsáveis estão associados ao caso.

**Why this priority**: Os detalhes ajudam o usuário a avaliar uma ocorrência e preservam o contexto necessário para futuras ações.

**Independent Test**: A partir do mapa, o usuário abre um caso existente e consulta localização, status, fotos, observações e atualizações.

**Acceptance Scenarios**:

1. **Given** que o usuário abriu os detalhes de um caso existente, **When** a tela é exibida, **Then** apresenta situação, status, data de criação e local.
2. **Given** que o caso contém observações ou responsável, **When** o usuário consulta os detalhes, **Then** essas informações são exibidas junto aos dados do caso.
3. **Given** que o identificador informado não corresponde a um caso, **When** os detalhes são solicitados, **Then** o aplicativo informa que o caso não foi encontrado.

---

### Edge Cases

- Quando o acesso à câmera ou à galeria é negado, o usuário recebe uma explicação clara e pode continuar sem adicionar uma foto ainda não disponível.
- Quando o acesso à localização é negado ou o dispositivo não fornece coordenadas, o usuário recebe uma mensagem de orientação e pode posicionar o caso manualmente quando suportado.
- O cadastro não avança para a etapa seguinte sem pelo menos uma foto e uma localização válida.
- O cadastro não é concluído sem uma situação selecionada.
- O usuário pode remover ou limpar fotos e alterar a localização ou situação antes da confirmação.
- Ao reiniciar o aplicativo, casos já registrados permanecem disponíveis.
- Casos sem observações, responsável ou atualizações são exibidos sem campos vazios desnecessários.
- Se o armazenamento local estiver temporariamente indisponível, o usuário recebe uma mensagem de erro e o caso não é confirmado como salvo.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema DEVE apresentar casos registrados em um mapa usando marcadores associados à localização de cada caso.
- **FR-002**: O sistema DEVE distinguir visualmente os estados Aberto, Em andamento e Resolvido na lista de casos e nos marcadores.
- **FR-003**: O sistema DEVE permitir que o usuário conceda ou negue o acesso à localização e tratar cada resultado sem travar o aplicativo.
- **FR-004**: O sistema DEVE permitir iniciar o registro de um novo caso e limpar qualquer rascunho anterior ao iniciar.
- **FR-005**: O sistema DEVE permitir adicionar até três fotos por caso por meio da câmera ou da galeria.
- **FR-006**: O sistema DEVE permitir visualizar, remover individualmente ou limpar todas as fotos do rascunho.
- **FR-007**: O sistema DEVE impedir o avanço da etapa de fotos enquanto nenhuma foto tiver sido adicionada.
- **FR-008**: O sistema DEVE permitir obter a localização atual ou definir manualmente a coordenada de um caso no mapa.
- **FR-009**: O sistema DEVE impedir a conclusão do cadastro sem uma localização válida.
- **FR-010**: O sistema DEVE permitir escolher uma situação entre Ferido, Perdido, Abandonado ou Maus tratos.
- **FR-011**: O sistema DEVE permitir informar observações opcionais e impedir a conclusão sem uma situação selecionada.
- **FR-012**: O sistema DEVE criar um caso com identificador único, data de criação, status inicial Aberto e os dados fornecidos pelo usuário.
- **FR-013**: O sistema DEVE mostrar uma confirmação com o identificador após o cadastro e retornar o usuário ao mapa.
- **FR-014**: O sistema DEVE salvar casos e dados de fotos de forma persistente no dispositivo.
- **FR-015**: O sistema DEVE carregar casos registrados ao iniciar o aplicativo e manter o estado do rascunho durante as etapas de cadastro.
- **FR-016**: O sistema DEVE permitir consultar detalhes de um caso por meio do marcador selecionado no mapa.
- **FR-017**: O sistema DEVE informar claramente quando um caso solicitado não existir.
- **FR-018**: O sistema DEVE preservar dados existentes ao atualizar o aplicativo e tratar explicitamente formatos persistidos incompatíveis.

### Key Entities *(include if feature involves data)*

- **Caso**: ocorrência de um animal, composta por identificador, situação, status, data de criação, coordenadas, quantidade e arquivos de fotos, observações opcionais, responsável opcional e atualizações opcionais.
- **Rascunho de Caso**: dados temporários do cadastro em andamento, incluindo fotos, coordenadas, situação e observações.
- **Atualização**: registro histórico opcional associado a um caso, contendo texto e data.
- **Responsável**: pessoa ou organização opcionalmente associada ao acompanhamento de um caso.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Pelo menos 95% dos testes de fluxo concluem o registro de um caso em até três minutos na primeira tentativa.
- **SC-002**: Os casos registrados aparecem no mapa em até cinco segundos após o retorno à tela principal em pelo menos 95% das sessões.
- **SC-003**: Pelo menos 90% dos usuários conseguem localizar e abrir os detalhes de um caso em até 30 segundos.
- **SC-004**: Nenhum caso criado permanece perdido após reiniciar o aplicativo em ambiente com armazenamento disponível.
- **SC-005**: Pelo menos 95% das sessões com permissões concedidas obtêm ou permitem confirmar uma localização válida.
- **SC-006**: Usuários conseguem remover uma foto ou substituir a localização antes da confirmação sem abandonar o fluxo em pelo menos 90% dos testes.
- **SC-007**: Todas as ações críticas apresentam feedback claro em caso de erro de permissão, localização ou armazenamento.

## Assumptions

- O aplicativo é destinado inicialmente a usuários que desejam reportar ou localizar casos de animais em uma área urbana.
- O MVP funciona sem autenticação de usuário e sem sincronização entre dispositivos.
- Os dados permanecem no dispositivo do usuário e não existe envio automático a uma organização externa.
- A atualização de status, responsável e atualizações pode existir nos dados, mas não é parte obrigatória do fluxo atual de cadastro.
- São fornecidas permissões apenas quando o usuário solicitar recursos relacionados à câmera, galeria ou localização.
