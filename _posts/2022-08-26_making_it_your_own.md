# Making It Your Own

One of the greatest strengths of Yocto is how easy it is to customize and make it your own. This guide covers the basics of personalizing your Yocto blog to match your style and preferences.

## Customizing the Theme

### Basic Styling

The main appearance of your blog is controlled by the `style.css` file. Here are some key areas you might want to customize:

1. **Colors**: Update the CSS variables at the top of the file to change your color scheme:

```css
:root {
  --bg-color: #ffffff;
  --text-color: #444444;
  --header-bg: #f1f1f1;
  --accent-color: #00A36C;
  /* And more... */
}
```

2. **Typography**: Change the font family, sizes, and line heights:

```css
body {
  font-family: Helvetica, Arial, sans-serif;
  /* Other styles... */
}

h1, h2, h3 {
  font-family: Georgia, serif;
  /* Other styles... */
}
```

### Dark Mode

Yocto comes with built-in dark mode support. You can customize the dark theme by modifying the variables in the `[data-theme="dark"]` section of the CSS:

```css
[data-theme="dark"] {
  --bg-color: #121212;
  --text-color: #e0e0e0;
  --header-bg: #1f1f1f;
  /* And more... */
}
```

## Customizing the Header

### Logo

To replace the default logo:

1. Change the logo class in the header:

```html
<a href="index.html" class="logo fa fa-your-icon-here"></a>
```

You can browse available icons at [Font Awesome](https://fontawesome.com/v4/icons/).

### Navigation Links

Update the header links in `index.html` to point to your preferred pages:

```html
<div id="header">
  <a onclick="displayBlogPosts()" class="header-menu">Blog</a>
  <a href="your-link-here" class="header-menu">Your Link</a>
  <!-- More links... -->
</div>
```

## Customizing the Footer

### Profile Picture

Replace the default profile picture:

1. Add your image to the `assets` folder
2. Update the image src in the footer section of `index.html`:

```html
<img class="rounded" src="assets/your-picture.jpg" alt="Your Name">
```

### Bio and Social Links

Personalize your bio and social links in the footer:

```html
<div class="bio">
  Your Name
  <br>Your Job Title
  <br>Your Interests
</div>
<a href="https://facebook.com/your-profile" class="fa fa-facebook"></a>
<a href="https://twitter.com/your-handle" class="fa fa-twitter"></a>
<!-- More social links... -->
```

## Adding Custom Pages

Beyond blog posts, you might want to add custom pages:

1. Create your page in HTML or Markdown
2. If using Markdown, place it in the `_posts` directory
3. If using HTML, place it anywhere in your project
4. Add a link to your page in the header:

```html
<a onclick="update('content', './your-page.md')" class="header-menu">Your Page</a>
```

## Extending Functionality

### Adding Comments

You can integrate third-party comment systems:

1. Sign up for a service like Disqus
2. Add their embed code to your `index.html` file

### Adding Analytics

Track visitor statistics:

1. Sign up for Google Analytics or a similar service
2. Add their tracking code to your `index.html` file, just before the closing `</body>` tag

## Conclusion

These are just the basics of customizing your Yocto blog. The simple structure makes it easy to adapt to your needs while keeping everything lightweight and fast. For more advanced customizations, check out the new "Personalizing Yocto" post that goes deeper into creating your unique blog experience.
