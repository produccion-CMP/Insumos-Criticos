# Insumos Críticos – Planta Cevil

Aplicación web para controlar el stock y el consumo de **Tarimas, Stretch, Gasoil y Cal** de Cerámica Marcos Paz – Planta Cevil.

- **Frontend:** `index.html`, `styles.css`, `datos.js` (lectura, cálculos y KPI), `app.js` (interfaz), `config.js` e `img/logo-cmp.png`. Se publica en GitHub Pages. Usa el mismo sistema visual que Control de Tierra y Cronograma de Producción, con colores propios de cada insumo (madera para tarimas, film celeste para stretch, ámbar para gasoil, piedra caliza para cal): tipografía Plus Jakarta Sans, acento naranja, tema claro y oscuro, navegación inferior en el celular, ilustraciones de nivel de stock por insumo y emojis.
- **Backend:** `apps-script/Code.gs`. Es una aplicación web de Google Apps Script que lee y escribe las planillas existentes, sin migrar datos:
  - **Stock Insumos Criticos CEVIL** (`1_K4PKO4AyTwxDi5Wd0q01Zyl8ygfVwreZC3lxRXymb0`): tarimas, stretch, cal, necesidades y proveedores.
  - **Combustible CMP** (`1sTkNFSECHyJgY_-ZwaqZDWCF35-tUOajcSL1JFUINzU`): gasoil (DetalleCevil, Control_Diaro y Cargas_y_Ajustes).

## Funciones

| Pestaña | Contenido |
|---|---|
| Inicio | Tarjeta por insumo con stock, cobertura, curva de 60 días (al pasar el puntero muestra fecha y stock), consumo e ingresos promedio por semana (últimas 12 semanas). Cobertura contra SS/PP, últimos 30 días contra los 30 previos y alertas |
| Tarimas / Stretch / Gasoil / Cal | KPI por período (histórico, últimos 365 días, año en curso contra el mismo tramo del año anterior, último trimestre cerrado contra el mismo trimestre del año anterior y el trimestre previo), evolución del stock con SS y PP, consumo mensual y análisis propio de cada insumo |
| Informes | Informe A4 (o PDF) **General** o de **cada insumo**, con vista previa. Períodos: últimos 30 días, último trimestre cerrado, año en curso, últimos 365 días e histórico. También se imprime desde el botón «🖨️» de Inicio y de cada insumo (usa el período elegido en esa pantalla) |
| Movimientos | Historial filtrable (requiere sesión). Anular registros solo con rol administrador |
| Administración | Ingreso eligiendo el usuario de una lista. Operador: Registrar y Mi cuenta. Responsable de Compras: Mi cuenta. Administrador: además Reposición, Usuarios y Conexión |

En cada insumo se muestran pocos registros (6 movimientos, 5 proveedores, 3 unidades por departamento, 5 controles y 4 inventarios) y el botón **Ver todos** abre el listado completo en una ventana.

### Ayuda en pantalla

Cada tarjeta con KPI tiene un botón **?**: al pasar el puntero (o tocarlo) explica cómo se calcula el valor. El botón **Ayuda** (abajo a la derecha) activa el modo ayuda: al pasar el puntero por cualquier indicador muestra su explicación. El botón **❓ Glosario** (Inicio, cada insumo e Informes) lista todas las abreviaturas: SS, PP, P90, CV, L/h, km/L, etc. Los informes impresos incluyen al final las abreviaturas que usan.

### Usuarios y permisos

| Rol | Puede |
|---|---|
| Sin sesión | Inicio e insumos (sin ajustes ni inventarios) |
| Operador | Informes y movimientos; registrar movimientos, controles y cargas; cambiar su clave. Ajustes e inventarios solo si el admin lo autoriza |
| Responsable de Compras | Informes, movimientos, ajustes por control físico e inventario físico contra sistema. No registra ni modifica |
| Administrador | Todo: anular registros, parámetros de reposición, usuarios, conexión. Siempre ve ajustes e inventarios |

- Los usuarios se guardan en la hoja **UsuariosApp** (se crea sola). Las claves se guardan como hash SHA-256 con sal; las columnas de hash y sal quedan ocultas.
- **Ajustes e inventarios físicos vs. sistema** (controles de las 6:00 y hojas de inventario): el servidor solo los envía a administradores y a operadores con «Ver inventarios» activado. El permiso se revisa en cada consulta, así que quitarlo tiene efecto inmediato. Quien tenga acceso directo a la planilla igual puede ver esas hojas: restringí la planilla en Drive si hace falta.
- Un usuario desactivado no puede ingresar y su sesión abierta deja de funcionar.

