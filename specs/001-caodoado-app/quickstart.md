# Quickstart de validação

## Pré-requisitos

- Node.js compatível com Expo.
- Dependências instaladas em `node_modules`.
- Emulador/simulador ou dispositivo físico.
- Permitir câmera, galeria e localização nos cenários correspondentes.

## Preparação

```bash
npm install
npm run start
```

Abra o aplicativo no Android, iOS ou web conforme o suporte disponível.

## Cenários

### Localizar e abrir casos

1. Abra o mapa.
2. Conceda ou negue a localização.
3. Confirme que o mapa mantém marcadores válidos.
4. Selecione um marcador e abra os detalhes.

Resultado esperado: marcador, situação e status visíveis; detalhes disponíveis; caso inexistente mostra erro claro.

### Registrar caso

1. Toque em **Reportar**.
2. Adicione uma foto e confirme o avanço.
3. Posicione o mapa por GPS, toque longo ou arraste.
4. Selecione uma situação, opcionalmente adicione notas e finalize.

Resultado esperado: caso criado com ID, status `Aberto`, localização válida e até três fotos persistidas.

### Persistência e reinício

1. Registre um caso.
2. Feche e reinicie o aplicativo.
3. Abra o mapa e os detalhes do caso.

Resultado esperado: caso, fotos e metadados continuam disponíveis.

## Cenários negativos

- Negar câmera, galeria ou localização: a interface informa a ação necessária e não trava.
- Tentar avançar sem foto: o botão permanece desabilitado.
- Tentar finalizar sem situação: o botão permanece desabilitado.
- Indisponibilidade de armazenamento: nenhuma confirmação de sucesso deve ser exibida.
- Dados persistidos incompatíveis: informar o erro e não apagar silenciosamente registros existentes.

Para os campos e relações, consulte [data-model.md](./data-model.md).
