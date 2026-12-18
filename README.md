# What Makes Robot Motion Hesitant?

Project page for the HRI 2027 paper *What Makes Robot Motion Hesitant? Producing and Perceiving Hesitancy in Robotic Manipulators* by Srikrishna Bangalore Raghu, Anna Soukhovei, Divya Sai Sindhuja Vankineni, and Alessandro Roncone (University of Colorado Boulder).

Page: https://brsrikrishna.github.io/HRI2027/

## What is here

| Path | Content |
| --- | --- |
| `index.html` | The whole page. |
| `assets/style.css`, `assets/site.js` | Styles and one small script. The page also works without the script. |
| `assets/img/` | The figures of the paper, each as `.webp` (shown on the page) and `.png` (fallback and full-size view), plus the preview image for link cards. |
| `media/` | Four short simulation clips. They are prepared but not published. See "Motion clips". |

The page is plain HTML and CSS. It has no build step and loads nothing from other sites.

## Preview

Open `index.html` in a browser.

## Publish

In the repository on GitHub: **Settings**, then **Pages**. Under "Build and deployment", choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save. The page appears at the address above after a minute or two. Every later push to `main` updates it.

## When the paper is online

Search `index.html` for `EDIT`. There are two places.

1. The "Paper" button in the title block. Replace the "coming soon" line with a link to the DOI.
2. The BibTeX entry. Add the `doi` line and the page numbers.

Then, in the `<head>`, add `citation_doi` and `citation_pdf_url` next to the other `citation_` tags.

The abstract on the page must stay identical to the abstract of the published paper.

## Motion clips

`media/` holds four simulation replays of recorded reaches: the direct reference and one dancer's slight, significant, and extreme takes. The clips show only the simulated robot. The section that plays them is written and tested, but it is switched off, and `.gitignore` keeps the folder out of the repository.

To publish the clips:

1. In `index.html`, delete the three lines that start with `<!-- CLIPS-OFF` and the three lines that read `CLIPS-END -->`.
2. In `.gitignore`, delete the line `media/`.
3. Commit and push.

## Replacing a figure

Export the new figure under the same file name into `assets/img/`, as `.png` and as `.webp`. If its pixel size changed, update the `width` and `height` of that image in `index.html`.