### KPI por insumo

- **Todos:** consumo diario promedio (días calendario), consumo por día operativo, consumo total, P90 y pico diario, ingresos, entregas y promedio por entrega, stock promedio y mínimo, cobertura promedio, rotación, días bajo stock de seguridad.
- **Tarimas:** descarte (unidades y % de lo usado), diferencia entre inventario físico y sistema, ingresos por proveedor.
- **Stretch:** gramos de stretch por pallet, bobinas por día, kg por bobina recibida, diferencia entre inventario y sistema, ingresos por proveedor.
- **Gasoil:** comparativa de períodos, consumo por departamento y por unidad (L/día, L/día activo, días entre cargas, L/h o km/L estimados, variación), despachos y litros por despacho, unidades con consumo y concentración en 3 unidades, cargas de cisterna.
- **Cal:** consumo diario y del turno 1, ingresos.
- **Todos:** stock promedio junto con la cobertura promedio; ajustes por control físico para usuarios autorizados.

### Criterios

- **Consumo medio** (para SS, PP y cobertura): mediana de los días con consumo de los últimos 120 días para tarimas y stretch; promedio por día calendario de los últimos 21 días para cal y de los últimos 90 días para gasoil.
- **Cal:** StockDiarioCAL (fila 2 en adelante; consumo en E, control físico 6:00 en G, ajuste en J = G − I, stock en K) y MovimientosCal (ingresos). Los períodos sin datos de cal muestran «—» en lugar de cero.
- **SS** = días SS × consumo medio; **PP** = días PP × consumo medio. Si un insumo no tiene fila en «Necesidades», se usan valores por defecto: 3 y 7 días para gasoil y cal.
- **Stock de gasoil:** stock disponible de Control_Diaro, que descuenta la reserva de 1.100 L.
- **Períodos:** se calculan hasta el último día completo (ayer).

## Puesta en marcha

### 1. Backend (Apps Script)

1. Con una cuenta que tenga **permiso de edición en ambas planillas**, entrá a <https://script.google.com> y creá un proyecto nuevo: «Insumos Críticos – API».
2. Pegá el contenido de `apps-script/Code.gs`.
3. En *Configuración del proyecto*, marcá «Mostrar el archivo de manifiesto appsscript.json» y reemplazalo por `apps-script/appsscript.json`.
4. En *Configuración del proyecto → Propiedades de la secuencia de comandos* agregá:
   - `ADMIN_KEY`: **obligatoria**. Clave maestra que solo sirve para crear al **primer administrador**: mientras «UsuariosApp» esté vacía, el primer ingreso con cualquier usuario (ej. `ezequiel`) y esta clave crea ese usuario como administrador. Después se ingresa con usuario y clave propios y la clave maestra deja de servir. La sesión dura 8 horas y cada cambio queda en LogApp con el usuario.
   - `API_KEY`: opcional. Si la cargás, también hace falta para leer los datos.
5. Ejecutá una vez la función `doGet` desde el editor para autorizar el acceso a las planillas.
6. Elegí *Implementar → Nueva implementación → Aplicación web*:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
7. Copiá la URL que termina en `/exec`.

Cada vez que cambies `Code.gs`, hacé *Implementar → Administrar implementaciones → Editar → Nueva versión* para conservar la misma URL.

### 2. Frontend (GitHub Pages)

1. En el repositorio `produccion-CMP/Insumos-Criticos` subí `index.html`, `styles.css`, `datos.js`, `app.js`, `config.js`, `README.md` y la carpeta `img/`. **No subas datos ni claves.**
2. **Rendimiento (v6):** en el editor de Apps Script elegí la función `instalar` y tocá **Ejecutar** una vez (pide autorizar «ejecutar en segundo plano»). Crea un activador que cada 5 minutos relee las planillas y guarda los datos comprimidos en caché; la app los sirve desde ahí en menos de 2 s. Cada registro hecho desde la app actualiza la caché al instante y el botón ⟳ fuerza una relectura.
3. Si venías de una versión anterior: reemplazá `Code.gs`, publicá una **nueva versión** de la implementación y entrá con usuario + `ADMIN_KEY` para crear el primer administrador.
4. En `config.js` (obligatorio para que cualquier navegador, incluso en modo incógnito, entre ya conectado) completá `SCRIPT_URL` con la URL `/exec`. Si definiste la propiedad `API_KEY`, copiala también en `API_KEY` de `config.js`: el repositorio es público, así que esa clave solo filtra accesos casuales. La protección real son los usuarios y roles (escrituras, inventarios y ajustes).
5. En *Settings → Pages*, elegí *Deploy from a branch*, rama `main` y carpeta `/ (root)`.

