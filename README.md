# 15 días en Wall Street · 15 Days on Wall Street

Presentación animada en 3D que cuenta qué pasó con la bolsa de EE.UU. entre el **12 y el 27 de noviembre de 2026**: shock (renuncia del CEO de Nvidia), desplome (el S&P 500 entra en corrección) y rebote (vuelve Huang, mejor día desde abril de 2025).

Hecha con **Claude** como consigna para Blink Talent: el objetivo es mostrar cómo trabajo con IA y cómo comunico.

- **Stack:** React 18 · Vite · React Three Fiber · drei · Three.js
- **Idiomas:** español / inglés (selector arriba a la derecha)
- **Navegación:** botones, flechas ← → o barra espaciadora
- **Datos:** cierres verificados en FRED y Yahoo Finance (`src/data.js`). El cierre del 27/11 está marcado como provisional.

```bash
npm install
npm run dev
```

> No es una recomendación de inversión.
