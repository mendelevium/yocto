# Personalizing Yocto

Customizing your Yocto blog allows you to create a unique online presence that reflects your personality and brand. This comprehensive guide will walk you through various customization options, from basic styling to advanced modifications.

## Understanding the Structure

Before diving into customization, it's helpful to understand Yocto's structure:

- **index.html**: The main entry point and template
- **style.css**: Controls all styling and appearance
- **yocto.js**: Contains all functionality and behavior
- **\_posts/**: Directory containing all blog posts
- **templates/**: Contains reusable HTML components
- **assets/**: Stores images and other static files
- **blog_list.json**: Manages the list of blog posts

## Creating a Custom Theme

### Comprehensive Color Scheme

A cohesive color scheme is essential for a professional-looking blog. Consider using a color palette generator like [Coolors](https://coolors.co/) to create a harmonious scheme. Then, update the CSS variables:

```css
:root {
  /* Primary colors */
  --primary-color: #3498db;
  --secondary-color: #2ecc71;
  --accent-color: #e74c3c;

  /* Background and text */
  --bg-color: #ffffff;
  --text-color: #333333;
  --header-bg: #f8f9fa;
  --footer-bg: #f1f1f1;

  /* UI elements */
  --border-color: #dddddd;
  --button-color: #3498db;
  --button-hover: #2980b9;
  --link-color: #3498db;
  --link-hover: #2980b9;

  /* Special elements */
  --blockquote-bg: #f8f9fa;
  --code-bg: #f1f1f1;
  --table-header-bg: #f1f1f1;
}
```

For dark mode, create matching variables:

```css
[data-theme="dark"] {
  /* Primary colors */
  --primary-color: #2980b9;
  --secondary-color: #27ae60;
  --accent-color: #c0392b;

  /* Background and text */
  --bg-color: #121212;
  --text-color: #e0e0e0;
  --header-bg: #1a1a1a;
  --footer-bg: #1a1a1a;

  /* UI elements */
  --border-color: #444444;
  --button-color: #2980b9;
  --button-hover: #3498db;
  --link-color: #3498db;
  --link-hover: #2980b9;

  /* Special elements */
  --blockquote-bg: #1f1f1f;
  --code-bg: #2a2a2a;
  --table-header-bg: #2a2a2a;
}
```

### Custom Fonts

Updating your typography can dramatically change the look and feel of your blog:

1. Add Google Fonts link to your `index.html`:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&family=Merriweather:wght@400;700&display=swap"
  rel="stylesheet"
/>
```

2. Update your CSS:

```css
body {
  font-family: "Merriweather", serif;
  line-height: 1.6;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
}

.header-menu {
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
}
```

### Custom CSS Animations

Add subtle animations to enhance user experience:

```css
/* Fade-in animation for content */
#content {
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Smooth transitions for interactive elements */
a,
button,
.logo,
.fa {
  transition: all 0.3s ease;
}

/* Hover effects */
.post-list li {
  transition: transform 0.2s ease;
}

.post-list li:hover {
  transform: translateX(5px);
}
```

## Customizing the Layout

### Responsive Grid Layout

Update the grid layout for different screen sizes:

```css
#wrapper {
  display: grid;
  grid-gap: 20px;
  padding: 0 20px;
}

/* Mobile (default) */
#wrapper {
  grid-template-areas:
    "content"
    "left"
    "right";
}

/* Tablet */
@media (min-width: 768px) {
  #wrapper {
    grid-template-columns: 1fr 3fr;
    grid-template-areas:
      "left content"
      "right content";
  }
}

/* Desktop */
@media (min-width: 1200px) {
  #wrapper {
    grid-template-columns: 1fr 700px 1fr;
    grid-template-areas: "left content right";
  }
}
```

### Custom Header Layouts

Create a more elaborate header with additional elements:

```html
<div id="header">
  <div class="logo-container">
    <a href="index.html" class="logo fa fa-leaf"></a>
    <span class="site-title">Your Blog Name</span>
  </div>

  <nav class="main-nav">
    <a onclick="displayBlogPosts()" class="header-menu">Blog</a>
    <a onclick="update('content','./_posts/about.md')" class="header-menu"
      >About</a
    >
    <a href="projects.html" class="header-menu">Projects</a>
    <a href="contact.html" class="header-menu">Contact</a>
  </nav>

  <div class="header-actions">
    <button class="search-toggle" onclick="toggleSearch()">
      <i class="fa fa-search"></i>
    </button>
    <div class="theme-toggle">
      <label class="switch">
        <input type="checkbox" id="theme-toggle" />
        <span class="slider round"></span>
      </label>
    </div>
  </div>
</div>

<div id="search-container" style="display: none;">
  <input type="text" id="search-input" placeholder="Search posts..." />
  <div id="search-results"></div>
</div>
```

Add the corresponding CSS and JavaScript to make it work.

## Enhancing Functionality

### Adding a Search Feature

Add a simple search function to help readers find content:

```javascript
// In yocto.js
function initSearch() {
  const searchInput = document.getElementById("search-input");

  searchInput.addEventListener("input", function () {
    const query = this.value.toLowerCase().trim();

    if (query.length < 2) {
      document.getElementById("search-results").innerHTML = "";
      return;
    }

    // Fetch blog list and filter
    fetchBlogList().then((data) => {
      const matchingPosts = data.posts.filter((post) => {
        return post.title.toLowerCase().includes(query);
      });

      displaySearchResults(matchingPosts);
    });
  });
}

function displaySearchResults(posts) {
  const resultsContainer = document.getElementById("search-results");

  if (posts.length === 0) {
    resultsContainer.innerHTML = "<p>No results found</p>";
    return;
  }

  let html = '<ul class="search-results-list">';

  posts.forEach((post) => {
    const filePath = "./_posts/" + post.file;
    html += `<li>
      <a href="#" onclick="update('content', '${filePath}'); return false;">
        ${post.title}
        <span class="search-result-date">${post.date}</span>
      </a>
    </li>`;
  });

  html += "</ul>";
  resultsContainer.innerHTML = html;
}

function toggleSearch() {
  const searchContainer = document.getElementById("search-container");
  searchContainer.style.display =
    searchContainer.style.display === "none" ? "block" : "none";

  if (searchContainer.style.display === "block") {
    document.getElementById("search-input").focus();
  }
}
```

### Adding Post Categories and Tags

Enhance `blog_list.json` to include categories and tags:

```json
{
  "posts": [
    {
      "file": "2022-11-03_personalizing_yocto.md",
      "title": "Personalizing Yocto: Creating Your Unique Blog Experience",
      "date": "2022-11-03",
      "categories": ["Tutorials", "Customization"],
      "tags": ["CSS", "Design", "User Experience"]
    }
  ]
}
```

Then update your display functions to show and filter by categories and tags.

### Adding Post Reading Time Estimates

Enhance your blog with estimated reading times:

```javascript
function calculateReadingTime(content) {
  // Average reading speed: 200 words per minute
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / wordsPerMinute);

  return readingTime;
}

function displayReadingTime(postContent, container) {
  const readingTime = calculateReadingTime(postContent);
  const readingTimeHTML = `<span class="reading-time">${readingTime} min read</span>`;

  container.innerHTML = readingTimeHTML;
}
```

Add this information to your post display.

## Advanced Customizations

### Custom Theme Switcher

Create a more elaborate theme switcher with multiple themes:

```javascript
const themes = {
  light: {
    name: "Light",
    icon: "fa-sun-o",
  },
  dark: {
    name: "Dark",
    icon: "fa-moon-o",
  },
  sepia: {
    name: "Sepia",
    icon: "fa-book",
  },
};

function initThemeSwitcher() {
  const themeContainer = document.getElementById("theme-switcher");

  let html = '<div class="theme-options">';

  for (const [key, theme] of Object.entries(themes)) {
    html += `<button class="theme-option" data-theme="${key}">
      <i class="fa ${theme.icon}"></i>
      <span>${theme.name}</span>
    </button>`;
  }

  html += "</div>";
  themeContainer.innerHTML = html;

  // Add event listeners
  document.querySelectorAll(".theme-option").forEach((button) => {
    button.addEventListener("click", function () {
      const theme = this.getAttribute("data-theme");
      setTheme(theme);
    });
  });
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}
```

Add corresponding CSS for each theme.

### Custom Code Syntax Highlighting Themes

Create your own syntax highlighting theme by customizing Prism.js:

```css
/* Custom syntax highlighting theme */
[data-theme="light"] code[class*="language-"],
[data-theme="light"] pre[class*="language-"] {
  color: #24292e;
  background: #f6f8fa;
}

[data-theme="light"] .token.comment,
[data-theme="light"] .token.prolog,
[data-theme="light"] .token.doctype,
[data-theme="light"] .token.cdata {
  color: #6a737d;
}

[data-theme="light"] .token.punctuation {
  color: #24292e;
}

[data-theme="light"] .token.property,
[data-theme="light"] .token.tag,
[data-theme="light"] .token.constant,
[data-theme="light"] .token.symbol,
[data-theme="light"] .token.deleted {
  color: #d73a49;
}

/* Add more token styles as needed */

/* Dark theme equivalent */
[data-theme="dark"] code[class*="language-"],
[data-theme="dark"] pre[class*="language-"] {
  color: #e0e0e0;
  background: #21252b;
}

/* Add more dark theme token styles */
```

## Example Customization Projects

Here are some example themes you could create:

### Minimalist Portfolio

A clean, minimal design perfect for showcasing your work:

- White background with plenty of white space
- Sans-serif fonts like Inter or Helvetica
- Muted color palette with one accent color
- Large featured images
- Grid layout for project previews

### Personal Journal

A warm, inviting design for personal writing:

- Sepia or cream background
- Serif fonts like Georgia or Merriweather
- Warm color palette (browns, oranges, yellows)
- Script fonts for headings
- Decorative dividers between posts

### Technical Documentation

A clear, readable design for technical content:

- High contrast for readability
- Monospace fonts for code
- Table of contents for navigation
- Expandable code blocks
- Syntax highlighting with technical theme

## Conclusion

Personalizing your Yocto blog is limited only by your creativity. By understanding the basic structure and making thoughtful modifications to the CSS, HTML, and JavaScript files, you can transform the default blog into a unique reflection of your personality and content.

Remember to test your customizations across different devices and browsers to ensure a consistent experience for all your readers. Happy customizing!
