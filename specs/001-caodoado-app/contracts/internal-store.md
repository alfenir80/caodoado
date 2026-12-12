# Contrato interno da store

O aplicativo não expõe API HTTP ou contrato externo no MVP. Os limites internos são definidos pelo contexto da store e pelos parâmetros de navegação.

## Estado

```ts
type AppState = {
  cases: CaseItem[];
  draft: NewCaseDraft;
  lastCreatedCaseID: string | null;
  loadingCases: boolean;
};
```

## Ações de rascunho

- `draft/addPhoto`: adiciona URI até o limite de três.
- `draft/removePhoto`: remove uma URI específica.
- `draft/clearPhotos`: remove todas as URIs.
- `draft/setSituation`: define uma situação válida ou `null`.
- `draft/setNotes`: atualiza notas opcionais.
- `draft/setLocation`: define coordenadas válidas.
- `draft/reset`: restaura o rascunho e limpa o último ID criado.

## Ações de casos

- `cases/hydrate`: substitui casos após validação da persistência.
- `cases/add`: adiciona caso válido e registra o último ID criado.
- `cases/setLoading`: atualiza o estado de hidratação.

## Navegação

| Rota | Parâmetros | Uso |
|---|---|---|
| `Map` | nenhum | mapa e entrada do cadastro |
| `NewCasePhoto` | nenhum | etapa 1 |
| `NewCaseLocation` | nenhum | etapa 2 |
| `NewCaseSituation` | nenhum | etapa 3 |
| `CaseSuccess` | `caseId: string` | confirmação |
| `CaseDetails` | `caseId: string` | consulta |

Os casos encontrados por `CaseDetails.caseId` devem produzir estado não encontrado sem lançar exceção fatal.
