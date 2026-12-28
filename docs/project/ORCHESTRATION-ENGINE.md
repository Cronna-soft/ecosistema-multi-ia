# Motor de orquestación — Especificación del MVP

## 1. Estados de Task
- `draft`: tarea en edición, todavía no lista para entrar al flujo.
- `pending`: tarea guardada y pendiente de completar asignación/contexto/criterios o de que se evalúen sus condiciones de preparación. Se conserva provisionalmente hasta verificar que no se solapa con otros estados.
- `ready`: tarea válida, con agente, contexto e instrucciones y criterios obligatorios, y dependencias satisfechas.
- `in_progress`: paquete preparado y ejecución manual esperando resultado, o ejecución automática en curso.
- `review_required`: resultado registrado y pendiente de revisión humana.
- `approved`: última ejecución aprobada.
- `rejected`: resultado rechazado; no habilita dependencias.
- `changes_requested`: se solicitaron ajustes; el resultado anterior se conserva y se requiere nuevo intento.
- `blocked`: una dependencia obligatoria no está satisfecha.
- `failed`: una ejecución falló técnicamente.
- `cancelled`: tarea cancelada.

Las transiciones se validan en una máquina de estados centralizada del servidor. El cliente nunca actualiza estados arbitrariamente.

## 2. Estados de Execution
`created`, `prepared`, `running`, `waiting_for_manual_input`, `completed`, `failed`, `cancelled`.

## 3. Flujo manual
1. El propietario crea la tarea y asigna un agente.
2. El servidor valida proyecto, agente, criterios de aceptación y dependencias.
3. El contexto que se incluirá en el paquete debe ser confirmado explícitamente por el propietario.
4. Al preparar el paquete, dentro de una transacción, se crea una Execution en modalidad manual con número de intento, snapshot inmutable, hash e Idempotency-Key; la Execution pasa a `waiting_for_manual_input` y la Task a `in_progress`.
5. El propietario copia el paquete y trabaja en la plataforma externa.
6. Registra la respuesta y adjunta artefactos autorizados.
7. La respuesta actualiza esa misma Execution; no crea otra. La operación verifica Idempotency-Key, estado actual y row_version.
8. Execution pasa a `completed`; Task pasa a `review_required`.
9. El propietario aprueba, rechaza o solicita cambios.
10. Solo una aprobación de la ejecución correspondiente habilita dependencias `requires_approval`.

## 4. Reglas de aprobación
- Aprobación explícita por propietario autorizado.
- Guardar quién, cuándo, qué ejecución y comentario.
- No sobrescribir el resultado anterior al solicitar ajustes.
- Cada nuevo intento crea una Execution nueva.
- Una sola decisión de aprobación por ejecución.
- Mostrar qué contexto, instrucciones y artefactos se transferirán a tareas dependientes.

## 5. Dependencias
- En el MVP se habilita `requires_approval`.
- Las dependencias solo pueden conectar tareas del mismo proyecto.
- No permitir autorreferencias, duplicados ni ciclos.
- Validar ciclos dentro de una transacción y serializar cambios del grafo por proyecto.
- Una tarea está bloqueada si una dependencia obligatoria no tiene una aprobación válida.
- `requires_completion` queda diferido hasta definir su semántica y casos de uso.

## 6. Edición de workflows
- Antes de la primera Execution, se pueden editar etapas y dependencias.
- Una vez que existe una Execution en el workflow, las etapas que tengan tareas o ejecuciones asociadas no se eliminan ni modifican.
- Se pueden agregar etapas nuevas únicamente al final.
- Se permite agregar tareas nuevas a etapas existentes, pero no alterar tareas que ya tengan ejecuciones.
- No modificar dependencias de tareas con ejecuciones. Para tareas sin ejecuciones, validar el grafo y registrar el cambio.
- Registrar cambios estructurales en EventLog dentro de la misma transacción.
- Los snapshots, respuestas y aprobaciones históricas son inmutables.

## 7. Idempotencia y concurrencia
- Preparar paquete y registrar respuesta requieren `Idempotency-Key`.
- Misma clave y mismo hash devuelve la respuesta original; misma clave con contenido distinto devuelve 409.
- Comprobar estado actual y `row_version` dentro de la transacción.
- Registrar transición y evento en una transacción.
- Las restricciones SQL son la última defensa contra duplicados.
- Prevenir doble aprobación e inicio concurrente.

## 8. Errores y recuperación
- Distinguir validación, autorización, proveedor, red y almacenamiento.
- No reintentar automáticamente la ejecución manual.
- Permitir reintento explícito con nueva Execution.
- No marcar como fallida una tarea solo porque espera entrada manual.
- Mantener historial de intentos.

## 9. Estado calculado de WorkflowStage
No se persiste. Se calcula a partir de tareas no canceladas con esta precedencia:
1. Sin tareas activas: `sin tareas`.
2. Todas aprobadas: `aprobada`.
3. Alguna fallida o rechazada: `requiere atención`.
4. Alguna en revisión: `en revisión`.
5. Alguna en curso o con cambios solicitados: `en curso`.
6. Todas bloqueadas: `bloqueada`.
7. En otro caso: `pendiente`.

## 10. Eventos mínimos
`project.created`, `task.created`, `task.assigned`, `task.ready`, `execution.prepared`, `execution.started`, `execution.completed`, `execution.failed`, `approval.approved`, `approval.rejected`, `approval.changes_requested`, `dependency.unblocked`, `task.cancelled`, `workflow.stage_added`, `workflow.stage_updated`, `workflow.stage_deleted`, `task.dependency_added`, `task.dependency_removed`.

## 11. Criterios de aceptación
- Una tarea bloqueada no puede prepararse.
- No se puede preparar sin criterios de aceptación y confirmación del contexto.
- Un resultado manual puede registrarse y revisarse.
- Aprobar habilita únicamente dependencias satisfechas.
- Rechazar no habilita tareas dependientes.
- Solicitar cambios conserva la ejecución anterior.
- El historial reconstruye las transiciones y los intentos.
- Todas las transiciones inválidas se rechazan en servidor.
