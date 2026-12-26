# The Velvet Empire

A small website for the novel *The Velvet Empire*: every character, and who appears in each of the 200 chapters.

- `index.html`: the characters
- `chapters.html`: the chapters
- `assets/`: style, script and the story data
- `images/`: the portraits

There is nothing to install and nothing to build. Open `index.html` in a browser and it works.

## Put it on GitHub

**With the website (no commands)**

1. On github.com choose **New repository**. Name it `velvet-empire`. Do not tick "Add a README".
2. On the next page choose **uploading an existing file**.
3. Open this folder, select everything in it (not the folder itself), and drag it in. Then press **Commit changes**.

**With commands**

Open a terminal in this folder. Replace `YOUR-NAME` with your GitHub name.

```
git init
git add .
git commit -m "The Velvet Empire website"
git branch -M main
git remote add origin https://github.com/YOUR-NAME/velvet-empire.git
git push -u origin main
```

## Make it a live website

In the repository open **Settings**, then **Pages**. Under **Branch** choose `main` and `/ (root)`, and press **Save**. After a minute or two the site is at `https://YOUR-NAME.github.io/velvet-empire/`.

## Add a missing portrait

Put the picture in `images/`, named with the file name given in the picture prompt document, for example `Raven_Cole.png`. PNG, JPG and WEBP all work. Capital letters matter. Upload it, and the picture appears by itself.

## Rights

Story, characters and pictures: all rights reserved by the author.
