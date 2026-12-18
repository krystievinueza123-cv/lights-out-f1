# Lights Out — El blog de F1 de Krys

## Cómo añadir una publicación cada semana

1. En GitHub, abre `posts.json` y pulsa el lápiz (Edit).
2. Copia este bloque y pégalo **justo después del primer `[`** (así queda la primera de la lista). Pon una coma después de su `}`:

```json
  {
    "tipo": "weekly",
    "fecha": "24 dic 2026",
    "titulo": "Título de la semana",
    "resumen": "Una frase que invite a leer.",
    "texto": "Primer párrafo.\n\nSegundo párrafo.",
    "color": "#e10600",
    "icono": "helmet"
  },
```

3. Pulsa **Commit changes**. En uno o dos minutos aparece en la página.

- `tipo`: `race` (carreras), `season` (temporada) o `weekly` (semanal).
- `icono`: `flag`, `trophy`, `car` o `helmet`.
- Para separar párrafos dentro de `texto` escribe `\n\n`.
- Usa siempre comillas dobles `"` y no olvides las comas entre bloques.

## Foto de Hamilton

Sube una foto tuya o con licencia a una carpeta `img` con el nombre `hamilton.jpg`. La página la mostrará sola en "Mi rincón". Mientras no exista, se ve el casco dibujado.
