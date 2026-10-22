# Kurozen Friends

A clean, Apple-inspired friends showcase built with plain HTML, CSS and JavaScript.

## Project structure

```text
kurozen-friends/
├── index.html
├── style.css
├── script.js
├── config.js
├── README.md
└── images/
    ├── friend-01.svg
    ├── friend-02.svg
    ├── friend-03.svg
    └── avatar-placeholder.svg
```

## Customize friends

Edit `config.js`. Each friend has a name, handle, category, image path, description and tags.

Put your image files in `images/`, then update the `image` value. Example:

```js
image: "images/my-friend.jpg"
```

Supported categories: `gaming`, `creative`, `dev`.

## Run locally

Open `index.html` in a browser. For a more reliable local preview, use the VS Code Live Server extension.

## Publish with GitHub Pages

1. Create a **Public** GitHub repository named `kurozen-friends`.
2. Upload all files and the `images` folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. The URL will appear in the Pages section.

## Notes

- No build tools or API keys are required.
- Use only photos you have permission to publish, especially when they show friends.
- This is a static website; profile content is edited in `config.js`.
