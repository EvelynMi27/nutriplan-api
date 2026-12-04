# NutriPlan API

API REST en **NestJS** con **TypeORM** y el driver **oracledb** (modo thin) que se conecta a la Autonomous Database de Oracle del proyecto por **VPN + wallet (mTLS)**.

## Requisitos

- Node.js 20.6 o superior
- Acceso a la VPN de la asignatura
- La wallet de la base de datos (zip descargado de Oracle Cloud)
- No se necesita Oracle Instant Client: `oracledb` trabaja en modo thin

## Instalación y ejecución

1. **Conéctate a la VPN** de la asignatura. Sin VPN la base no responde.
2. **Descomprime la wallet** en una carpeta local fuera del repositorio, por ejemplo `C:\oracle\wallets\Wallet_MIBD`.
3. **Crea el archivo `.env`** a partir de `.env.example`:

   ```powershell
   Copy-Item .env.example .env
   ```

   | Variable | Qué poner |
   |---|---|
   | `DB_USER` / `DB_PASSWORD` | Usuario y contraseña de la base |
   | `DB_CONNECT_STRING` | Alias del `tnsnames.ora` de la wallet (por ejemplo `mibd_high`) |
   | `TNS_ADMIN` | Ruta de la carpeta donde descomprimiste la wallet |
   | `WALLET_PASSWORD` | Contraseña que pusiste al descargar la wallet |
   | `PORT` | Puerto de la API (3000 por defecto) |

4. **Crea las tablas y los datos de ejemplo** ejecutando [`database/nutriplan.sql`](database/nutriplan.sql) en la base (SQL Developer, SQL Developer Web o SQLcl). Si los datos se cargaron con el `ID` escrito a mano, ejecuta también [`database/fix-identity.sql`](database/fix-identity.sql); si no, los `POST` fallan con `ORA-00001` porque el contador IDENTITY se queda atrás.
5. **Instala las dependencias:**

   ```powershell
   npm install
   ```

6. **Prueba la conexión** (opcional):

   ```powershell
   npm run test:db
   ```

7. **Levanta la API en modo desarrollo:**

   ```powershell
   npm run start:dev
   ```

   La API queda en `http://localhost:3000`.

> El `.env` real y la wallet **nunca** se suben al repositorio (`.env` está en `.gitignore`).

## Configuración de la conexión

La conexión está en [`src/app.module.ts`](src/app.module.ts):

- `type: 'oracle'` con `connectString` = alias del tnsnames
- `extra.configDir` y `extra.walletLocation` = `TNS_ADMIN`
- `synchronize: false`: las tablas ya existen y **no** se generan desde el código
- `autoLoadEntities: true`: cada módulo registra sus entidades con `TypeOrmModule.forFeature()`

Las entidades usan los nombres exactos de tablas y columnas (en mayúsculas, como los guarda Oracle) y la llave primaria se declara con `@PrimaryGeneratedColumn('identity')`.

## Endpoints

Cada recurso tiene su CRUD completo: listar (`GET /recurso`), consultar por id (`GET /recurso/:id`), crear (`POST`), actualizar (`PATCH /recurso/:id`) y eliminar (`DELETE /recurso/:id`).

| Recurso | Ruta | Tabla |
|---|---|---|
| Usuarios | `/usuarios` | `USUARIOS` |
| Roles | `/roles` | `ROL` |
| Roles de usuario | `/usr-rol` | `USR_ROL` |
| Consultorios | `/consultorios` | `CONSULTORIO` |
| Nutriólogos | `/nutriologos` | `NUTRIOLOGO` |
| Pacientes | `/pacientes` | `PACIENTE` |
| Tipos de plan | `/tipo-plan` | `TIPO` |
| Restricciones | `/restricciones` | `RESTRICCION` |
| Restricciones por tipo de plan | `/tpo-rest` | `TPO_REST` |
| Categorías de alimento | `/cat-alimento` | `CAT_ALIMENTO` |
| Alimentos | `/alimentos` | `ALIMENTOS` |
| Planes | `/planes` | `PLANES` |
| Alimentos del plan | `/plan-ali` | `PLAN_ALI` |
| Consultas | `/consultas` | `CONSULTAS` |
| Seguimiento | `/seguimientos` | `SEGUIMIENTO` |

