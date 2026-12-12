# Research: Aplicativo Cão Doado

## 1. Persistência local

- **Decision:** manter os metadados dos casos em AsyncStorage, uma chave por versão, e copiar fotos para o diretório local permanente do aplicativo.
- **Rationale:** atende ao MVP offline e ao princípio de persistência isolada. A API existente já possui AsyncStorage e expo-file-system.
- **Alternatives considered:** SQLite, backend remoto e FileSystem legado. Foram descartados pelo volume esperado e pela ausência de sincronização no MVP.

## 2. Migração de dados

- **Decision:** validar JSON e formato da versão antes de hidratar casos. Formatos incompatíveis devem ser isolados, exibindo erro não bloqueante e evitando sobrescrever dados existentes até uma migração segura.
- **Rationale:** FR-018 exige preservação e tratamento explícito de incompatibilidade.
- **Alternatives considered:** substituir dados inválidos ou lançar erro fatal. Ambos têm maior risco de perda.

## 3. Estado e falhas de armazenamento

- **Decision:** operações de persistência devem retornar sucesso/erro à store ou à tela; falha no salvamento impede a confirmação visual de sucesso.
- **Rationale:** SC-007 e Edge Cases exigem feedback claro e não confirmar caso não persistido.
- **Alternatives considered:** salvar silenciosamente no efeito atual da store, pois mascara erros e pode perder a ordem de persistência.

## 4. Localização

- **Decision:** solicitar foreground permission sob demanda, usar localização atual quando disponível e permitir seleção manual por toque longo/arraste.
- **Rationale:** FR-003 e FR-008 exigem ambos os caminhos.
- **Alternatives considered:** exigir GPS antes de avançar; incompatível com permissão negada e suporte manual.

## 5. Fotos

- **Decision:** limitar o rascunho a três fotos e copiar todos os arquivos permanentemente antes de publicar o caso.
- **Rationale:** FR-005, FR-014 e a estabilidade das URIs temporárias exigem essa sequência.
- **Alternatives considered:** persistir apenas URIs temporárias; descartado porque podem expirar.

## 6. Identificador

- **Decision:** gerar identificador localmente no envio do caso, antes de copiar fotos e salvar.
- **Rationale:** o diretório permanente é organizado pelo ID e o usuário recebe um identificador único no sucesso.
- **Alternatives considered:** identificadores sequenciais ou de servidor; não adequados ao MVP offline.
