# CreditFlow

Sistema web de gestión de créditos desarrollado como proyecto personal para poner en práctica conocimientos de desarrollo backend, APIs REST, bases de datos y desarrollo frontend.

CreditFlow permite registrar clientes, gestionar solicitudes de crédito, calcular cuotas estimadas y consultar el estado de las operaciones desde una interfaz web.

---

## Descripción

El objetivo del proyecto es representar de forma sencilla el flujo básico de un sistema de gestión crediticia.

La aplicación cuenta con una landing page de presentación y un dashboard desde el cual se pueden administrar clientes y solicitudes.

El backend fue desarrollado con Java y Spring Boot, utilizando PostgreSQL para la persistencia de datos.

---

## Funcionalidades

### Clientes

- Registrar nuevos clientes.
- Consultar clientes almacenados.
- Buscar clientes desde el dashboard.
- Registrar información personal y laboral.
- Asociar solicitudes de crédito a un cliente.

### Créditos

- Crear nuevas solicitudes de crédito.
- Seleccionar un cliente registrado.
- Ingresar monto solicitado.
- Seleccionar plazo.
- Calcular interés.
- Calcular cuota estimada.
- Consultar solicitudes registradas.
- Visualizar el estado de cada solicitud.

### Estados de solicitud

Actualmente el sistema contempla:

- `PENDING`
- `APPROVED`
- `REJECTED`

### Dashboard

El dashboard muestra:

- Cantidad total de clientes.
- Cantidad de solicitudes.
- Créditos aprobados.
- Créditos pendientes.
- Últimos clientes registrados.
- Accesos rápidos a las principales funciones.

---

## Tecnologías utilizadas

### Backend

- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- Maven

### Base de datos

- PostgreSQL

### Frontend

- HTML5
- CSS3
- JavaScript

### Herramientas

- Visual Studio Code
- pgAdmin 4
- Git
- GitHub

---

## Arquitectura

El backend utiliza una estructura por capas:

```text
controller
    ↓
service
    ↓
repository
    ↓
PostgreSQL
```

Las principales áreas del proyecto están organizadas de la siguiente manera:

```text
src/
└── main/
    ├── java/
    │   └── com/
    │       └── axeltorres/
    │           └── creditflow/
    │               ├── customer/
    │               │   ├── controller/
    │               │   ├── entity/
    │               │   ├── repository/
    │               │   └── service/
    │               │
    │               └── credit/
    │                   ├── controller/
    │                   ├── dto/
    │                   ├── entity/
    │                   ├── repository/
    │                   └── service/
    │
    └── resources/
        ├── static/
        │   ├── index.html
        │   ├── styles.css
        │   ├── app.js
        │   ├── dashboard.html
        │   ├── dashboard.css
        │   └── dashboard.js
        │
        └── application.properties
```

---

## API REST

### Clientes

Obtener clientes:

```http
GET /api/customers
```

Crear cliente:

```http
POST /api/customers
```

Ejemplo:

```json
{
  "firstName": "Juan",
  "lastName": "Perez",
  "documentNumber": "40123456",
  "email": "juan.perez@test.com",
  "phone": "3815551234",
  "birthDate": "1995-06-15",
  "employmentStatus": "EMPLOYED",
  "monthlyIncome": 1200000
}
```

---

### Créditos

Obtener solicitudes:

```http
GET /api/credits
```

Crear solicitud:

```http
POST /api/credits
```

Ejemplo:

```json
{
  "customerId": 1,
  "requestedAmount": 800000,
  "termMonths": 12
}
```

Ejemplo de resultado:

```json
{
  "requestedAmount": 800000,
  "termMonths": 12,
  "interestRate": 55.0,
  "estimatedInstallment": 103333.33,
  "status": "PENDING"
}
```

---

## Cálculo de crédito

En la versión actual del proyecto se utiliza una tasa del 55%.

Ejemplo:

```text
Monto solicitado: $800.000
Tasa: 55%
Plazo: 12 meses

Interés:
$800.000 × 55% = $440.000

Total:
$800.000 + $440.000 = $1.240.000

Cuota estimada:
$1.240.000 / 12 = $103.333,33
```

Este cálculo fue implementado con fines demostrativos dentro del proyecto.

---

## Interfaz

CreditFlow cuenta con dos áreas principales.

### Landing Page

Presentación visual del sistema con información sobre:

- Gestión de créditos.
- Clientes.
- Solicitudes.
- Simulación.
- Tecnologías utilizadas.
- Soporte.

### Dashboard

Interfaz para interactuar con los datos reales almacenados mediante la API.

Desde el dashboard se puede navegar entre:

```text
Dashboard
Clientes
Créditos
Nueva solicitud
```

---

## Flujo de la aplicación

```text
Usuario
   ↓
HTML / CSS / JavaScript
   ↓
REST API
   ↓
Spring Boot
   ↓
Spring Data JPA / Hibernate
   ↓
PostgreSQL
```

Por ejemplo, al registrar un cliente:

```text
Formulario web
      ↓
POST /api/customers
      ↓
CustomerController
      ↓
CustomerService
      ↓
CustomerRepository
      ↓
PostgreSQL
```

---

## Cómo ejecutar el proyecto

### 1. Clonar el repositorio

```bash
git clone https://github.com/axeltorres1104-afk/CreditFlow.git
```

Entrar al proyecto:

```bash
cd CreditFlow
```

---

### 2. Configurar PostgreSQL

Crear una base de datos para el proyecto y configurar la conexión en:

```text
src/main/resources/application.properties
```

La configuración debe indicar:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/creditflow_db
spring.datasource.username=postgres
spring.datasource.password=TU_PASSWORD
```

---

### 3. Ejecutar el backend

En Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

En Linux/macOS:

```bash
./mvnw spring-boot:run
```

La API se ejecutará en:

```text
http://localhost:8080
```

---

### 4. Abrir el frontend

La interfaz se encuentra en:

```text
src/main/resources/static/
```

Puede abrirse utilizando un servidor local como Live Server.

Ejemplo:

```text
http://127.0.0.1:5500/
```

El backend debe permanecer ejecutándose para que el dashboard pueda consultar y modificar los datos.

---

## Pruebas

El proyecto puede verificarse mediante:

```powershell
.\mvnw.cmd test
```

También se realizaron pruebas manuales de los endpoints REST y de persistencia en PostgreSQL.

---

## Estado del proyecto

**Primera versión funcional.**

Actualmente se encuentran implementados:

- Backend con Spring Boot.
- Persistencia con PostgreSQL.
- API REST.
- Registro y consulta de clientes.
- Creación y consulta de solicitudes.
- Cálculo de cuotas.
- Estados de crédito.
- Landing page.
- Dashboard.
- Integración frontend/backend.

---

## Próximas mejoras

Algunas mejoras que podrían incorporarse en versiones futuras:

- Autenticación de usuarios.
- Roles y permisos.
- Edición de clientes.
- Eliminación lógica de registros.
- Filtros avanzados de créditos.
- Historial de cambios de estado.
- Validaciones adicionales.
- Manejo global de excepciones.
- Tests unitarios y de integración adicionales.
- Docker.
- Deploy del backend y base de datos.

---

## Autor

**Axel Torres**

Estudiante de la Tecnicatura Universitaria en Programación.

Proyecto desarrollado con fines de aprendizaje y portfolio.

GitHub: [axeltorres1104-afk](https://github.com/axeltorres1104-afk)

---

## Nota

CreditFlow es un proyecto educativo y demostrativo.

No representa un sistema financiero destinado a operar créditos reales ni utiliza información financiera real.