## Qué escribe la aplicación en las planillas

| Operación | Hoja | Columnas |
|---|---|---|
| Ingreso, envío de tarimas | MovimientosTarimas | Fecha, Cantidad, Proveedor («Envío» en envíos), fórmula Balance, Remito, Obs. |
| Descarte de tarimas | DescarteTarimas | Fecha, Cantidad, Proveedor, Obs. |
| Ingreso, envío de stretch | MovimientosStretch | Fecha, Kg, Bobinas (o fórmula kg/15), fórmulas Kg/Bob y Balance, Proveedor, Remito, Obs. |
| Consumo de stretch | StockDiarioStretch | Columna H de la fila de la fecha. Si ya tiene valor, pide confirmación. |
| Ingreso de cal | MovimientosCal | Fecha, Bolsas, fórmula Balance, Obs. (proveedor y remito) |
| Control físico 6:00 | StockDiarioTarimas (I), StockDiarioStretch (L, bobinas), StockDiarioCAL (G) | Celda de la fila de la fecha |
| Inventario físico | 🪵InventarioVsSistema, 🔄️StretchInventarioVsSistema | Fecha, Inventario físico y fórmulas copiadas de la fila anterior |
| Carga de cisterna, medición de sonda | Cargas_y_Ajustes (Combustible CMP) | Fecha, Hora, Tipo, Valor, fórmula Litros disponibles, Observaciones |
| Parámetros | Necesidades | Días SS (B) y días PP (D). Agrega la fila del insumo si no existe. |
| Usuarios | UsuariosApp (se crea sola) | Usuario, Nombre, Rol, VerInventario, Activo, hash y sal de la clave, Creado, Último ingreso |
| Todas | LogApp (se crea sola) | Fecha y hora, usuario, acción y detalle (sin claves ni tokens) |

Las columnas calculadas de las hojas `StockDiario*` (ingresos, envíos, consumos importados del Informe de Producción y stock) no se tocan: siguen funcionando con sus fórmulas.


## Rendimiento y caché (v6)

| Qué | Cómo |
|---|---|
| Lectura de datos | El servidor arma los datos una vez, los comprime (gzip) y los guarda en la caché del script por partes. Cada consulta los devuelve sin abrir las planillas. Hay dos versiones: pública y con inventarios/ajustes |
| Renovación | Activador `precalentar` cada 5 minutos, después de cada registro desde la app y con ⟳ (relectura forzada) |
| Usuarios | Lista en caché (se invalida al crear, editar o cambiar clave). La lista viaja con los datos, así que el selector de usuario aparece al instante |
| Inicio de sesión | Sin bloqueo ni escrituras en la planilla: el «último ingreso» y el registro en LogApp se guardan en cola y se vuelcan en el activador |
| Conexión | `config.js` tiene prioridad sobre lo guardado en cada navegador |

## Filtro de rango de fechas (v7)

- Por defecto todas las vistas muestran los **últimos 7 días**.
- El filtro aparece en el detalle de cada insumo (pestaña «Rango»), en Informes y en Movimientos.
- Opciones rápidas: 7, 14, 30 y 90 días, mes en curso y todo el historial; o fechas «Desde» y «Hasta» a elección.
- La elección se recuerda en cada navegador. Los indicadores se comparan contra el período inmediato anterior de igual duración.

## Reposición estadística (v8, solo Administrador)

En Administración › Reposición, por insumo: consumo medio, σ diaria, lead time normal y máximo, nivel de servicio y ciclo de pedido.

- z = inversa de la normal del nivel de servicio
- SS = z · σ · √LT + consumo · (LT máx − LT)
- PP = consumo · LT + SS
- Nivel máximo = PP + consumo · ciclo
- Pedir = nivel máximo − stock actual (mínimo 0)

«Guardar parámetros» escribe en la hoja Necesidades, columnas I a L (encabezados automáticos). «Aplicar a SS y PP» copia el teórico a los días vigentes, que se guardan aparte. Requiere volver a publicar Code.gs.

## Roles, avisos y stock máximo (v9)

