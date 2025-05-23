# Yocto - Minimalist Markdown Blog System

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Dependencies](https://img.shields.io/badge/dependencies-minimal-orange.svg)

Yocto is a lightweight, client-side markdown blog system designed for simplicity and ease of use. It requires no database, no server-side processing, and can be deployed on any static web hosting service.

## 🌟 Features

- **Pure Client-Side**: No server-side dependencies - runs entirely in the browser
- **Markdown Support**: Full markdown parsing with live preview
- **Syntax Highlighting**: Automatic code syntax highlighting with Prism.js
- **Dark Mode**: Automatic dark/light theme with system preference detection
- **Responsive Design**: Mobile-friendly CSS Grid layout
- **Admin Interface**: Built-in markdown editor with live preview
- **Simple File Structure**: Posts are just markdown files
- **SEO Friendly**: Clean URLs and semantic HTML
- **Fast Loading**: Minimal dependencies and optimized assets

## 🚀 Getting Started

### Prerequisites

- A web server (or use GitHub Pages)
- Node.js (only for updating the blog list)
- Basic knowledge of Markdown

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/yocto.git
   cd yocto
   ```

2. **Create your first post**
   - Navigate to the `_posts` directory
   - Create a new file named `YYYY-MM-DD_your_post_title.md`
   - Add your content starting with a `# Title`

3. **Update the blog list**
   ```bash
   node update_blog_list.js
   ```

4. **Deploy**
   - Upload all files to your web server
   - Or push to GitHub and enable GitHub Pages

## 📝 Managing Blog Posts

### Creating Posts

Posts are stored as markdown files in the `_posts` directory with a specific naming convention:

```
YYYY-MM-DD_post_title.md
```

Example: `2025-05-23_my_first_post.md`

Each post should start with a level 1 heading (`# Title`) which will be extracted as the post title.

### Post Structure

```markdown
# Your Post Title

Your introduction paragraph...

## Section Heading

Content goes here...

```javascript
// Code blocks are automatically highlighted
function example() {
  console.log("Hello, Yocto!");
}
```
```

### Using the Admin Interface

Yocto includes a built-in admin interface for creating and editing posts:

1. Navigate to `admin.html` in your browser
2. Use the markdown editor with live preview
3. Set the post title and publication date
4. Write your content with the EasyMDE editor
5. Save the markdown file locally
6. Upload to your `_posts` directory

### Updating the Blog List

After adding or modifying posts, run:

```bash
node update_blog_list.js
```

This script:
- Scans the `_posts` directory
- Extracts titles and dates from each post
- Updates `blog_list.json` automatically
- Sorts posts by date (newest first)

## 🎨 Customization

### Themes

Yocto supports both light and dark themes with automatic system preference detection.

To customize colors, edit the CSS variables in `style.css`:

```css
:root {
  --bg-color: #fafafa;
  --text-color: #333;
  --accent-color: #ff6b6b;
  /* ... other variables */
}

[data-theme="dark"] {
  --bg-color: #1a1a1a;
  --text-color: #e0e0e0;
  /* ... dark theme variables */
}
```

### Layout

The layout uses CSS Grid and can be customized in `style.css`. The main grid areas are:
- Header
- Content area
- Optional sidebars (via templates)

### Templates

Template files in the `templates/` directory:
- `header.html` - Site header
- `footer.html` - Site footer
- `left.html` - Left sidebar content
- `right.html` - Right sidebar content
- `posts.html` - Blog post list template

## 🔧 Technical Details

### Dependencies

- **marked.js** - Markdown parsing
- **Prism.js** - Syntax highlighting
- **EasyMDE** - Markdown editor (admin interface only)
- **Font Awesome** - Icons

### File Structure

```
yocto/
├── _posts/              # Markdown blog posts
│   ├── YYYY-MM-DD_post.md
│   └── default.md       # Default landing page
├── assets/              # Images and static assets
├── templates/           # HTML templates
├── admin.html           # Admin interface
├── index.html           # Main blog page
├── blog_list.json       # Generated post index
├── marked.min.js        # Markdown parser
├── style.css            # Styles
├── yocto.js            # Core JavaScript
└── update_blog_list.js  # Node.js utility script
```

### API

Core JavaScript functions available in `yocto.js`:

- `update(div, file)` - Load content into a div
- `displayBlogPosts()` - Show blog post list
- `loadPosts(div)` - Load posts into specified element
- `toggleTheme(isDark)` - Switch themes
- `initTheme()` - Initialize theme system

## 🚢 Deployment

### GitHub Pages

1. Push your repository to GitHub
2. Go to Settings → Pages
3. Select source branch (usually `main`)
4. Your blog will be available at:
   ```
   https://[username].github.io/[repository-name]/
   ```

### Netlify

1. Connect your GitHub repository
2. Set build settings (none required)
3. Deploy

### Traditional Hosting

Simply upload all files via FTP to your web hosting service.

## 🛠️ Advanced Usage

### Custom Post Types

Create specialized templates for different content types by modifying the `yocto.js` file.

### URL Parameters

The blog supports direct linking to posts:
```
index.html?post=2025-05-23_my_post.md
```

### Extending Functionality

The modular design allows easy extension:
- Add new template sections
- Integrate with third-party services
- Implement search functionality
- Add commenting systems

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by minimalist blogging platforms
- Built with modern web standards
- Thanks to all contributors

## 📞 Support

- Create an issue on GitHub
- Check the documentation in `_posts/`
- Visit the demo site

---

Made with ❤️ by the Yocto community