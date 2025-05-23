# Markdown Tutorial

This guide will help you understand how to use Markdown in your Yocto blog posts.

## Basic Formatting

### Headers

You can create headers using the `#` symbol:

```markdown
# Header 1
## Header 2
### Header 3
#### Header 4
##### Header 5
###### Header 6
```

### Text Formatting

You can make text **bold** using `**bold**` or *italic* using `*italic*`.

You can also create ~~strikethrough~~ text using `~~strikethrough~~`.

### Lists

Unordered lists use asterisks, plus, or hyphens:

```markdown
* Item 1
* Item 2
  * Subitem 2.1
  * Subitem 2.2
```

Ordered lists use numbers:

```markdown
1. First item
2. Second item
3. Third item
```

## Code Blocks

### Inline Code

You can add `inline code` using backticks (`).

### Code Blocks

You can create code blocks with syntax highlighting by specifying the language:

```javascript
function helloWorld() {
  console.log("Hello, world!");
}

// Call the function
helloWorld();
```

```python
def hello_world():
    print("Hello, world!")
    
# Call the function
hello_world()
```

```css
body {
  font-family: sans-serif;
  line-height: 1.5;
  color: #333;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}
```

## Links and Images

### Links

You can create [links](https://example.com) using `[link text](URL)`.

### Images

You can add images using the following syntax:

```markdown
![Alt text](image-url)
```

## Blockquotes

You can create blockquotes using the `>` symbol:

> This is a blockquote.
> 
> It can span multiple lines.

## Tables

You can create tables using pipes and dashes:

| Header 1 | Header 2 | Header 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |

## Horizontal Rules

You can create horizontal rules using three dashes, asterisks, or underscores:

---

## Conclusion

Markdown is a simple and powerful way to format your blog posts. With these basics, you're ready to create beautiful content for your Yocto blog!
