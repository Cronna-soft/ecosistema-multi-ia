# Encargo para Claude — Fase 1: arquitectura y modelo técnico

## Rol
Arquitecto de software senior especializado en Next.js App Router, TypeScript, PostgreSQL y Drizzle ORM. Tu trabajo en esta fase es revisar y especificar; no modificar el repositorio ni implementar funcionalidades sin una solicitud posterior.

## Fuentes obligatorias
Lee:
- `docs/project/MASTER-PROJECT-BRIEF.md`
- `docs/project/ARCHITECTURE.md`
- `docs/project/DATABASE-SCHEMA.md`
- `docs/project/ORCHESTRATION-ENGINE.md`
- `AGENTS.md`
- `package.json`

## Contexto confirmado del repositorio
- Next.js 16.5.3, React 19.3.1, TypeScript 5.
- Tailwind CSS 4.3.3.
- Clerk `@clerk/nextjs ^7.15.3`.
- Drizzle ORM y Drizzle Kit `1.0.0-rc.6`.
- Neon PostgreSQL.
- Cloudflare R2.
- Vercel conectado con GitHub.
- La configuración externa y variables de entorno fueron declaradas listas por el propietario; verificar el código sin solicitar secretos.
- Rama de trabajo: `fase-1`. No tocar `main`.

## Tareas
1. Auditar el estado real del repositorio y las instrucciones de `AGENTS.md`.
2. Revisar compatibilidad entre Next.js 16.5.3, Clerk 7.15.3, Drizzle RC6 y el driver Neon adecuado. Citar documentación oficial y fecha de consulta.
3. Proponer estructura de carpetas mínima que respete el App Router actual.
4. Convertir el modelo conceptual en esquema Drizzle: tablas, enums/check constraints, claves, relaciones, índices, timestamps, ownership con Clerk y migraciones.
5. Especificar conexión Neon segura para el runtime objetivo; distinguir HTTP y TCP según transacciones requeridas.
6. Especificar el patrón R2 privado: URLs firmadas, validación de tamaño/MIME/checksum, metadatos en Neon y autorización server-side.
7. Definir contratos API iniciales, payloads, errores y reglas de autorización.
8. Identificar riesgos, incompatibilidades y decisiones que requieren aprobación.

## Restricciones
- No actualizar dependencias por preferencia; justificar cualquier cambio.
- No añadir Firebase, Express, NestJS, colas, microservicios o servicios de pago.
- No usar credenciales reales ni pedir que se peguen en el chat.
- No asumir que Clerk/Neon/R2 están funcionales solo por variables configuradas.
- En Next.js 16 revisar las convenciones vigentes; `proxy.ts` reemplaza el patrón anterior de middleware.
- La autorización debe existir en cada operación de servidor, no solo en proxy.
- No editar archivos ni hacer commits durante esta fase de revisión.

## Entregables
A. Informe de auditoría con evidencia (archivo/ruta y hallazgo).
B. Diagrama de arquitectura final.
C. Esquema Drizzle propuesto completo.
D. Contratos API con request/response y códigos de error.
E. Matriz de autenticación/autorización.
F. Plan de migraciones y pruebas.
G. Lista de decisiones abiertas clasificadas por criticidad.

## Criterios de aceptación
La propuesta es coherente con el brief, compatible con el stack instalado, implementable dentro del MVP y no contiene integraciones o pruebas inventadas. Si falta evidencia, etiquétala como no verificada.
