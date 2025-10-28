This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.




🧠 1. Backend / Seguridad / Base de datos
✅ mongoose

Es una librería para MongoDB y Node.js.

Te permite definir esquemas, modelos y conectar tu app con MongoDB fácilmente.

✅ bcryptjs

Sirve para encriptar contraseñas antes de guardarlas en la base de datos.

Es la versión en JavaScript puro de bcrypt.

✅ jsonwebtoken

Te permite crear y verificar tokens JWT (JSON Web Tokens).

Se usa mucho para autenticación y autorización (por ejemplo, sesiones seguras en APIs).

✅ jwt-decode

Este paquete decodifica tokens JWT del lado del cliente (no los verifica).

Es útil para leer el contenido del token, por ejemplo, el nombre del usuario o su rol.

✅ @types/bcryptjs y @types/jsonwebtoken

Son definiciones de tipos para TypeScript.

No añaden funcionalidad nueva, pero ayudan al autocompletado y detección de errores en TypeScript.

🎨 2. Frontend / Animaciones / Estilos
✅ framer-motion

Librería de animaciones para React.

Muy usada para hacer transiciones suaves, movimientos y efectos modernos en interfaces.

✅ tailwindcss

Framework CSS basado en utilidades.

Permite crear interfaces rápidamente sin escribir CSS personalizado (usa clases como bg-blue-500, flex, p-4, etc.).

✅ @tailwindcss/postcss

Plugin que integra Tailwind con PostCSS, un procesador que transforma tu CSS antes de que el navegador lo lea.

✅ postcss

Herramienta que procesa y optimiza CSS (añade prefijos, minifica, etc.).

Es requerida por Tailwind para funcionar correctamente.

🧾 En resumen:
Categoría	Paquete	Función principal
Base de datos	mongoose	Conexión con MongoDB
Seguridad	bcryptjs, jsonwebtoken, jwt-decode	Encriptar contraseñas y manejar JWT
Tipos TS	@types/bcryptjs, @types/jsonwebtoken	Soporte TypeScript
Animaciones	framer-motion	Animaciones para React
Estilos	tailwindcss, @tailwindcss/postcss, postcss	Framework y procesador CSS