- **Lectores (sin sesión):** ven Inicio y los insumos. No ven Informes ni Movimientos, y no tienen botones de impresión o descarga.
- **Con usuario y clave:** Informes (imprimir o guardar como PDF) y Movimientos.
- **Supervisor (nuevo):** Informes, Movimientos y la sección Administración › Avisar, para informar problemas, faltantes, urgencias u observaciones. Solo el administrador las ve.
- **Administrador:** Administración › Avisos (pendientes, resueltos, marcar como resuelto) y Reposición con **stock máximo** editable por insumo (vacío = teórico).
- Hoja nueva «AvisosApp» (se crea sola). Stock máximo en Necesidades, columna M. Hay que volver a publicar Code.gs.

## v10

- El dibujo de Inicio usa el stock máximo definido como 100 % (si no hay, la referencia anterior).
- Pedido redondeado: unidad de pedido y múltiplo por insumo (Necesidades, columnas N y O). Por defecto: tarimas de a 10 u, stretch por pallet de 69 bobinas, gasoil de a 5.000 L, cal por pallet de 75 bolsas.
- Informe de stretch: sección 6 «Consumo de stretch por pallet» (promedio, mediana, σ, rango y tabla y gráfico mensual).
- Cantidades negativas con proveedor = devolución, en tarimas, stretch y cal. La tabla de proveedores separa Ingresado, Devuelto y Neto.

## v11

- **Ingresos netos:** cada devolución se descuenta del último ingreso anterior (del mismo proveedor si existe). El neto nunca supera lo recibido ni queda negativo.
- **Reposición** en 5 pasos por insumo: situación actual, abastecimiento, política de pedido (hasta stock máximo o cantidad fija), resultado (teórico vs. vigente) y valores vigentes. Las cantidades se ven y cargan en días o en cualquier unidad del insumo. Necesidades, columnas P y Q: tipo de pedido y cantidad fija.
- **Mails automáticos** (Administración › Mails): resumen semanal (día y hora), alertas de punto de pedido y de stock de seguridad (días, hora, repetición y horizonte), destinatarios con selección por tipo de mail y envío de prueba.
- Archivos de Apps Script: `Code.gs`, `Modelo.gs` (generado desde datos.js con `python3 tools/build_modelo.py datos.js apps-script/Modelo.gs`), `Mails.gs` y `appsscript.json`, que ahora incluye el permiso para enviar mails.
- Después de publicar, ejecutar `instalar` una vez: crea el activador horario de mails.

## v12

- `autorizarMails()` en Code.gs: ejecutarla una vez desde el editor para otorgar el permiso de envío de mails. Después, publicar una nueva versión de la implementación.
- MovimientosCal: A Fecha, B Cantidad, C Proveedor, D Obs.
- Se quitaron «Consumo turno 1» (cal) y «Ajuste por controles 6:00» (informe). «Top 3 unidades» pasa a llamarse «Concentración: 3 unidades principales».
- Modo Ayuda: también explica las columnas de las tablas y las filas de la comparativa.
- Administración › Indicadores: elegir qué KPI, gráficos y tablas se muestran en Inicio y en cada insumo (pantalla e informe). Se guarda en la propiedad UI_CFG.
- Administración › Roles: permisos por rol (registrar, inventarios y ajustes, informes, movimientos, avisos) y roles nuevos. Se guarda en la propiedad ROLES_CFG. Administrador fijo.

## v14 · Alerta previa al fin de semana

- En los días elegidos (por defecto miércoles y jueves), proyecta el consumo desde el último dato hasta el próximo día de compra (lunes, o el siguiente día hábil si hay feriados cargados).
- Usa el consumo medio y la variabilidad de cada día de la semana de las últimas 12 semanas. Avisa si el stock llegaría al punto de pedido antes de poder comprar, con el nivel de servicio del insumo.
- El mail trae: próximo día de compra, consumo proyectado, stock esperado y en el peor caso, fecha estimada de llegada al PP, probabilidad y cantidad sugerida a pedir.
- Configuración en Administración › Mails: activar, días, hora, repetir o no en la misma semana, feriados sin compras y columna «Previa finde» por destinatario. También se refleja en las alertas de Inicio de miércoles a viernes.
- Archivos: Mails.gs, Modelo.gs (regenerado), Code.gs, datos.js, app.js.

## v15 · Inventarios y pedidos Finnegans

