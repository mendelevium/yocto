# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build/Run Commands
- `node update_blog_list.js` - Update blog post list JSON after editing or adding posts
- Serve files locally with: `python -m http.server` or any static file server
- No specific test or lint commands (static site with no build process)

## Code Style Guidelines
- **JavaScript**: Standard ES6, no frameworks, minimize dependencies, use vanilla JS
- **Markdown**: Use standard markdown in post files with `# Title` as first line
- **File Naming**: Blog posts use `YYYY-MM-DD_title.md` format
- **HTML/CSS**: Follow existing patterns with semantic markup and CSS variables
- **Error Handling**: Use try/catch for file operations, log errors to console
- **Content Structure**:
  - Place new posts in `_posts/` directory
  - Follow the existing template structure in `templates/`
  - Update blog list after creating new posts
  - Images should go in `assets/` directory

## Project Organization
- Core functionality in `yocto.js`
- Blog post generator in `update_blog_list.js`
- Style customization in `style.css`
- Layout controlled by CSS Grid system