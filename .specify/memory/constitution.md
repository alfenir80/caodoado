<!--
Relatório de impacto da alteração
Versão: 1.0.0 -> 1.0.0 (tradução para PT-BR; sem alteração das regras)
Princípios traduzidos:
- Princípio 1 do modelo -> I. Reaproveitar a Arquitetura Estabelecida
- Princípio 2 do modelo -> II. Tipagem Estrita e Nomenclatura Consistente
- Princípio 3 do modelo -> III. Manter Estado e Persistência Bem Delimitados
- Princípio 4 do modelo -> IV. Consistência de Interface e Integrações Nativas
- Princípio 5 do modelo -> V. Verificação Baseada em Risco
Seções adicionadas: nenhuma
Seções removidas: nenhuma
Pendência: confirmar e substituir TODO(RATIFICATION_DATE) pela data original de adoção.
-->

# Constituição do Cão Doado

## Princípios Fundamentais

### I. Reaproveitar a Arquitetura Estabelecida
Novas funcionalidades DEVEM se adequar à estrutura existente do aplicativo Expo/React Native:
telas em `src/screens`, interface reutilizável em `src/components`, navegação em
`src/navigation`, estado compartilhado em `src/store`, tipos de domínio em `src/types` e
tokens de design compartilhados em `src/screens/themes`. Novas dependências ou padrões
arquiteturais DEVEM ser justificados quando a stack existente não puder atender
razoavelmente ao requisito. Isso mantém a coesão do aplicativo e evita soluções paralelas
para o mesmo problema.

### II. Tipagem Estrita e Nomenclatura Consistente
Códigos TypeScript novos ou alterados DEVEM passar pela configuração estrita de TypeScript
do projeto. Componentes, telas e tipos DEVEM usar PascalCase; funções, variáveis e
propriedades DEVEM usar camelCase; constantes DEVEM seguir a convenção estabelecida de
letras maiúsculas quando apropriado. Parâmetros de navegação, dados de domínio e ações de
estado DEVEM ter tipos explícitos. Código novo NÃO DEVE introduzir `any`, a menos que uma
fronteira externa o exija e o motivo seja documentado.

### III. Manter Estado e Persistência Bem Delimitados
Os dados compartilhados de casos e os rascunhos de relatos DEVEM usar o padrão existente
de store tipada e reducer, em vez de introduzir um mecanismo global de estado concorrente.
A persistência DEVE permanecer isolada atrás da fronteira da store; alterações nos dados
persistidos dos casos DEVEM preservar a capacidade de carregar registros existentes ou
tratar explicitamente uma migração necessária. Isso mantém as telas focadas na apresentação
e na interação com o usuário.

### IV. Consistência de Interface e Integrações Nativas
Novas interfaces DEVEM reutilizar componentes compartilhados e tokens de design dos módulos
de interface e tema existentes quando forem adequados à necessidade. Novos acessos a
recursos do dispositivo DEVEM usar os padrões estabelecidos de integração do Expo ou React
Native e tratar explicitamente a recusa de permissões ou a indisponibilidade de recursos.
Isso preserva a consistência da interface e evita presumir que as permissões do dispositivo
sempre foram concedidas.

### V. Verificação Baseada em Risco
Alterações no comportamento visível ao usuário DEVEM ser verificadas por testes focados
quando houver um executor de testes adequado. Atualmente, este repositório não possui
executor, arquivos nem scripts de teste; até que isso mude, os responsáveis DEVEM verificar
os fluxos afetados usando o fluxo de trabalho Expo disponível e informar qualquer cobertura
de plataforma ou de testes automatizados que não tenha sido possível verificar. Um
framework de testes NÃO DEVE ser adicionado somente para atender a este princípio.

## Stack Tecnológica e Arquitetura

A stack configurada é Expo SDK 54, React Native 0.81, React 19 e TypeScript 5.9, com modo
estrito habilitado. A navegação usa o stack nativo do React Navigation. Os recursos do
dispositivo usam módulos Expo, e a persistência local dos casos usa AsyncStorage. O
aplicativo está organizado por responsabilidade em `src/`; novos trabalhos DEVEM seguir
essa estrutura, a menos que uma decisão arquitetural explícita registre por que ela não
se aplica.

## Fluxo de Desenvolvimento e Qualidade

Antes da implementação, identifique a tela afetada, o contrato de navegação, os tipos de
domínio, as transições de estado e os limites de dispositivo ou persistência envolvidos.
Mantenha as alterações restritas à funcionalidade, use as convenções de nomenclatura
existentes e, quando prático, reutilize dependências já presentes. Antes da revisão,
execute as verificações disponíveis para a alteração e informe qualquer verificação que
não tenha sido concluída. Revisores DEVEM verificar se a implementação segue estes
princípios e se qualquer exceção tem uma justificativa documentada.

## Governança

Esta constituição rege funcionalidades novas e alteradas e prevalece sobre convenções
locais conflitantes. Alterações DEVEM ser feitas neste arquivo, apresentar sua justificativa
e receber aprovação dos mantenedores do projeto. As versões da constituição seguem o
versionamento semântico: MAJOR para mudanças incompatíveis de governança ou remoção de um
princípio; MINOR para um novo princípio ou requisitos materialmente ampliados; e PATCH para
esclarecimentos que não alterem obrigações. Durante o planejamento e a revisão de código,
responsáveis e revisores DEVEM verificar os princípios aplicáveis; qualquer desvio DEVE
ser documentado com sua justificativa.

**Versão**: 1.0.0 | **Ratificada**: TODO(RATIFICATION_DATE): data original de adoção desconhecida; confirmar com os mantenedores | **Última alteração**: 2026-11-30
