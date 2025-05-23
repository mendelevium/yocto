/*
 * Utility script to update the blog_list.json file
 * This can be run to scan the _posts directory and generate a new blog_list.json file
 */

// Require the file system module
const fs = require('fs');
const path = require('path');

// Directory containing the posts
const postsDir = path.join(__dirname, '_posts');
// Path to the blog list JSON file
const blogListPath = path.join(__dirname, 'blog_list.json');

// Scan the posts directory
function scanPosts() {
    console.log('Scanning posts directory...');
    
    // Get all markdown files in the _posts directory
    const files = fs.readdirSync(postsDir)
        .filter(file => file.endsWith('.md'));
    
    const posts = [];
    
    // Process each markdown file
    files.forEach(file => {
        try {
            // Read file content
            const content = fs.readFileSync(path.join(postsDir, file), 'utf8');
            
            // Extract title from the first # heading
            const titleMatch = content.match(/^# (.*?)$/m);
            const title = titleMatch ? titleMatch[1] : file.replace('.md', '');
            
            // Extract date from filename (format: YYYY-MM-DD_title.md)
            const dateMatch = file.match(/^(\d{4}-\d{2}-\d{2})/);
            const date = dateMatch ? dateMatch[1] : 'Unknown';
            
            // Add to posts array
            posts.push({
                file: file,
                title: title,
                date: date
            });
            
            console.log(`Processed: ${file}`);
        } catch (error) {
            console.error(`Error processing ${file}:`, error);
        }
    });
    
    return posts;
}

// Update the blog list JSON file
function updateBlogList() {
    // Scan posts
    const posts = scanPosts();
    
    // Sort posts by date (newest first)
    posts.sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
    });
    
    // Create blog list object
    const blogList = {
        posts: posts
    };
    
    // Write to blog_list.json
    fs.writeFileSync(blogListPath, JSON.stringify(blogList, null, 2));
    
    console.log(`Blog list updated with ${posts.length} posts.`);
}

// Execute the update
updateBlogList();