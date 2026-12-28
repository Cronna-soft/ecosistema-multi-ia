# Decisiones aprobadas e Incremento 0

**Fecha de aprobación:** 28 de diciembre de 2026  
**Rama de trabajo:** fase-1  
**Estado:** decisiones de producto/arquitectura aprobadas; validaciones técnicas pendientes.

## Decisiones aprobadas

| Área | Decisión |
|---|---|
| Modalidades de agentes | Un Agent puede tener varias Integration (manual, API, SDK, MCP u otras), cada una con estado propio. |
| Navegación | Sidebar como patrón principal. |
| API | Route Handlers de Next.js como interfaz HTTP del MVP. |
| Criterios | No preparar tareas sin criterios de aceptación verificables. |
| Contexto | El propietario confirma el contexto incluido en cada paquete externo. |
| Idioma | Rutas internas en inglés; interfaz en español. |
| Archivos | Límite inicial de 10 MB y allowlist de MIME/extensiones, validada en servidor. |
| Dependencias | En MVP solo se habilita requires_approval. requires_completion queda diferido. |
| Workflow | Sin versionado completo; proteger etapas, ejecuciones y snapshots históricos. Nuevas etapas al final. |
| Propiedad | MVP personal; ownership mediante Clerk user ID y autorización server-side en cada operación. |
| Estado pending | Se conserva provisionalmente. No eliminar hasta documentar diferencias inequívocas frente a draft, ready y blocked. |
| Persistencia | Neon PostgreSQL + Drizzle; driver neon-serverless condicionado a pruebas reales. |
| Archivos | Binarios en R2 privado; metadata y object key en Neon. |
| Idempotencia | Persistente por actor, operación y clave; mismo hash devuelve respuesta original, hash distinto responde 409. |

## Reglas operativas adicionales

- Cambiar dependencias solo en tareas sin ejecuciones; validar ciclos y registrar EventLog.
- Permitir nuevas tareas en etapas existentes, sin alterar tareas con ejecuciones.
- No modificar ni eliminar etapas que tengan tareas o ejecuciones una vez iniciado el workflow.
- Toda transición de estado se valida en servidor y se registra transaccionalmente.
- Los snapshots, respuestas y aprobaciones históricas son inmutables.
- Integraciones API/SDK/MCP no se consideran disponibles hasta verificar permisos, documentación, costos y funcionamiento.

## Incremento 0 — objetivo

Cerrar la base técnica y el modelo persistente antes de implementar módulos funcionales. No equivale a declarar operativas las integraciones configuradas.

### Pruebas obligatorias

| ID | Prueba | Criterio de salida |
|---|---|---|
| T1 | Conexión Neon desde el runtime previsto | Consulta simple exitosa desde entorno local. |
| T2 | Transacción y rollback | Confirmar commit y rollback reales en Neon. |
| T3 | Constraints e integridad | Verificar unicidad, FKs compuestas, checks y prevención de ciclos. |
| T4 | Concurrencia e idempotencia | Doble solicitud no duplica operaciones; clave reutilizada con payload distinto devuelve 409. |
| T5 | Route Handler en Next.js/Vercel | Build y ejecución del endpoint con driver y runtime elegidos. |
| T6 | Clerk y ownership | Usuario autenticado solo accede a recursos de su propiedad; acceso no autorizado rechazado. |
| T7 | Cloudflare R2 | Carga/descarga privada con URL firmada y validación de tamaño/tipo. |
| T8 | Drizzle Kit | Generación y aplicación controlada de migración; revisar SQL generado. |
| T9 | Tailwind CSS | Build de estilos y renderizado de la aplicación sin errores. |

### Condiciones de cierre

1. Esquema Drizzle y migraciones revisados.
2. T1–T9 ejecutadas y documentadas con resultados reproducibles.
3. Ninguna integración declarada funcional sin prueba.
4. Build y lint ejecutados en el repositorio.
5. Riesgos o limitaciones restantes documentados.
6. Aprobación del propietario antes de iniciar el siguiente incremento funcional.

## Alcance excluido del Incremento 0

No construir todavía dashboard funcional, canvas de workflows, CRUD completo, motor final ni integraciones automáticas con proveedores IA. El objetivo es validar cimientos, no adelantar funcionalidades sobre una base no probada.