- **Inventarios** (menú derecho, usuarios con permiso «Inventarios y controles»): sección propia para registrar conteos físicos de tarimas, stretch y cal a cualquier hora. El stock del sistema se estima a esa hora:
  - Día productivo = T1 (22–06) + T2 (06–14) + T3 (14–22). Un conteo después de las 22 corresponde al día siguiente.
  - Sistema = stock al inicio del día + ingresos − envíos (si ya estaban en el depósito) − consumo de los turnos terminados − consumo del turno en curso × avance − descarte proporcional.
  - Consumo por turno: T1 real (columna ConsumoT1) y el resto repartido entre T2 y T3. Si se informa el consumo del turno en curso, se usa ese valor. Si el día no tiene consumo cargado, se estima con el perfil del día de la semana y se recalcula solo cuando se carga.
  - Un conteo a las 06:00 puede cargarse además en la columna «ControlFisico 6:00» de la planilla de stock, que genera el ajuste como antes.
  - Hoja nueva **ControlesFisicos** (se crea sola), con snapshot del sistema estimado, diferencia, método y responsable. Historial unificado con los controles 6:00 y los inventarios anteriores. Indicadores: último control, sesgo, error medio y cantidad de controles.
  - Los cuadros de inventario salieron de las páginas de cada insumo; Registrar ya no ofrece control 6:00 ni inventario.
- **Pedidos Finnegans** (Administración › Pedidos, permiso «Pedidos Finnegans»): insumo, fecha de carga en Finnegans, Nº de pedido (4 o 5 dígitos, sin repetir), cantidad, proveedor y observación; estados Pendiente, Recibido y Anulado. Hoja nueva **PedidosFinnegans**.
  - Se muestran en cada insumo, en las alertas de Inicio y en Reposición.
  - Mails: las alertas PP y SS indican el pedido en curso y no se repiten mientras haya un pedido pendiente; la alerta previa al fin de semana omite los insumos con pedido pendiente.
- Archivo nuevo de Apps Script: `Inventario.gs`. Actualizados: Code.gs, Mails.gs, Modelo.gs.

## v16 · Recepciones por pedido y lead time

- **Gráficos de stock** (pantalla e informe): línea vertical naranja con el Nº en el día en que se cargó cada pedido y triángulo verde en cada recepción asignada.
- **Recepciones parciales**: al registrar un ingreso (tarimas, stretch, cal, gasoil) se elige el pedido. Por defecto, el abierto más antiguo de ese insumo; se puede cambiar o dejar «sin pedido». Desde Pedidos: «📥 Recepción» abre el ingreso con el pedido elegido y «🔗 Vincular» asigna ingresos ya cargados (desde una semana antes del pedido).
  - Hoja nueva **RecepcionesPedidos** (pedido, fecha, cantidad, movimiento de origen). PedidosFinnegans suma: Período (mes del pedido), Entrega esperada y Cantidad base.
  - Estado automático: Pendiente → Parcial → Recibido cuando se completa la cantidad. «Cerrar» termina un pedido con saldo; «Reabrir» lo vuelve a abrir. Desvincular una recepción no borra el ingreso del stock.
  - Un ingreso de enero puede asignarse a un pedido de diciembre y al revés.
- **Posición de inventario** = stock + saldo de pedidos abiertos. «Pedir» (Reposición, alerta PP por mail, alertas de Inicio) compara la posición con el punto de pedido: si el saldo cubre, no pide de nuevo. La alerta de stock de seguridad sigue usando el stock físico. La alerta previa al fin de semana con pedido abierto sugiere coordinar una entrega.
- **Desempeño de abastecimiento** (Administración › Pedidos): lead time a la 1ª entrega (media, σ, P90, máximo), lead time completo, entregas por pedido, tamaño medio de entrega, días entre entregas y % de ingresos vinculados. En Reposición, «Usar observado» carga el lead time medido (normal = media, máximo = P90).

## v17 · Novedades de pedidos, Responsable de Insumos y correos de usuarios

