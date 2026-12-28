# Modelo de datos conceptual — Ecosistema Multi-IA

**Persistencia:** Neon PostgreSQL. **ORM/migraciones:** Drizzle ORM / Drizzle Kit.  
Este documento es una especificación conceptual; Claude debe proponer un esquema Drizzle concreto y señalar dudas antes de migrar.

## Entidades
- **Project:** id, name, slug, description, objective, status, ownerId, createdAt, updatedAt.
- **Provider:** id, name, category, officialUrl, documentationUrl, status.
- **Agent:** id, providerId, name, description, capabilities, integrationMode, availabilityStatus, notes, timestamps.
- **Integration:** id, agentId, mode, connectionStatus, lastCheckedAt, limitsSummary, costSummary, configurationMetadata, secretReference, timestamps. Nunca almacenar secretos.
- **ContextDocument:** id, projectId, title, documentType, content o storageRef, version, status, createdAt, createdBy.
- **Workflow:** id, projectId, name, description, status, currentVersionId, timestamps.
- **WorkflowVersion:** id, workflowId, versionNumber, definitionJson, createdAt, createdBy.
- **WorkflowStage:** id, workflowVersionId, name, description, position, acceptanceCriteria, approvalRequired.
- **Task:** id, projectId, workflowStageId, agentId nullable, title, description, instructions, status, priority, dueAt nullable, timestamps.
- **TaskDependency:** id, taskId, dependsOnTaskId, dependencyType, createdAt.
- **Execution:** id, taskId, attemptNumber, executionMode, status, inputSnapshot, contextVersionRefs, startedAt, finishedAt, errorCode, errorMessage.
- **Artifact:** id, projectId, taskId, executionId, name, mimeType, storageRef, checksum, sizeBytes, createdAt.
- **Approval:** id, taskId, executionId, decision, comment, decidedBy, decidedAt.
- **EventLog:** id, projectId, taskId nullable, executionId nullable, eventType, actorType, actorId, payload JSONB, occurredAt.

## Reglas de integridad
- UUID y fechas UTC.
- Una tarea pertenece a un proyecto; ejecución pertenece a tarea.
- Approval referencia una ejecución terminada.
- No iniciar tarea bloqueada por dependencias.
- No permitir dependencias circulares ni duplicadas.
- Un nuevo intento crea una Execution nueva; no sobrescribir resultados anteriores.
- Snapshot/referencias inmutables del contexto usado.
- JSONB solo para metadata variable, no para sustituir relaciones.
- Índices por projectId, taskId, estado y fecha; unicidad workflowId+versionNumber y taskId+attemptNumber.

## Pendientes de diseño
Validar ownership con Clerk (userId externo), estrategia de borrado/retención, enums/check constraints, cascadas, índices concretos, transacciones y compatibilidad real con Drizzle instalado (`1.0.0-rc.6`). No actualizar la versión sin análisis.
