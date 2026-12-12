# Implementation Plan: Aplicativo Cão Doado

**Branch**: `001-caodoado-app` | **Date**: 2026-12-04 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-caodoado-app/spec.md`

## Summary

Implementar e consolidar o MVP de um aplicativo Expo/React Native para registrar casos de animais em três etapas, persistir os dados localmente e visualizar casos em mapa. A solução existente deve ser mantida: navegação nativa, store tipada com reducer, AsyncStorage para metadados e diretório local para fotos permanentes.

## Technical Context

**Language/Version**: TypeScript 5.9 em modo strict

**Primary Dependencies**: Expo SDK 54, React Native 0.81, React 19, React Navigation native stack 7, AsyncStorage 2.2, expo-location 19, expo-image-picker 17, expo-file-system 19, react-native-maps 1.20

**Storage**: AsyncStorage para o array serializado de casos; expo-file-system para copiar fotos para `<documentDirectory>/cases/<caseId>/`

**Testing**: Nenhum executor automatizado está configurado. Validação pelo fluxo Expo nos targets disponíveis; não adicionar framework apenas para o princípio de verificação

**Target Platform**: iOS e Android; web pode compilar, mas mapas, câmera e localização devem ser tratados conforme suporte da plataforma

**Project Type**: Aplicativo móvel offline-first, sem backend

**Performance Goals**: retorno ao mapa em até cinco segundos em 95% das sessões; cadastro concluído em até três minutos na primeira tentativa

**Constraints**: sem autenticação, sincronização ou envio externo no MVP; persistência local; até três fotos por caso; permissões solicitadas sob demanda

**Scale/Scope**: MVP urbano de pequeno volume, com casos locais por dispositivo e aproximadamente seis telas principais

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Avaliação | Resultado |
|---|---|---|
| I. Reutilizar arquitetura estabelecida | Telas, navegação, store, tipos e tema já seguem `src/` | Aprova |
| II. Tipagem strict e nomenclatura | Contratos internos devem usar tipos explícitos e evitar `any` | Aprova |
| III. Estado e persistência delimitados | Casos e rascunho continuam na store; persistência isolada no AppStore | Aprova, exigindo feedback de falha |
| IV. Consistência de interface e nativos | Componentes, tema e módulos Expo existentes são reutilizados | Aprova |
| V. Verificação baseada em risco | Não há framework atual; usar Expo e cenários de smoke | Aprova |

**Reavaliação pós-design:** aprovada. Persistência, navegação e tipos permanecem nas fronteiras exigidas pela constituição. Não foi criado backend, framework de testes ou padrão concorrente de estado.

## Project Structure

### Documentation

```text
specs/001-caodoado-app/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
└── contracts/
```

### Source Code

```text
src/
├── components/
├── navigation/
├── screens/
├── store/
└── types/
```

**Structure Decision**: Aplicativo móvel único Expo/React Native. A arquitetura atual será preservada; não há cliente ou backend separado no MVP.

## Complexity Tracking

Nenhuma violação justificada da constituição foi identificada.
