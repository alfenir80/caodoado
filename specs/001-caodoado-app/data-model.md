# Data Model

## CaseItem

Representa uma ocorrência persistida.

| Campo | Tipo | Obrigatório | Validação |
|---|---|---|---|
| `id` | string | sim | único por caso |
| `status` | enum | sim | `ABERTO`, `EM_ANDAMENTO`, `RESOLVIDO`, `CANCELADO`, `DUPLICADO`, `DESCONHECIDO` |
| `situation` | enum | sim | `Ferido`, `Perdido`, `Abandonado`, `Maus tratos` |
| `notes` | string | não | texto opcional |
| `createdAtISO` | string | sim | timestamp ISO 8601 |
| `location.latitude` | number | sim | intervalo válido de latitude |
| `location.longitude` | number | sim | intervalo válido de longitude |
| `photosCount` | number | sim | 1 a 3 |
| `photoUris` | string[] | sim no modelo persistido | URIs locais permanentes |
| `assignedTo` | objeto | não | nome obrigatório quando presente; organização opcional |
| `updates` | array | não | texto e timestamp ISO 8601 |

## NewCaseDraft

Mantido na store durante o cadastro e limpo ao iniciar ou concluir.

| Campo | Tipo | Validação |
|---|---|---|
| `photoUris` | string[] | máximo de três |
| `location` | coordenadas | latitude e longitude válidas |
| `situation` | enum ou `null` | obrigatório no envio |
| `notes` | string | opcional |

## State Transitions

Caso criado:

`Rascunho vazio -> fotos -> localização -> situação -> Aberto -> persistido`

Estados administrativos existentes:

`ABERTO -> EM_ANDAMENTO -> RESOLVIDO`

O fluxo atual não implementa ações de alteração de status, responsável ou atualizações.
