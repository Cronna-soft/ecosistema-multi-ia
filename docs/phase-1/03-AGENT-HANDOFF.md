# Protocolo de transferencia manual entre IAs

## Objetivo
Operar desde el inicio con contexto compartido sin esperar APIs o automatizaciones. ChatGPT coordina; Stitch y Claude producen entregables especializados; el propietario conserva la aprobación.

## Secuencia de trabajo
1. ChatGPT mantiene y versiona el brief maestro.
2. Stitch recibe `01-STITCH-UI-UX.md` y los documentos de `docs/project/`; entrega prototipo y especificación UX.
3. ChatGPT revisa el resultado de Stitch contra brief, flujos y criterios. El usuario aprueba o solicita ajustes.
4. Claude recibe `02-CLAUDE-ARCHITECTURE.md` y los documentos técnicos; entrega auditoría, esquema y contratos.
5. ChatGPT compara la propuesta de Claude con el prototipo aprobado y resuelve inconsistencias.
6. El propietario aprueba arquitectura, modelo de datos y diseño.
7. Solo entonces se crea el backlog de implementación de Fase 2.

## Paquete de entrada común
- MASTER-PROJECT-BRIEF.md
- ARCHITECTURE.md
- ORCHESTRATION-ENGINE.md
- DATABASE-SCHEMA.md
- Encargo especializado de la IA.

## Reglas de intercambio
- No copiar secretos, tokens ni archivos `.env`.
- Incluir versión/commit del contexto utilizado.
- Cada IA debe separar hechos, propuestas, supuestos y preguntas.
- Entregables deben incluir decisiones, alternativas descartadas y riesgos.
- No considerar conectado un agente usado manualmente.
- No aplicar cambios de código externos directamente a `main`.
- Resultados externos se incorporan a GitHub después de revisión central y aprobación del propietario.

## Estado inicial de las IAs
| Plataforma | Función | Modalidad inicial | Estado |
|---|---|---|---|
| ChatGPT | Orquestación y QA | Central | Activo |
| Google Stitch | UX/UI | Manual | Pendiente de ejecutar el encargo |
| Claude | Arquitectura y revisión técnica | Manual | Pendiente de ejecutar el encargo |
| Pomelli | Marketing | No requerido en Fase 1 | Diferido |
| Google Flow | Multimedia | No requerido en Fase 1 | Diferido |
| Antigravity | Desarrollo asistido | Desactivado | Requiere autorización |

## Cierre de Fase 1
Se cierra cuando exista prototipo UX revisado, arquitectura y modelo de datos aprobados, contratos iniciales, flujos documentados y backlog de Fase 2 priorizado.
