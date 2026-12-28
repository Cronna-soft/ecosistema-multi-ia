# Arquitectura — Ecosistema Multi-IA

## 1. Arquitectura objetivo del MVP
Monolito modular full-stack en Next.js. Separar presentación, casos de uso, dominio e infraestructura sin introducir microservicios prematuramente.

```text
Next.js App Router
  ├─ UI / features
  ├─ Route Handlers (HTTP API)
  ├─ Application services / use cases
  ├─ Domain (states, policies, dependencies)
  └─ Infrastructure
      ├─ Clerk auth
      ├─ Drizzle + Neon PostgreSQL
      ├─ Cloudflare R2
      └─ Agent adapters (manual first)
```

## 2. Capas
- **Presentación:** páginas, componentes y formularios.
- **API:** Route Handlers, validación de entrada y autorización.
- **Aplicación:** casos de uso: crear proyecto, preparar tarea, registrar ejecución, aprobar resultado.
- **Dominio:** entidades, transiciones, dependencias y políticas.
- **Persistencia:** repositorios Drizzle sobre Neon.
- **Adaptadores:** contrato común por proveedor; adaptador manual primero.
- **Archivos:** R2 privado; Neon almacena metadata y referencias.
- **Auditoría:** EventLog para eventos de negocio relevantes.

## 3. Estructura sugerida
```text
app/
  (dashboard)/
  api/
components/
features/
  projects/ agents/ workflows/ tasks/
  context/ approvals/ history/
lib/
  auth/ db/ storage/ validations/
server/
  application/ domain/ infrastructure/
drizzle/
docs/
```
La estructura final debe respetar el repositorio existente y las convenciones oficiales de Next.js 16. No crear carpetas vacías ni mover todo a `src/` sin motivo.

## 4. Seguridad
- Clerk autentica; cada operación de servidor debe autorizar el recurso.
- No depender solo de `proxy.ts` para proteger Route Handlers.
- Secretos solo en entorno servidor.
- R2 privado y URLs firmadas de corta duración.
- Validar tipo, tamaño y autorización de archivos.
- No exponer credenciales de proveedores al navegador.
- Registrar eventos sin incluir secretos ni tokens.

## 5. Integraciones IA
La primera modalidad es manual: preparar contexto + instrucciones + criterios; el usuario ejecuta en la plataforma externa y registra el resultado. API/SDK/MCP se incorporan mediante adaptadores aislados solo después de validar documentación, permisos, costo y una prueba reproducible.

## 6. Restricciones
No introducir Firebase como backend, NestJS/Express, colas distribuidas, microservicios ni servicios pagos sin justificación y aprobación. Vercel Hobby no debe asumirse válido para operación comercial.