- Cuadro emergente («Ver todos», «Vincular», novedades): hasta 1100 px de ancho, con desplazamiento interno; en el celular ocupa toda la pantalla.
- **Correo por usuario**: columna J «Email» en UsuariosApp, editable en Usuarios y en Mi cuenta.
- **Novedades de pedidos**: si un insumo con pedido abierto llega a N días del stock de seguridad, se envía un mail a los roles elegidos (por defecto Responsable de Compras) con el botón «Responder en la app» (`#/novedad/<id>`). La respuesta (texto y nueva entrega estimada opcional) se guarda en la hoja **NovedadesPedidos** y se reenvía a los roles elegidos (admin, supervisor, operador u otros). No se vuelve a pedir si hubo una novedad en los últimos N días. Se ve en Pedidos (💬 Novedad) y en las alertas de Inicio.
- **Rol «Responsable de Insumos»** (permiso nuevo «Solo cargar control físico»): solo ve la pantalla **Control físico** (sin stock, gráficos ni comparaciones) y Mi cuenta. El servidor no le devuelve inventarios ni el sistema estimado.
- **Recordatorio de control físico**: mail los días y la hora elegidos, con los insumos a contar y los roles destinatarios. Omite los insumos ya contados ese día. La pantalla de carga muestra los días de control y «Hoy toca».
- Mails › Enviar prueba: suma «Pedido de novedades» y «Recordatorio de control físico».

## v18 · Plan de producción, datos ordenados, sin conexión y copias

- **Pronóstico con el plan de producción**: lee la hoja Necesidades del Cronograma de Producción (pallets por mes y ladrillo). Consumo diario = pallets del mes × cumplimiento histórico (consumo real de tarimas ÷ pallets planificados, en meses cerrados) × consumo por pallet de los últimos 90 días × peso del día de la semana. Tarjeta nueva en cada insumo (stock proyectado a 45 días, fecha de llegada a PP y SS). En Reposición, «Base de consumo»: histórico o plan (Necesidades, columna R); con «plan», SS, PP, cobertura, semáforo y mails usan el consumo pronosticado.
- **Administración › Datos** (admin):
  - Copia de seguridad en Drive: semanal (día y hora), conserva N copias y archiva el log de más de 180 días. Botón «Hacer copia ahora».
  - Fuente única de controles: migra los controles 6:00 y los inventarios anteriores a ControlesFisicos, sin duplicar.
  - Corrección de la fórmula «Sist (6:00)» de tarimas y cal (stock inicial − T1), con vista previa del efecto en el stock, confirmación y copia previa automática.
  - Unificación de nombres de proveedor; informe de posibles duplicados y fechas inválidas; orden de hojas (encabezados fijos; las hojas de inventario anteriores se ocultan después de migrar).
- **Ingresos**: el campo «Pedido» se filtra por el proveedor elegido.
- **Vincular varios**: una lista de todos los ingresos sin asignar, con el pedido sugerido (mismo proveedor, el más antiguo con saldo) y filtro por proveedor. Las elecciones se conservan al cerrar la ventana y se guardan todas juntas con un clic. El vínculo de un pedido también permite marcar varios ingresos.
- **Sin conexión**: los registros (ingresos, consumos, controles) se guardan en el dispositivo si no hay señal y se envían solos al volver (aviso «⏳ N sin enviar», con reintento y descarte). Cada registro lleva un código único, así que no se duplica. `sw.js` permite abrir la app sin señal con los últimos datos.
- Archivos de Apps Script: nuevo `Mantenimiento.gs`; actualizados Code.gs, Mails.gs, Inventario.gs, Modelo.gs y appsscript.json (permiso de Drive). Web: app.js, datos.js, styles.css y **sw.js** (nuevo).

## v19 · Reparto de recepciones e informe comparativo

- **Una recepción, varios pedidos**: si la entrega supera el saldo del pedido elegido, el excedente pasa al siguiente pedido abierto del mismo proveedor (el más antiguo, cargado en Finnegans hasta 3 días después de la recepción). Lo que sobra queda libre para vincularlo después. Ejemplo: 1.400 tarimas con saldo 400 → 400 al pedido viejo (se completa) y 1.000 al siguiente. Se puede desactivar con el interruptor «pasar el excedente al siguiente pedido». Vista previa en Registrar y en Vincular. RecepcionesPedidos admite varias filas por ingreso; la suma nunca supera la cantidad del ingreso. «Ingresos vinculados» se mide en cantidad.
- **Informes › Comparativo**: compara semanas (ISO, lunes a domingo), meses, trimestres o semestres. Rango desde/hasta, períodos sueltos y botón «mismo período del año anterior». Alcance general o por insumo. Resumen de consumo diario por insumo y, por insumo, gráfico y tabla con consumo, ingresos, stock promedio y al cierre, cobertura, días bajo SS, descarte, g/pallet y despachos. Variación contra la columna anterior (si son consecutivas) y del último contra el primero (sin períodos parciales). Imprimible en A4 (máximo 13 columnas).
- Archivos: Inventario.gs, Mantenimiento.gs, Modelo.gs; app.js, datos.js, styles.css, sw.js.
