# Motor de orquestación — Especificación

## Estados Task
`draft`, `pending`, `ready`, `in_progress`, `review_required`, `approved`, `rejected`, `changes_requested`, `blocked`, `failed`, `cancelled`.

## Estados Execution
`created`, `prepared`, `running`, `waiting_for_manual_input`, `completed`, `failed`, `cancelled`.

## Flujo manual
1. Usuario crea tarea y asigna agente.
2. Servidor valida dependencias y disponibilidad.
3. Sistema prepara paquete con contexto versionado, instrucciones y criterios.
4. Tarea queda `ready`.
5. Usuario copia el paquete y ejecuta en la plataforma externa.
6. Usuario registra respuesta y adjuntos.
7. Se registra Execution con `executionMode=manual`.
8. La ejecución queda `completed`; tarea pasa a `review_required`.
9. Usuario aprueba, rechaza o solicita cambios.
10. Solo aprobación válida habilita dependencias que requieran aprobación.

## Reglas
- Transiciones centralizadas en dominio/servidor; nunca aceptar cambios arbitrarios de estado desde cliente.
- Toda aprobación identifica usuario, fecha, ejecución y comentario.
- Solicitar cambios conserva la ejecución previa; reintento crea nueva ejecución.
- Dependencias: `requires_completion` y `requires_approval`.
- Prevenir ciclos.
- Registrar cambios de estado y eventos en una transacción.
- Acciones críticas idempotentes; prevenir doble inicio/aprobación.
- Una tarea esperando entrada manual no es fallida.
- Mostrar siempre por qué una tarea está bloqueada y qué datos se transferirán.

## Eventos mínimos
`project.created`, `task.created`, `task.assigned`, `task.ready`, `execution.prepared`, `execution.started`, `execution.completed`, `execution.failed`, `approval.approved`, `approval.rejected`, `approval.changes_requested`, `dependency.unblocked`, `task.cancelled`.
