<!--
Sync Impact Report
Version change: unversioned scaffold -> 1.0.0
Modified principles:
- Template principle slot 1 -> I. Reuse the Established Architecture
- Template principle slot 2 -> II. Strict Typing and Consistent Naming
- Template principle slot 3 -> III. Keep State and Persistence Bounded
- Template principle slot 4 -> IV. Consistent UI and Native Integrations
- Template principle slot 5 -> V. Risk-Based Verification
Added sections: Technology Stack and Architecture; Development Workflow and Quality
Removed sections: none
Follow-up TODO: confirm and replace TODO(RATIFICATION_DATE) with the original adoption date.
-->

# Cão Doado Constitution

## Core Principles

### I. Reuse the Established Architecture
New functionality MUST fit the existing Expo/React Native application structure: screens
belong in `src/screens`, reusable UI in `src/components`, navigation in
`src/navigation`, shared state in `src/store`, domain types in `src/types`, and shared
design tokens in `src/screens/themes`. New dependencies or architectural patterns MUST
be justified when the existing stack cannot reasonably meet the requirement. This keeps
the app cohesive and avoids parallel solutions to the same problem.

### II. Strict Typing and Consistent Naming
New and changed TypeScript code MUST pass the project's strict TypeScript configuration.
Components, screens, and types MUST use PascalCase; functions, variables, and properties
MUST use camelCase; constants MUST follow the established uppercase convention where
appropriate. Navigation parameters, domain data, and state actions MUST have explicit
types. New code MUST NOT introduce `any` unless an external boundary requires it and the
reason is documented.

### III. Keep State and Persistence Bounded
Shared case data and reporting drafts MUST use the existing typed store and reducer
pattern, rather than introducing a competing global state mechanism. Persistence MUST
remain behind the store boundary; changes to persisted case data MUST preserve the
ability to load existing records or explicitly handle a required data migration. This
keeps screens focused on presentation and user interaction.

### IV. Consistent UI and Native Integrations
New UI MUST reuse shared components and design tokens from the existing UI and theme
modules when they meet the need. New access to device capabilities MUST use the
established Expo or React Native integration patterns and handle permission denial or
unavailable capabilities explicitly. This preserves a consistent interface and avoids
assuming that device permissions are always granted.

### V. Risk-Based Verification
Changes to user-visible behavior MUST be verified through focused tests when a suitable
test runner exists. This repository currently has no test runner, test files, or test
scripts; until that changes, contributors MUST verify affected flows using the relevant
available Expo workflow and state any platform or automated-test coverage that could
not be checked. A test framework MUST NOT be added solely to satisfy this principle.

## Technology Stack and Architecture

The configured stack is Expo SDK 54, React Native 0.81, React 19, and TypeScript 5.9
with strict mode enabled. Navigation uses React Navigation's native stack. Device
features use Expo modules, and local case persistence uses AsyncStorage. The application
is organized by responsibility under `src/`; new work MUST follow this structure unless
an explicit architectural decision records why it does not fit.

## Development Workflow and Quality

Before implementation, identify the affected screen, navigation contract, domain types,
state transitions, and device or persistence boundaries. Keep changes scoped to the
feature, use the existing naming conventions, and reuse dependencies already present
where practical. Before review, run the checks available for the change; report any
verification that could not be completed. Reviewers MUST check that the implementation
follows these principles and that any exception has a documented rationale.

## Governance

This constitution governs new and changed functionality and takes precedence over
conflicting local conventions. Amendments MUST be made in this file, state their rationale,
and receive project-maintainer approval. Constitution versions use semantic versioning:
MAJOR for incompatible governance changes or removal of a principle, MINOR for a new
principle or materially expanded requirements, and PATCH for clarifications that do not
change obligations. During planning and code review, contributors and reviewers MUST
check applicable principles; any deviation MUST be documented with its rationale.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption date unknown; confirm with maintainers | **Last Amended**: 2026-11-30
