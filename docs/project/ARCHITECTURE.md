# Arquitectura — Ecosistema Multi-IA

## 1. Objetivo y estilo arquitectónico
Monolito modular full-stack en Next.js, con infraestructura híbrida. Separar presentación, aplicación, dominio e infraestructura sin introducir microservicios prematuramente. El producto es de uso personal/no comercial durante el MVP.

## 2. Vista lógica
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

## 3. Capas
- **Presentación:** páginas, componentes y formularios.
- **API:** Route Handlers, validación de entrada y autorización.
- **Aplicación:** casos de uso: crear proyecto, preparar tarea, registrar ejecución, aprobar resultado.
- **Dominio:** entidades, transiciones, dependencias y políticas.
- **Persistencia:** Drizzle sobre Neon PostgreSQL.
- **Adaptadores:** contrato común por proveedor; adaptador manual primero.
- **Archivos:** R2 privado; Neon almacena metadata y referencias.
- **Auditoría:** EventLog para eventos de negocio relevantes.

## 4. Estructura sugerida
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
proxy.ts
```
La estructura final debe respetar el repositorio existente y las convenciones oficiales de Next.js 16. No crear carpetas vacías ni mover todo a `src/` sin motivo. Consultar la documentación instalada en `node_modules/next/dist/docs/` antes de implementar convenciones de Next.js 16.

## 5. Persistencia y driver
Driver objetivo: `drizzle-orm/neon-serverless` con `@neondatabase/serverless`, condicionado a superar las pruebas T1–T5 del Incremento 0. El dominio y los casos de uso no deben depender del driver concreto. No considerar la conexión validada solo por compilar.

## 6. Seguridad
- Clerk autentica; cada operación de servidor debe autorizar el recurso y verificar ownership.
- El MVP es de propietario único, pero no confiar en IDs enviados por el cliente.
- No depender solo de `proxy.ts` para proteger Route Handlers.
- Secretos solo en entorno servidor.
- R2 privado y URLs firmadas de corta duración.
- Validar tipo, tamaño y autorización de archivos.
- No exponer credenciales de proveedores al navegador.
- Registrar eventos sin incluir secretos ni tokens.

## 7. Integraciones IA
La primera modalidad es manual: preparar contexto + instrucciones + criterios; el usuario ejecuta en la plataforma externa y registra el resultado. Un Agent es independiente de su modalidad de integración y puede tener varias Integration (manual, API, SDK, MCP u otra). API/SDK/MCP se incorporan mediante adaptadores aislados solo después de validar documentación, permisos, costo y una prueba reproducible.

## 8. Formularios y estado cliente
React Hook Form + Zod se usarán si se valida compatibilidad y aportan valor. Zustand solo cuando el estado compartido del cliente lo justifique; no incorporarlo por defecto.

## 9. Despliegue y restricciones
Desarrollo local como entorno principal y Vercel Hobby para uso personal/no comercial, sujeto a sus condiciones vigentes. Si el uso pasa a comercial o multiusuario, reevaluar hosting y costos antes de habilitarlo. No introducir Firebase como backend, colas distribuidas, microservicios ni servicios pagos sin justificación y aprobación.

## 10. Decisiones aprobadas
- Route Handlers como interfaz HTTP.
- Navegación lateral (sidebar) como patrón principal de la interfaz.
- Modalidades múltiples por agente mediante entidades Integration.
- El contexto que se incluya en paquetes externos debe ser confirmado por el propietario.
- Rutas internas en inglés; interfaz en español.
- Los criterios de aceptación son obligatorios antes de preparar una tarea.
- Límites iniciales de archivos: 10 MB y lista cerrada de tipos MIME/extensiones validada en servidor.
- Driver neon-serverless aprobado como dirección, condicionado a pruebas reales.
