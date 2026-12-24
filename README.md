# Hakata website

The website of [Hakata](https://github.com/hakata-project/hakata), a desktop translator: https://gethakata.com

The pages are plain HTML, built from one template and one text file per language.

1. Edit `_src/template.html`, or the texts in `_src/<language>.json`.
2. Run `node _src/build.js`. It needs only Node.js.
3. Commit the sources together with the built pages.

Do not edit `index.html` files by hand: the next build overwrites them.
