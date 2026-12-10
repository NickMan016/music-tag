# Music Tag

**[Live demo → music-tag.netlify.app](https://music-tag.netlify.app/)**

*[Leer en español](#español)*

Music Tag fills in the tags of an MP3 file using Spotify's data. You upload a song, search for it on Spotify and pick the right result, and you get back the same file with its title, artists, album and cover art written into its ID3 tags.

## How it works

1. **Upload file**: choose an MP3 file from your computer.
2. **Select song**: search Spotify and pick the matching track from the results, which show the cover, album and artists and come in pages.
3. **Download**: the app sends the file to [Music Tag API](https://github.com/NickMan016/music-tag-api), which writes the tags, and your browser downloads the tagged file with its original name. The API deletes its copy right after.

## Tech stack

- **React 18** and **TypeScript**, created with **Create React App**
- **React Context** for the steps of the wizard, **Axios** for requests
- **Tailwind CSS** for styling, **Font Awesome** for icons, **SweetAlert2** for dialogs
- **[Spotify Web API](https://developer.spotify.com/documentation/web-api)** for searching songs
- **[Music Tag API](https://github.com/NickMan016/music-tag-api)**: my own Express API that keeps the Spotify credentials on the server and writes the tags
- Deployed on **Netlify**, with the API on **Render**

The API runs on Render's free plan, so the first request after a while can take up to a minute while it wakes up.

## Running it locally

Requires Node.js 16 or later and a local copy of [Music Tag API](https://github.com/NickMan016/music-tag-api) running with your own Spotify credentials.

```bash
git clone https://github.com/NickMan016/music-tag.git
cd music-tag
npm install
cp .env.example .env   # then set REACT_APP_API_URL to your API, e.g. http://localhost:5000
npm start
```

The app opens at `http://localhost:3000`.

| Script | What it does |
|---|---|
| `npm start` | Starts the development server |
| `npm run build` | Builds for production into `build/` |
| `npm test` | Runs the tests in watch mode |

Song data and cover art come from Spotify.

---

## Español

**[Ver demo → music-tag.netlify.app](https://music-tag.netlify.app/)**

Music Tag llena las etiquetas de un archivo MP3 con los datos de Spotify. Subes una canción, la buscas en Spotify y eliges el resultado correcto, y recibes el mismo archivo con el título, los artistas, el álbum y la portada escritos en sus etiquetas ID3.

### Cómo funciona

1. **Subir archivo**: eliges un archivo MP3 de tu computadora.
2. **Elegir canción**: buscas en Spotify y eliges la canción correcta entre los resultados, que muestran la portada, el álbum y los artistas, y vienen por páginas.
3. **Descargar**: la app manda el archivo a [Music Tag API](https://github.com/NickMan016/music-tag-api), que escribe las etiquetas, y tu navegador descarga el archivo etiquetado con su nombre original. La API borra su copia en cuanto termina.

La interfaz está en inglés.

### Tecnologías

React 18, TypeScript y Create React App, React Context, Axios, Tailwind CSS, Font Awesome y SweetAlert2. Usa la API web de Spotify para buscar canciones y [Music Tag API](https://github.com/NickMan016/music-tag-api), mi propia API en Express que guarda las credenciales de Spotify en el servidor y escribe las etiquetas. Desplegada en Netlify, con la API en Render.

La API corre en el plan gratuito de Render, así que la primera petición después de un rato puede tardar hasta un minuto mientras se despierta.

### Correrlo en local

Necesitas Node.js 16 o más reciente y una copia local de [Music Tag API](https://github.com/NickMan016/music-tag-api) corriendo con tus propias credenciales de Spotify.

```bash
git clone https://github.com/NickMan016/music-tag.git
cd music-tag
npm install
cp .env.example .env   # luego pon en REACT_APP_API_URL la URL de tu API, p. ej. http://localhost:5000
npm start
```

La app se abre en `http://localhost:3000`.

Los datos de las canciones y las portadas vienen de Spotify.
