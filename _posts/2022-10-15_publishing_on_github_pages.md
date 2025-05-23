# Publishing on GitHub Pages

GitHub Pages offers a free and straightforward way to host your Yocto blog online. This guide will walk you through the process of setting up your blog on GitHub Pages from start to finish.

## What is GitHub Pages?

GitHub Pages is a static site hosting service that takes files directly from a repository on GitHub. It's perfect for hosting blogs, project documentation, or personal websites. The best part? It's completely free for public repositories.

## Prerequisites

Before we begin, you'll need:

1. A GitHub account
2. Basic knowledge of Git
3. Your Yocto blog files ready to publish

## Step-by-Step Guide

### 1. Create a New GitHub Repository

First, you need to create a repository to host your blog:

1. Log in to your GitHub account
2. Click the "+" icon in the top-right corner
3. Select "New repository"
4. Name your repository: `yourusername.github.io` (replace "yourusername" with your actual GitHub username)
5. Make sure the repository is set to "Public"
6. Click "Create repository"

Using this specific naming pattern (`username.github.io`) will make your site available at `https://username.github.io/`.

### 2. Prepare Your Yocto Files

Make sure your Yocto blog is ready for publishing:

1. Ensure all your posts are in the `_posts` directory
2. Update your `blog_list.json` file by running `node update_blog_list.js`
3. Test your blog locally to make sure everything works correctly

### 3. Push Your Files to GitHub

Now, you'll need to push your Yocto blog files to your new repository:

```bash
# Navigate to your Yocto blog directory
cd path/to/your/yocto-blog

# Initialize Git repository (if not already initialized)
git init

# Add all files
git add .

# Commit the files
git commit -m "Initial commit"

# Add GitHub as remote
git remote add origin https://github.com/yourusername/yourusername.github.io.git

# Push to GitHub
git push -u origin main
```

Note: If your default branch is named "master" instead of "main", replace "main" with "master" in the last command.

### 4. Configure GitHub Pages

After pushing your files:

1. Go to your repository on GitHub
2. Click "Settings"
3. Scroll down to the "GitHub Pages" section
4. Under "Source", select "main" branch (or "master" if that's what you're using)
5. Click "Save"

GitHub will show you a message with the URL where your site is published (usually `https://yourusername.github.io/`).

### 5. Wait for Deployment

GitHub needs a few minutes to build and deploy your site. After waiting, visit the URL provided to see your Yocto blog online!

## Using a Custom Domain (Optional)

If you have your own domain name, you can use it with GitHub Pages:

1. In your repository's "Settings" page, go to "GitHub Pages"
2. Under "Custom domain", enter your domain name
3. Click "Save"
4. Configure your domain's DNS settings:
   - For an apex domain (example.com), create A records pointing to GitHub's IP addresses
   - For a subdomain (blog.example.com), create a CNAME record pointing to `yourusername.github.io`

Detailed DNS configuration instructions can be found in [GitHub's documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

## Updating Your Blog

To update your blog after it's published:

1. Create or edit posts in the `_posts` directory
2. Update `blog_list.json` using the update script
3. Commit and push your changes to GitHub:

```bash
git add .
git commit -m "Update blog content"
git push
```

GitHub will automatically rebuild and deploy your site with the changes.

## Benefits of GitHub Pages

- **Free hosting**: No cost for hosting your blog
- **Automatic versioning**: All changes are tracked
- **Easy collaboration**: Others can contribute through pull requests
- **Custom domains**: Use your own domain name
- **SSL/TLS**: Free HTTPS for secure connections

## Troubleshooting

If your site isn't appearing correctly:

1. Check for any build errors in the "Actions" tab of your repository
2. Verify that your repository name follows the correct format
3. Make sure your files are in the root of the repository
4. Check that your HTML, CSS, and JavaScript files don't contain errors

## Conclusion

GitHub Pages provides an excellent platform for hosting your Yocto blog. By following these steps, you can have your blog up and running in minutes, with all the benefits of version control and free hosting.

Once published, share your blog with the world and continue adding new content through the simple Git workflow.
