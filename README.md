# Lights Out — El blog de F1 de Krys

## Entradas semanales (página "Semana a semana")

Se escriben en el archivo `semanal.json`. Cada semana:

1. En GitHub abre `semanal.json` y pulsa el lápiz (Edit).
2. Pega este bloque **justo después del primer `[`** (así la más nueva queda arriba) y deja una coma después de su `}` si ya hay otras entradas:

```json
  {
    "fecha": "24 dic 2026",
    "titulo": "Título de la semana",
    "texto": "Primer párrafo.\n\nSegundo párrafo."
  },
```

3. Pulsa **Commit changes**. En uno o dos minutos aparece en `semanal.html`.

Para separar párrafos escribe `\n\n`. Usa siempre comillas dobles `"` y comas entre bloques. Si es la primera entrada, el archivo queda así: `[ { ... } ]` (sin coma después de la última).

## Publicaciones de la portada

Están en `posts.json` (`tipo`: `race` o `season`; `icono`: `flag`, `trophy`, `car`, `helmet` o `engine`).

## Fotos reales (Mi rincón)

Sube tus fotos (propias o con licencia) a una carpeta `img` con estos nombres y la página las muestra sola:

- `img/hamilton.jpg`
- `img/ferrari.jpg`

Mientras no existan, se ven las ilustraciones.

## Mi rincón

El texto de las tres tarjetas (Hamilton, Ferrari y los motores) está en `rincon.json`. Cada tarjeta tiene `secciones` con un `titulo` y un `texto`. Para cambiar algo, edita el texto entre comillas; para añadir una sección, copia un bloque `{ "titulo": ..., "texto": ... }`. Las secciones "Lo que me gusta..." y "Por qué me enganchan" son borradores: cámbialas por tus propias palabras.

## Pilotos (página `pilotos.html`)

Los datos están en `pilotos.json`. Cada piloto tiene `pasatiempos` y `colorFavorito`. El color favorito está vacío a propósito: si escribes uno, aparece en la tarjeta. Para poner fotos, sube a la carpeta `img/pilotos/` una foto (tuya o con licencia) con el apellido en minúsculas y sin tildes, por ejemplo `img/pilotos/hamilton.jpg`, y la tarjeta la muestra sola.
