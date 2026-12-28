# MASTER PROJECT BRIEF — Ecosistema Multi-IA

**Estado:** contexto maestro aprobado para diseño del MVP.  
**Propietario:** administrador individual.  
**Rama de trabajo:** `fase-1`.

## 1. Visión
Aplicación web privada que centraliza proyectos, agentes de IA, tareas, workflows, contexto, resultados y aprobaciones. El objetivo es reducir la recontextualización repetitiva y coordinar trabajo entre herramientas sin asumir que todas ofrecen integración directa.

## 2. Usuario y caso principal
Usuario inicial: propietario/administrador individual. El usuario crea un proyecto, registra su contexto, diseña un flujo por etapas, asigna agentes, prepara instrucciones, ejecuta cada tarea en la plataforma correspondiente, registra resultados y decide si se aprueban para continuar.

## 3. Principios
- Automatización semiautomática e infraestructura híbrida.
- Contexto compartido, con instrucciones particulares por tarea.
- Human-in-the-loop: aprobación humana en puntos de control.
- Adaptadores desacoplados por proveedor.
- Ejecución manual como mecanismo inicial.
- Trazabilidad de instrucciones, ejecuciones, artefactos y decisiones.
- Presupuesto inicial cero; no asumir que los planes gratuitos incluyen API gratuita.
- No simular integraciones automáticas inexistentes.

## 4. Alcance MVP
Incluye:
- Dashboard operativo.
- CRUD de proyectos.
- Catálogo de proveedores/agentes y capacidades.
- Workflows por etapas y dependencias.
- Tareas asignables manualmente.
- Contexto global y específico por tarea.
- Generación de paquetes de instrucciones copiables.
- Registro de respuestas y archivos.
- Estados de ejecución y tarea.
- Aprobación, rechazo y solicitud de cambios.
- Historial auditable.

Fuera del MVP:
- Autonomía total.
- Integración simultánea con todos los proveedores.
- Suscripciones/facturación.
- Multiusuario empresarial.
- Automatización de interfaces cerradas no autorizada.
- Infraestructura distribuida compleja.

## 5. Stack y decisiones confirmadas
- Next.js 16 + TypeScript + App Router.
- API mediante Next.js Route Handlers.
- Tailwind CSS 4.
- Clerk para autenticación.
- Neon PostgreSQL + Drizzle ORM.
- Cloudflare R2 para binarios; Neon conserva metadatos y referencias.
- Vercel conectado a GitHub para despliegue.
- GitHub para control de versiones.
- Motor de orquestación propio.
- Trello opcional, sujeto a aprobación.
- Antigravity opcional y desactivado hasta autorización expresa.

## 6. Estado real de las integraciones
El propietario informó que las conexiones y variables de entorno de Clerk, Neon, Drizzle, Cloudflare y Vercel están configuradas. La revisión inicial del repositorio aún no encontró su implementación en código. No declarar una integración funcional hasta verificarla en el repositorio y mediante pruebas.

## 7. Plataformas IA
- ChatGPT: orquestación central, consolidación y QA.
- Claude: revisión técnica, arquitectura y desarrollo guiado.
- Google Stitch: diseño UI/UX y prototipo.
- Pomelli: marketing, fuera del camino crítico del MVP.
- Google Flow: producto/caso de uso aún por precisar.
- Antigravity: opcional; no activar sin autorización.

## 8. Reglas de colaboración
1. Este documento es la fuente de verdad del producto.
2. Los documentos técnicos complementan este brief; no lo contradicen.
3. Si falta un dato crítico, reportarlo y no inventarlo.
4. Las propuestas externas no son decisiones aprobadas.
5. Registrar supuestos, riesgos, cambios y criterios de aceptación.
6. Compartir con cada IA solo el contexto necesario.
7. No enviar secretos, tokens ni datos sensibles a herramientas externas.
8. El usuario aprueba cambios de alcance, arquitectura, marca, costos y publicación.
