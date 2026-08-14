# Restaurante Fibee · Menú Digital Interactivo & Responsive

Plataforma web de menú digital inteligente con **vitrina 3D interactiva** (platillos flotantes) y **catálogo en grilla responsive**, optimizada para teléfonos móviles y comensales mediante código QR.

---

## 🌟 Características Principales

- 🍔 **Vitrina 3D (Showcase Slider)**: Platillos protagonistas flotantes con animaciones fluidas (`animate-float`), sombras dinámicas (`animate-shadow`), badges (*🔥 Más pedido*), selector de cantidad y soporte para gestos táctiles de deslizamiento (*swipe*).
- 📱 **Catálogo en Vista Grilla**: Vista rápida en 2 columnas para móviles (y multi-columna en tablet/desktop) con botón de adición rápida `+` y filtros de ordenamiento.
- 📲 **Checkout a WhatsApp**: Bandeja de pedidos con selección de mesa (*Mesa 01 a 20 / Para Llevar*), notas personalizadas para cocina y generación automática de mensajes estructurados para WhatsApp.
- 🎨 **Multi-Tenant Theming**: Motor de temas configurable con tokens CSS dinámicos (colores, fondos, tipografías y cartas) para múltiples marcas gastronómicas:
  - **Brasa Bun** (Hamburguesas Angus & Smash · Dark Gold)
  - **Marina Cevichería** (Pesca del Día & Tradición · Ocean Blue)
  - **Don Brasa** (Pollería al Carbón · Fire Orange)
- 🪵 **Integración con Cubo QR de Madera**: Muestra información del local, horarios, clave de WiFi con copiado rápido y vitrina del cubo QR físico grabado a láser.

---

## 🚀 Tecnologías

- **Frontend**: React 19, TypeScript, Vite
- **Estilos**: Tailwind CSS, Vanilla CSS Variables, Glassmorphism
- **Iconografía e Interacción**: Lucide React, Canvas Confetti

---

## 💻 Instalación y Uso Local

```bash
# 1. Clonar el repositorio
git clone https://github.com/JordyMontalvo/restaurante-fibee.git

# 2. Instalar dependencias
cd restaurante-fibee
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev

# 4. Compilar para producción
npm run build
```

---

Desarrollado para **Fibee**.
