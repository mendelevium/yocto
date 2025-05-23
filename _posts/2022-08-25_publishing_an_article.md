# Publishing an Article

Publishing an article with Yocto is straightforward and follows a simple workflow. This guide will walk you through the process of creating and publishing content.

## Creating a New Post

### File Naming Convention

When creating a new post, follow this naming convention:

```
YYYY-MM-DD_title_of_post.md
```

For example:
```
2022-08-25_publishing_an_article.md
```

This naming pattern helps with organization and allows Yocto to extract the publication date automatically.

### Post Structure

Each post should start with a level 1 heading (`#`) that serves as the title:

```markdown
# Your Post Title

Content goes here...
```

The rest of the file should be written in Markdown format.

## Working with the Blog List

Yocto uses a `blog_list.json` file to manage the list of posts. This file contains information about each post, including:

- File name
- Title
- Publication date

### Updating the Blog List

After creating a new post, you need to update the blog list. You can do this in two ways:

#### 1. Automatic Update

Run the provided utility script:

```bash
node update_blog_list.js
```

This script scans the `_posts` directory and automatically updates `blog_list.json` with information from all available posts.

#### 2. Manual Update

If you prefer, you can manually edit the `blog_list.json` file. Add your new post to the "posts" array:

```json
{
  "posts": [
    {
      "file": "2022-08-25_your_new_post.md",
      "title": "Your New Post",
      "date": "2022-08-25"
    },
    // Other posts...
  ]
}
```

## Updating Existing Posts

To update an existing post:

1. Edit the markdown file in the `_posts` directory
2. If you changed the title, make sure to update it in `blog_list.json`

## Testing Your Post

Before publishing, it's a good idea to test your post locally:

1. Open `index.html` in your browser
2. Click on the "Blog" link to view your post list
3. Click on your new post to verify it displays correctly

## Additional Tips

- Use the preview feature in the admin panel to check how your post will look
- Include images and code blocks to make your posts more engaging
- Use proper Markdown formatting for headings, lists, and emphasis
- Check the [Markdown Tutorial](2022-08-24_markdown_tutorial.html) for formatting guidance

By following this workflow, you can easily manage and publish content on your Yocto blog.
