# 🧠 FocusFlow - Sistema de Inteligencia de Productividad

## 🎯 Propósito del Proyecto
FocusFlow es un motor de priorización basado en el concepto de "Cognitive ROI" (Retorno de Inversión Cognitiva). El sistema decide qué tareas debe realizar el usuario para maximizar su flujo de trabajo, priorizando tareas de alto impacto y bajo esfuerzo.

---

## 🛠️ Stack Tecnológico
* **Runtime:** Node.js + Express + TypeScript.
* **Base de Datos:** PostgreSQL + Prisma ORM.
* **Seguridad:** JWT (Stateless) con Herencia de Interfaces (`IAuthRequest`).
* **Validación:** Zod Schemas.

---

## ⚖️ Algoritmo de Priorización (FocusScore)

La prioridad no es estática; se calcula dinámicamente mediante la siguiente fórmula:

$$P = \frac{(I \times 0.7) + (U \times 0.3)}{E}$$

### 1. Variables de la Ecuación

| Variable | Nombre | Escala | Origen | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| **I** | Importancia | 1 - 4 | Usuario | 4: Urgente, 3: Importante, 2: Necesario, 1: Puede esperar. |
| **U** | Urgencia | 1 - 4 | Backend | Calculado según `dueDate` (4: <12h, 3: <48h, 2: <1 semana, 1: >1 semana). |
| **E** | Esfuerzo | 1 - 5 | Usuario | 1: Micro (<15m), 3: Medio (1-3h), 5: Épico (+6h). Default: 3. |



---

## ✅ Requerimientos Funcionales (Backend)

### 🔑 Autenticación y Seguridad
* **Casting de Tipos:** Se DEBE usar `req as IAuthRequest` para acceder a `req.user` de forma segura.
* **Inyección por Referencia:** El Middleware de Auth es el único responsable de inyectar la identidad del usuario.
* **Aislamiento:** Las consultas a Prisma siempre deben filtrar por `userId` obtenido del JWT.

### 📝 Gestión de Tareas
* **Cálculo al Vuelo:** El `FocusScore` se calcula en el Service al consultar las tareas, no se almacena (para mantener la urgencia actualizada en tiempo real).
* **Ordenamiento:** Las tareas se entregan ordenadas de mayor a menor `FocusScore`.
* **Campo Nuevo:** Se debe agregar `effort` (Int) al modelo `Task` en Prisma.

---

## ❌ Restricciones de Diseño
* **No Body-Auth:** Prohibido recibir `userId` en el cuerpo de los JSON.
* **No Data-Leaking:** Nunca retornar campos como `password_hash` o `deletedAt`.
* **No Hardcoding:** Los pesos de la fórmula (0.7 y 0.3) deben ser constantes configurables en el servicio.

---

## 🚀 Próximos Pasos Técnicos
1.  **DB:** Agregar `effort: Int @default(3)` al `schema.prisma`.
2.  **Migration:** `npx prisma migrate dev --name add_effort_to_tasks`.
3.  **Service:** Implementar la función `calculateFocusScore()`.