# Modelo de datos — Ecosistema Multi-IA

**Persistencia:** Neon PostgreSQL. **ORM/migraciones:** Drizzle ORM / Drizzle Kit.  
Este documento define el modelo lógico aprobado para el MVP. Antes de generar migraciones, convertirlo en esquema Drizzle y revisar SQL, constraints e índices.

## 1. Convenciones
- PostgreSQL como fuente persistente; UUID para entidades internas.
- Fechas UTC mediante `timestamptz`.
- `created_at` y `updated_at` en entidades mutables.
- `owner_id` conserva el identificador de usuario de Clerk como texto; no convertirlo a UUID.
- JSONB solo para metadatos y snapshots variables, no para sustituir relaciones estructuradas.
- Secretos nunca se almacenan en estas tablas.

## 2. Entidades

### Project
`id`, `name`, `slug`, `description`, `objective`, `status`, `owner_id` (Clerk user ID, text), `created_at`, `updated_at`.

### Provider
`id`, `name`, `category`, `official_url`, `documentation_url`, `status`.

### Agent
Representa una herramienta/agente lógico, independiente de su modalidad de conexión.  
`id`, `provider_id`, `name`, `description`, `capabilities` (JSONB inicialmente), `availability_status`, `notes`, timestamps.

### Integration
Un agente puede tener varias integraciones/modalidades.  
`id`, `agent_id`, `mode` (`manual | api | sdk | mcp | other`), `connection_status`, `last_checked_at`, `limits_summary`, `cost_summary`, `configuration_metadata`, `secret_reference`, timestamps.  
Restricción única sugerida: `(agent_id, mode)`, salvo que el diseño posterior justifique varias conexiones del mismo modo.

### ContextDocument
`id`, `project_id`, `title`, `document_type`, `content_or_storage_ref`, `version`, `status`, `created_at`, `created_by`.

### Workflow
`id`, `project_id`, `name`, `description`, `status`, `created_at`, `updated_at`.  
No se implementa `WorkflowVersion` en el MVP.

### WorkflowStage
`id`, `workflow_id`, `name`, `description`, `position`, `acceptance_criteria`, `approval_required`. La etapa pertenece a un workflow; su estado se calcula y no se persiste.

### Task
`id`, `project_id`, `workflow_stage_id`, `agent_id` nullable, `title`, `description`, `instructions`, `status`, `priority`, `due_at` nullable, `row_version`, timestamps.

### TaskDependency
`id`, `project_id`, `task_id`, `depends_on_task_id`, `dependency_type`, `created_at`.  
Para el MVP se utiliza `requires_approval`. Mantener `requires_completion` fuera del flujo habilitado hasta definir su semántica.

### Execution
`id`, `task_id`, `attempt_number`, `execution_mode`, `status`, `input_snapshot` (inmutable: contexto, referencias de versión, instrucciones y criterios), `input_hash`, `context_version_refs`, `prepared_at`, `submitted_at`, `response_text` nullable, `started_at`, `finished_at`, `error_code`, `error_message`.

### IdempotencyKey
`id`, `actor_id`, `operation`, `key`, `request_hash`, `response_status`, `response_body`, `created_at`, `expires_at` nullable.  
Unicidad: `(actor_id, operation, key)`. Misma clave y mismo hash devuelve la respuesta original; misma clave con contenido distinto responde 409.

### Artifact
`id`, `project_id`, `task_id`, `execution_id`, `name`, `mime_type`, `storage_ref` (clave de objeto R2, no URL pública), `checksum`, `size_bytes`, `created_at`. Los binarios viven en Cloudflare R2.

### Approval
`id`, `task_id`, `execution_id`, `decision` (`approved | rejected | changes_requested`), `comment`, `decided_by`, `decided_at`. Una aprobación corresponde a una ejecución concreta; cada nuevo intento genera una ejecución y una nueva decisión.

### EventLog
`id`, `project_id`, `task_id` nullable, `execution_id` nullable, `event_type`, `actor_type`, `actor_id`, `payload` JSONB, `occurred_at`.

## 3. Relaciones y restricciones
- Project 1:N ContextDocument, Workflow, Task y EventLog.
- Workflow 1:N WorkflowStage; Task pertenece a Project y referencia una WorkflowStage.
- Agent 1:N Task e Integration; Provider 1:N Agent.
- Task N:M Task mediante TaskDependency.
- Task 1:N Execution; Execution 1:N Artifact y 1:0..1 Approval.
- `unique(task_id, attempt_number)`.
- Una sola ejecución abierta por tarea, mediante índice único parcial sobre los estados abiertos acordados.
- `(project_id, id)` único en Task y claves foráneas compuestas desde TaskDependency para impedir dependencias entre proyectos.
- TaskDependency: `task_id <> depends_on_task_id` y unicidad `(task_id, depends_on_task_id)`.
- Ciclos: validar con consulta recursiva dentro de transacción y `pg_advisory_xact_lock` por proyecto.
- Artifact debe referenciar una tarea y ejecución del mismo proyecto; implementar constraints compuestas o validación transaccional equivalente.
- Approval debe referenciar la ejecución de la tarea indicada y solo puede crearse cuando esa ejecución esté finalizada.
- IdempotencyKey: unicidad `(actor_id, operation, key)`.
- No iniciar tareas bloqueadas por dependencias.
- Los snapshots y resultados de ejecuciones anteriores no se modifican.

## 4. Edición de workflow sin versionado completo
- Antes de la primera ejecución, se pueden editar etapas y dependencias.
- Cuando ya exista alguna ejecución en el workflow, las etapas que tengan tareas o ejecuciones asociadas no se eliminan ni modifican.
- Se pueden agregar etapas nuevas únicamente al final.
- Los cambios estructurales relevantes se registran en EventLog dentro de la misma transacción.
- Los cambios de dependencias después de iniciar ejecuciones quedan restringidos: no modificar dependencias de tareas con ejecuciones; para tareas aún no ejecutadas, validar que no alteren el historial y registrar el evento.
- No modificar retrospectivamente snapshots, respuestas ni aprobaciones.

## 5. Índices recomendados
Índices por `project_id`, `task_id`, estado y fecha para listados operativos; unicidad `(task_id, attempt_number)`, `(actor_id, operation, key)`, `(task_id, depends_on_task_id)` y `(agent_id, mode)`; índice parcial de ejecución abierta.

## 6. Decisiones aprobadas (28 dic 2026)
- Execution se crea al preparar el paquete y conserva snapshot inmutable.
- Dependencias canónicas entre tareas; estado de etapa calculado.
- Idempotencia persistente con IdempotencyKey.
- Un agente puede tener varias modalidades de integración, modeladas en Integration.
- Archivos en R2; Neon conserva metadata y referencias.
- No implementar WorkflowVersion en el MVP.
- Estados de Task conservan provisionalmente `pending`; su posible eliminación requiere definición adicional.

## 7. Pendientes antes de migraciones
- Confirmar enums/check constraints y estados exactos de ejecución abierta.
- Revisar política de cascadas, retención y borrado.
- Definir tamaño/tipos de archivos en validadores.
- Validar transacciones y rollback reales con Neon y Drizzle instalado.
- Revisar el SQL generado por Drizzle Kit antes de aplicar migraciones.
