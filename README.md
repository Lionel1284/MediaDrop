# 🎬 MediaDrop - Plataforma de Descarga de Contenido Multimedia

> **Aplicación híbrida desarrollada con Ionic + Angular que permite descargar contenido multimedia en formato MP3 o MP4 desde múltiples plataformas mediante una interfaz intuitiva, validación inteligente de enlaces y procesamiento mediante un servidor backend.**

---

# 📌 Tabla de Contenidos

- [Acerca del Proyecto](#-acerca-del-proyecto)
- [Objetivo](#-objetivo)
- [Características Principales](#-características-principales)
- [Plataformas Compatibles](#-plataformas-compatibles)
- [Arquitectura del Sistema](#-arquitectura-del-sistema)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Flujo de Descarga](#-flujo-de-descarga)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación](#-instalación)
- [Próximas Mejoras](#-próximas-mejoras)
- [Autor](#-autor)

---

# 📖 Acerca del Proyecto

**MediaDrop** es una aplicación desarrollada como proyecto personal cuyo objetivo es simplificar la descarga de contenido multimedia desde diversas plataformas de streaming y redes sociales mediante una interfaz moderna, rápida e intuitiva.

La aplicación permite al usuario ingresar la URL del contenido, validar automáticamente la plataforma de origen y seleccionar el formato de descarga antes de enviar la solicitud a un servidor encargado de obtener el archivo multimedia.

El proyecto fue desarrollado utilizando una arquitectura cliente-servidor, separando completamente la interfaz de usuario del procesamiento de las descargas.

---

# 🎯 Objetivo

MediaDrop busca centralizar la descarga de contenido multimedia desde múltiples plataformas en una única aplicación, ofreciendo una experiencia simple y rápida para el usuario mediante:

- Validación automática de enlaces.
- Descarga en diferentes formatos.
- Interfaz multiplataforma.
- Arquitectura escalable basada en servicios.

---

# ✨ Características Principales

## 📥 Descarga Multimedia

- Descarga de videos en formato **MP4**.
- Descarga de audio en formato **MP3**.
- Selección del formato antes de iniciar la descarga.
- Descarga directa del archivo al dispositivo del usuario.

---

## 🔍 Validación Inteligente

Antes de iniciar la descarga, la aplicación verifica automáticamente que la URL corresponda a una plataforma soportada mediante expresiones regulares (Regex), evitando solicitudes inválidas y mejorando la experiencia del usuario.

---

## 🌐 Soporte Multiplataforma

MediaDrop fue diseñado para funcionar sobre una única base de código utilizando **Ionic Framework**, permitiendo su ejecución en:

- Web
- Android
- iOS (mediante Capacitor)

---

## ⚡ Arquitectura Cliente-Servidor

La aplicación separa completamente la interfaz gráfica del procesamiento de descargas.

El frontend envía una solicitud HTTP al servidor, quien procesa la URL utilizando herramientas especializadas para obtener el contenido solicitado y devolverlo al cliente.

---

#📸 Capturas de Pantalla

<p align="center">
  <img src="Imagenes/Mediadrop1.png" width="850">
  <img src="Imagenes/Mediadrop2.png" width="850">
  <img src="Imagenes/Mediadrop3.png" width="850">
  <img src="Imagenes/Mediadrop4.png" width="850">
</p>

---

# 🌎 Plataformas Compatibles

Actualmente MediaDrop permite descargar contenido desde:

- ▶️ YouTube
- 📸 Instagram
- 🎮 Twitch
- 📘 Facebook
- 🎵 TikTok

La arquitectura permite incorporar nuevas plataformas con modificaciones mínimas.

---

# 🏗 Arquitectura del Sistema

```text
                Usuario
                    │
                    ▼
          Ionic + Angular (Frontend)
                    │
          Validación de URL (Regex)
                    │
                    ▼
      HTTP GET /download (REST API)
                    │
                    ▼
         Servidor Node.js (Backend)
                    │
          youtube-dl-exec
                    │
      Obtención del contenido multimedia
                    │
                    ▼
          Blob + FileSaver
                    │
                    ▼
      Descarga automática del archivo
```

---

# 🛠 Tecnologías Utilizadas

## Frontend

- Ionic Framework
- Angular 19
- TypeScript
- SCSS
- RxJS

---

## Backend

- Node.js
- REST API
- youtube-dl-exec

---

## Plataforma

- Capacitor
- HTTP Client
- FileSaver

---

## Herramientas de Desarrollo

- Angular CLI
- Ionic CLI
- npm
- Git
- GitHub
- ESLint
- Karma
- Jasmine

---

# 🔄 Flujo de Descarga

1. El usuario ingresa la URL del contenido.

2. MediaDrop identifica automáticamente la plataforma correspondiente.

3. La aplicación valida que el enlace sea compatible.

4. El usuario selecciona:

   - MP3
   - MP4

5. El frontend envía la solicitud al servidor.

6. El backend obtiene el contenido multimedia utilizando **youtube-dl-exec**.

7. El servidor devuelve el archivo al cliente.

8. MediaDrop guarda automáticamente el archivo utilizando **FileSaver**.

---

# 📁 Estructura del Proyecto

```text
MediaDrop
│
├── src/
│   ├── app/
│   ├── assets/
│   ├── environments/
│   └── theme/
│
├── servidor/               # Backend encargado del procesamiento de descargas
│
├── www/                    # Compilación del proyecto
│
├── angular.json
├── package.json
├── ionic.config.json
└── README.md
```

---

# 🚀 Instalación

## Clonar el repositorio

```bash
git clone https://github.com/Lionel1284/MediaDrop.git
```

## Instalar dependencias

```bash
npm install
```

## Ejecutar la aplicación

```bash
ionic serve
```

## Ejecutar el servidor

El backend debe iniciarse de forma independiente para habilitar el procesamiento de descargas.

---

# 📈 Posibles Mejoras Futuras

- Descarga de listas de reproducción.
- Historial de descargas.
- Barra de progreso en tiempo real.
- Descargas simultáneas.
- Modo oscuro.
- Gestión de descargas fallidas.
- Configuración de carpeta de destino.
- Internacionalización.
- Integración con almacenamiento en la nube.

---

# 👨‍💻 Autor

**Leonel Vittorio González Escalona**

Proyecto desarrollado como iniciativa personal para poner en práctica conocimientos de:

- Desarrollo Frontend
- Desarrollo Híbrido
- Arquitectura Cliente-Servidor
- Consumo de APIs
- Gestión de archivos
- Desarrollo con Angular e Ionic
