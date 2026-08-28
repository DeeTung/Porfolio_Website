# Nguyễn Đinh Tùng — Personal Portfolio

A responsive, multi-page static portfolio built with semantic HTML5, CSS3, and vanilla JavaScript. The project contains eight pages, a shared navigation/footer, accessible interactions, responsive layouts, local audio playback, and a lightbox gallery.

## Pages

| Page | File | Content |
|---|---|---|
| Home / Info | `index.html` | Introduction, portrait, and social links |
| Projects | `projects.html` | Three projects, roles, technologies, and links |
| Experience | `experience.html` | Academic and project experience timeline |
| Interests | `interests.html` | Music, gym, photography, and Boxing/MMA |
| Strengths | `strengths.html` | Progress bars and technical skill badges |
| Books | `books.html` | Three books, covers, authors, and reflections |
| Certificates | `certificates.html` | IELTS and Google Data Analytics credentials |
| Gallery | `gallery.html` | Responsive mosaic grid with a lightbox |

## Project structure

```text
nguyen-dinh-tung-portfolio/
├── index.html
├── projects.html
├── experience.html
├── interests.html
├── strengths.html
├── books.html
├── certificates.html
├── gallery.html
├── assets/
│   ├── audio/
│   │   ├── hold-on-and-believe.mp3
│   │   └── cancion-del-mariachi.mp3
│   ├── css/styles.css
│   ├── js/main.js
│   └── images/
│       ├── avatar/
│       ├── books/
│       ├── certificates/
│       └── gallery/
├── CREDITS.md
└── README.md
```

## Run the project locally

This is a static website, so it does not require `npm install`, external dependencies, or a build command. After the project has been uploaded to GitHub, you can download and run it as follows.

### 1. Clone with SourceTree

1. Open SourceTree and select **New tab → Clone**.
2. Paste the repository URL, for example:

   ```text
   https://github.com/<your-username>/<repository-name>.git
   ```

3. Choose a local destination folder and select **Clone**.
4. Open the cloned `nguyen-dinh-tung-portfolio` folder in VS Code or another code editor.

You may also use Git from a terminal:

```bash
git clone https://github.com/<your-username>/<repository-name>.git
cd <repository-name>
```

### 2. Start a local server

Running the website through a local server is recommended because it gives all pages, audio files, and JavaScript interactions a consistent browser environment.

On Windows with Python installed:

```powershell
py -m http.server 4173
```

If the `py` command is unavailable, use:

```bash
python -m http.server 4173
```

On macOS or Linux:

```bash
python3 -m http.server 4173
```

Then open [http://localhost:4173](http://localhost:4173) in a browser. Stop the server with `Ctrl + C`.

### Alternative: VS Code Live Server

1. Install the **Live Server** extension in VS Code.
2. Open the project folder.
3. Right-click `index.html` and choose **Open with Live Server**.

Opening `index.html` directly also works for basic viewing, but a local server is preferred for testing the complete website.

## Replace the images

Use JPEG for photographs and PNG for graphics that need sharp text or transparency. Compress images before adding them; gallery images should ideally stay around 200–500 KB each.

### Portrait

1. Prepare a square portrait at approximately `1200 × 1200 px`.
2. Name it `nguyen-dinh-tung.png`.
3. Replace `assets/images/avatar/nguyen-dinh-tung.png`.

Keep the subject near the center so the square crop remains natural across screen sizes.

### Book covers

Replace these files while keeping the same names:

- `assets/images/books/atomic-habits.jpg`
- `assets/images/books/the-alchemist.jpg`
- `assets/images/books/forrest-gump.jpg`

A `2:3` aspect ratio and at least `600 × 900 px` are recommended. If you change a filename, update the corresponding `src` in `books.html`.

### Certificates

Replace:

- `assets/images/certificates/ielts-certificate.jpg`
- `assets/images/certificates/google-data-analytics.jpg`

The project currently contains the supplied IELTS Test Report Form and a JPEG render of the supplied Coursera PDF. These files contain personal details, so review them carefully before publishing the website publicly.

### Gallery

The seven current personal photographs are stored in `assets/images/gallery/` as `memory-01.jpg` through `memory-07.jpg`.

1. Choose photos of Quy Nhon, university life, sports, friends, trips, or other meaningful moments.
2. Replace the existing files without changing their names to avoid editing the HTML.
3. In `gallery.html`, update each image's `alt` text and `data-caption`.
4. To add an image, duplicate a `.gallery-item` button, change the filename, `alt`, and caption.

The gallery uses a responsive masonry layout that preserves each photograph's natural landscape or portrait ratio. All gallery images use `loading="lazy"`.

## Social links and icons

The Facebook and Instagram links are configured in `index.html`:

- Facebook: `https://www.facebook.com/deetung2816`
- Instagram: `https://www.instagram.com/nguyn.dnh.tng/`

The icons use Font Awesome Free through a CDN. To add another platform, use the same link pattern, include readable text or an `aria-label`, and keep `target="_blank" rel="noopener noreferrer"` for external links.

## Audio interactions

The Interests page plays local MP3 files when the user selects the headphones or boxing glove:

- Headphones: `assets/audio/hold-on-and-believe.mp3`
- Boxing glove: `assets/audio/cancion-del-mariachi.mp3`

The controls are real buttons, support keyboard activation, announce playback status to assistive technology, and stop the current track before another one starts. Only publish audio you have the right to distribute.

## Content updates

- The shared navigation and footer are generated by `assets/js/main.js`.
- Colors, breakpoints, and layouts are defined in `assets/css/styles.css`.
- Dates on `experience.html` are working placeholders and should be confirmed before publication.
- The Honda project link is marked as coming soon because no public URL was provided.

## Publish with SourceTree and GitHub Pages

### Push the project with SourceTree

1. Create an empty repository on GitHub. Do not add another README if this project already contains one.
2. In SourceTree, select **Add → Add Working Copy** and choose the project folder. If the folder is not yet a Git repository, create a local repository from SourceTree first.
3. Stage the project files, enter a clear commit message, and select **Commit**.
4. Add the GitHub repository as the `origin` remote if SourceTree has not added it automatically.
5. Select **Push**, choose the `main` branch, and confirm the push.

Do not commit operating-system files, editor settings, credentials, or other private files. Review the certificate images and audio distribution rights before making the repository public.

## Sources and copyright

See `CREDITS.md` for the public sample-image sources.

The source code may be adapted for learning and personal portfolio use. Nguyễn Đinh Tùng's biography, project descriptions, book reflections, personal photographs, certificate data, and audio files may not be reused or redistributed without permission from the relevant rights holders.
