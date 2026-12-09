# Manifiesto Técnico — ColchoBoard `v3.23.2` (Colchones América)

## 1. Identificación de la Versión Estable
* **Versión de Aplicación:** `v3.23.2`
* **Service Worker (`sw.js`):** Caché `colchoboard-v57` con estrategia *Network-First* y respaldo *Cache-Fallback* para operación offline.
* **Manifiesto Web (`manifest.json`):** PWA instalable (`standalone`) con icono principal `./ColchoBoard_icon_app_8.png?v=3232` y respaldo automático de iconos (`_8` → `_7` → `_6` → `_5` → base).
* **Almacenamiento Local:** IndexedDB (`ColchoBoardDB_v3`, store `datasets`) con persistencia para `main_records`, `share_excel_reports`, `share_custom_logos` y `master_catalog`.

---

## 2. Arquitectura de Archivos
1. **`index.html` (`v3.23.2`):** Aplicación SPA autocontenida con Tailwind CSS (CDN), Chart.js `4.4.3`, SheetJS `0.20.3`, JSZip `3.10.1` y html2canvas `1.4.1`.
2. **`sw.js` (`colchoboard-v57`):** Control de caché offline y actualización inmediata (`skipWaiting()` + `clients.claim()`).
3. **`manifest.json`:** Configuración PWA para dispositivos iOS (Safari), Android (Chrome) y escritorio.
4. **Recursos Gráficos en Raíz:**
   * Icono App: `ColchoBoard_icon_app_8.png`
   * Logos Share por Marca: `LOGO_SPRING AIR.png`, `LOGO_AMERICA.png`, `LOGO_SEALY.png`, `LOGO_RESTONIC.png`, `LOGO_THERAPEDIC.png`, `LOGO_MILENIUM.png`, `LOGO_ATLAS DEL DESCANSO.png`, `LOGO_WENDY & SERTA.jpeg`, `LOGO_CARREIRO.jpeg`, `LOGO_COLCHONES SUECIA.png`, `LOGO_COLCHON GENERICO.jpg`.

---

## 3. Control de Acceso y Usuarios Corporativos (`AUTHORIZED_USERS`)

| Usuario | Contraseña | Rol | Credencial | Nombre | Carga/Borra Excel | Descarga/Exporta |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: |
| `VENTAS1.MOSS` | `America.24$` | Ejecutivo | `3001` | MOSSES AVILA | Sí | Sí |
| `ADMIN1.MOSS` | `America.24$` | Administrador | `9999` | ADMINISTRADOR | Sí | Sí |
| `GERENTE1.DANY` | `America.2026$` | Gerente | `3001` | DANIEL OCHOA | Sí | Sí |
| `DIREC1.TEMOC` | `America.2026$` | Dirección | `4001` | CUAUTEMOC GARCÍA | No | Sí |
| `SUPER1.ISRAEL` | `America.2026$` | Supervisor | `2001` | ISRAEL SOLANO | No | No |
| `SUPER2.JONA` | `America.2026$` | Supervisor | `2001` | JONATHAN MORALES | No | No |

---

## 4. Motor de Ingesta Excel (`.xlsx` / `.xls`)
El lector `handleMainExcelFile()` detecta encabezados dinámicamente (`sheetToSmartData`) y procesa en un solo flujo:
1. **Directorio de Tiendas / UEN:** Cruza `# Sucursal` (`normalizeStoreKey`), `Nombre de Sucursal`, `UEN`, `Zona` (filtrando estatus inválidos como `OPEN`/`CLOSE`) y `Cadena`.
2. **Base Agentes & Clientes:** Vincula `Ejecutivo / Agente` con `Cliente / Cadena`, normalizando `314116 GRUPO NACIONAL COLCHONERO` (Super Colchones / GNC).
3. **BD Sell In:** Extrae `Cliente`, `Segmento`, `Agente`, `Fecha/Año/Mes`, `Modelo`, `Tipo`, `Categoría`, `Unidades Netas (PCS)`, `Importe Neto ($)` y `Importe Bruto ($)`.
4. **BD Sell Out:** Extrae `Fecha`, `Tienda / # Sucursal` (cruzando con el Directorio), `Modelo`, `Medida`, `Piezas`, `Costo/PVP` e `Importe ($)`.
5. **Pestaña Share:** Procesa cortes mensuales y acumulados por cliente y marca (`parseShareWorksheet`).
6. **Pestaña Logos:** Extrae imágenes embebidas (`DISPIMG` y `drawings` vía `JSZip`) y limpia fondos blancos automáticamente (`processLoadedBrandLogo`).

---

## 5. Módulos Activos en `v3.23.2`
1. **Dashboard Ejecutivo:** Simetría de 3 columnas (`Sell In`, `Sell Out`, `Acumulados Anuales YoY + Desempeño por Zona`) y tabla comparativa dinámica *Mismo Día Año Anterior* (`Acumulado 1 al día`, `Día Exacto` y `Rango Hot Sale / Temporada`) con selector de canal `Sell Out` / `Sell In`.
2. **Scorecard Comercial:** Histórico mensual de los últimos 5 años (`ENE–DIC`, `1H`, `2H`, `TOTAL`, `ACUMULADO`, `DIF %` y `Ticket Promedio`) para Sell In y Sell Out (Piezas e Importes) + cálculo de meta editable (`+25%` por defecto) y exportación `.xlsx`.
3. **Share x Marca:** Filmina ejecutiva descargable en PNG HD con dona porcentual, ranking con logotipos oficiales por marca, panel de captura rápida y gráfica dinámica de **Participación Sell In** agrupable por Cliente, Agente, Segmento, Categoría, Tipo, Modelo o Zona.
4. **Matriz Dinámica BI:** Tabla dinámica interactiva estilo Excel Pivot con inversión de ejes (`⇄`), zoom global (`60%` a `125%`) y exportación CSV.
5. **Clientes & Tiendas:** Resumen de Sell In, Sell Out y Sell-Through por cliente/ejecutivo + ranking de sucursales por `# Sucursal`.
6. **Modelos & Zonas:** Comparativo de desplazamiento y facturación por modelo y zona comercial.
7. **Consulta por Fecha:** Búsqueda puntual por día exacto o rango de fechas, flujo, tipo de producto y texto libre con exportación CSV.
8. **Modo Captura y Envío Directo a WhatsApp:** Genera captura HD (`html2canvas`) y resumen ejecutivo listo para compartir en móvil o WhatsApp Web.