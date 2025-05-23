# Getting Sarted

Yocto is a minimalist markdown blog system designed for simplicity and ease of use.

## Features

- Markdown support with syntax highlighting
- Dark mode that respects system preferences
- Responsive design with CSS Grid
- No database required - uses simple files
- Easy to deploy on GitHub Pages or any static web hosting

## Getting Started

1. Clone this repository
2. Write your posts in Markdown format in the `_posts` directory
3. Update the blog list using the utility script

## Managing Blog Posts

### Creating a New Post

1. Create a new Markdown file in the `_posts` directory
2. Name it using the format: `YYYY-MM-DD_title.md` (e.g., `2022-09-01_my_new_post.md`)
3. Start the file with a level 1 heading as the title: `# My Post Title`
4. Write your content in Markdown

### Updating the Blog List

After adding or modifying posts, update the blog list:

```bash
node update_blog_list.js
```

This script scans the `_posts` directory and updates the `blog_list.json` file automatically.

## Customization

### Dark Mode

Yocto includes a dark mode toggle that respects system preferences. You can customize the colors in the `style.css` file by modifying the CSS variables.

### Syntax Highlighting

Code blocks are automatically highlighted using Prism.js. You can specify the language after the opening code fence:

````markdown
```javascript
function hello() {
  console.log("Hello world!");
}
```
````

### Styling

Modify the `style.css` file to customize the appearance of your blog.

## Deployment

### GitHub Pages

1. Push your repository to GitHub
2. Enable GitHub Pages in the repository settings
3. Your blog will be available at `https://yourusername.github.io/repository-name/`

### Other Hosting

Upload all files to any static web hosting service like Netlify, Vercel, or Neocities.

## License

MIT
