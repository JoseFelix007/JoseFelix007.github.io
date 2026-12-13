# Portafolio Técnico — Maqueta Base (Astro + Tailwind CSS v4 + MDX)

Esqueleto modular diseñado para un portafolio orientado a sistemas en producción, arquitectura y resultados medibles.

## Mapa de secciones

1. **Hero técnico** (`src/components/sections/HeroSection.astro`) — Propuesta clara en 5 segundos, enfoque arquitectónico y contacto directo.
2. **Experiencia** (`src/components/sections/ExperienceSection.astro`) — Datos en `src/data/experience.ts` estructurados por escala, migración y operación.
3. **Sistemas y Casos de estudio** (`src/components/sections/SystemsSection.astro`) — Colección MDX en `src/content/systems/` con esquema tipado (Problema → Decisiones → Resultado) y páginas dedicadas en `/sistemas/[slug]`.
4. **Notas de arquitectura (Opcional)** (`src/components/sections/NotesSection.astro`) — Colección MDX en `src/content/notes/` con lectura enfocada en `/notas/[slug]`. Se activa o desactiva con `siteConfig.features.showArchitectureNotes` en `src/data/site.ts`.
5. **Stack por dominio** (`src/components/sections/StackSection.astro`) — Capas en `src/data/stack.ts` (Backend & APIs, Infraestructura & Datos, Frontend & Producto).
6. **Sobre mí y Contacto** (`src/components/sections/AboutContactSection.astro`) — Voz directa, principios de ingeniería y canales de contacto en `src/data/site.ts`.

## Comandos

```bash
npm run dev      # Servidor local en http://localhost:4321
npm run check    # Verificación de tipos y esquemas de Astro
npm run build    # Compilación estática en dist/
npm run preview  # Vista previa de producción
```

## Dónde reemplazar tus datos

- Identidad, hero, principios y contacto: `src/data/site.ts`
- Experiencia en producción: `src/data/experience.ts`
- Stack por capas: `src/data/stack.ts`
- Casos de estudio (MDX): `src/content/systems/*.mdx`
- Notas de arquitectura (MDX): `src/content/notes/*.mdx`