En las tablas con columna `STATUS`, `DELETE` hace una baja lógica (`STATUS = 'X'`) y los listados solo muestran registros activos (`'O'`). `TIPO`, `ROL`, `CAT_ALIMENTO`, `USR_ROL`, `TPO_REST` y `PLAN_ALI` no tienen `STATUS`, así que su borrado es físico; si el registro está en uso responde `409`. En `USR_ROL` y `TPO_REST`, repetir un par ya asignado responde `409` y mandar un id que no existe responde `400`.

## Peticiones con INNER JOIN

Están en la capa de services y usan `createQueryBuilder().innerJoinAndSelect()`:

| Endpoint | Service | Tablas combinadas |
|---|---|---|
| `GET /planes`, `/planes/paciente/:idPa`, `/planes/nutriologo/:idNu` | `PlanesService` | `PLANES` ⋈ `PACIENTE` ⋈ `NUTRIOLOGO` ⋈ `TIPO` |
| `GET /consultas`, `/consultas/paciente/:idPa`, `/consultas/nutriologo/:idNu` | `ConsultasService` | `CONSULTAS` ⋈ `PACIENTE` ⋈ `NUTRIOLOGO` |
| `GET /pacientes`, `/pacientes/:id` | `PacienteService` | `PACIENTE` ⋈ `USUARIOS` |
| `GET /plan-ali`, `/plan-ali/plan/:idPlan` | `PlanAliService` | `PLAN_ALI` ⋈ `PLANES` ⋈ `ALIMENTOS` |
| `GET /seguimientos`, `/seguimientos/:id` | `SeguimientoService` | `SEGUIMIENTO` ⋈ `PLANES` |
| `GET /usr-rol`, `/usr-rol/usuario/:idUsr`, `/usr-rol/rol/:idRol`, `/usr-rol/:id` | `UsrRolService` | `USR_ROL` ⋈ `USUARIOS` ⋈ `ROL` |
| `GET /tpo-rest`, `/tpo-rest/tipo/:idTipo`, `/tpo-rest/restriccion/:idRes`, `/tpo-rest/:id` | `TpoRestService` | `TPO_REST` ⋈ `RESTRICCION` ⋈ `TIPO` |

## Mappers (entidad → DTO)

Cada módulo tiene un `*.mapper.ts` que convierte la entidad en el objeto de respuesta. La API nunca devuelve la contraseña (`PASSW`) ni las columnas de auditoría (`USR_CREA`, `FE_CREA`, `USR_MOD`, `FE_MOD`, `STATUS`). Las relaciones se resumen con `toResumen()` ([`src/common/resumen.mapper.ts`](src/common/resumen.mapper.ts)), que usa una lista blanca de campos.

## Pruebas

```powershell
npm test
```

Las pruebas (Vitest) están junto a cada service como `*.service.spec.ts`. Cubren cada petición con INNER JOIN con un caso de éxito y uno de error, y verifican que la respuesta no incluya columnas internas. No necesitan conexión a la base: el repositorio de TypeORM se reemplaza por un mock.

## Estructura

```
src/
├─ app.module.ts          ← conexión TypeORM (oracle + wallet)
├─ base.entity.ts         ← columnas de auditoría compartidas
├─ common/                ← mapper de resumen y utilidades de prueba
└─ <recurso>/
   ├─ entities/           ← entidad TypeORM
   ├─ dto/                ← DTOs de entrada y de respuesta
   ├─ <recurso>.controller.ts
   ├─ <recurso>.service.ts
   ├─ <recurso>.mapper.ts
   └─ <recurso>.service.spec.ts
database/nutriplan.sql    ← creación de tablas y datos de ejemplo
test-db.js                ← prueba rápida de conexión (npm run test:db)
```
