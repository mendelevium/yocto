/*
Yocto
*/

// Configure marked to use Prism for syntax highlighting
marked.setOptions({
    highlight: function(code, lang) {
        // Default to plain text if language isn't specified
        lang = lang || 'text';
        
        if (Prism.languages[lang]) {
            const highlighted = Prism.highlight(code, Prism.languages[lang], lang);
            // Add line-numbers class for proper styling
            return '<pre class="line-numbers"><code class="language-' + lang + '">' + 
                   highlighted + '</code></pre>';
        } else {
            // If language isn't supported, still apply line numbers
            return '<pre class="line-numbers"><code class="language-text">' + 
                   code + '</code></pre>';
        }
    },
    breaks: true,
    gfm: true
});

// update a target div (id or #) with a template file or post
function update(div, file) {
    fetch(file)
    .then(response => response.text())
    .then(data => {
        if (file.endsWith('.md')) {
            document.getElementById(div).innerHTML = marked.parse(data);
            // Highlight any code blocks with improved features
            Prism.highlightAll();
        }
        else {
            document.getElementById(div).innerHTML = data;
        }
    });
}

// Load blog posts from JSON file
function fetchBlogList() {
    return fetch('./blog_list.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to load blog list');
            }
            return response.json();
        })
        .catch(error => {
            console.error('Error loading blog list:', error);
            return { posts: [] }; // Return empty array on error
        });
}

// Display blog posts directly in the content area
function displayBlogPosts() {
    // Create loading state
    document.getElementById('content').innerHTML = '<h2>Blog Posts</h2><div id="post-list">Loading posts...</div>';
    
    // Fetch the blog list from JSON
    fetchBlogList()
        .then(data => {
            // Sort posts by date (newest first)
            const sortedPosts = data.posts.sort((a, b) => {
                return new Date(b.date) - new Date(a.date);
            });
            
            // Create header and container for the post list
            let blogHTML = '<h2>Blog Posts</h2><div id="post-list">';
            
            // Build HTML list
            if (sortedPosts.length > 0) {
                blogHTML += '<ul class="post-list">';
                
                sortedPosts.forEach(post => {
                    // Add this post to the list
                    const filePath = './_posts/' + post.file;
                    blogHTML += `<li>
                        <span class="post-date">${post.date}</span>
                        <a href="#" onclick="update('content', '${filePath}'); return false;">${post.title}</a>
                    </li>`;
                });
                
                blogHTML += '</ul>';
            } else {
                blogHTML += '<p>No posts found.</p>';
            }
            
            // Close the container
            blogHTML += '</div>';
            
            // Update the content area with our blog list
            document.getElementById('content').innerHTML = blogHTML;
        });
}

// Load posts for use in templates
function loadPosts(div) {
    // Set loading state
    document.getElementById(div).innerHTML = 'Loading posts...';
    
    // Fetch the blog list from JSON
    fetchBlogList()
        .then(data => {
            // Sort posts by date (newest first)
            const sortedPosts = data.posts.sort((a, b) => {
                return new Date(b.date) - new Date(a.date);
            });
            
            // Start building the HTML for the post list
            let postListHTML = '<ul class="post-list">';
            
            if (sortedPosts.length > 0) {
                sortedPosts.forEach(post => {
                    // Add this post to the HTML
                    const filePath = './_posts/' + post.file;
                    postListHTML += `<li>
                        <span class="post-date">${post.date}</span>
                        <a href="#" onclick="update('content', '${filePath}'); return false;">${post.title}</a>
                    </li>`;
                });
            } else {
                postListHTML += '<li>No posts found.</li>';
            }
            
            // Close the list and update the div
            postListHTML += '</ul>';
            document.getElementById(div).innerHTML = postListHTML;
        })
        .catch(error => {
            console.error('Error in loadPosts:', error);
            document.getElementById(div).innerHTML = '<p>Error loading posts. Please try again later.</p>';
        });
}

// Toggle between light and dark theme
function toggleTheme(isDark) {
    if (isDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        document.getElementById('prism-dark-theme').disabled = false;
    } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        document.getElementById('prism-dark-theme').disabled = true;
    }
}

// Check for saved theme preference or respect system preference
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const themeToggle = document.getElementById('theme-toggle');
    
    if (savedTheme) {
        // Use saved preference
        const isDarkTheme = savedTheme === 'dark';
        toggleTheme(isDarkTheme);
        themeToggle.checked = isDarkTheme;
    } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        toggleTheme(prefersDark);
        themeToggle.checked = prefersDark;
    }
    
    // Listen for changes to system preference
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (!localStorage.getItem('theme')) {
            const isDark = e.matches;
            toggleTheme(isDark);
            themeToggle.checked = isDark;
        }
    });
    
    // Add event listener for toggle
    themeToggle.addEventListener('change', function() {
        toggleTheme(this.checked);
    });
}

// Run once at the first page load
window.onload = function() {
    // Initialize theme
    initTheme();
    
    // Load default content
    update('content', './_posts/default.md');
    
    // Highlight any code blocks with delay to ensure content is loaded
    setTimeout(() => {
        Prism.highlightAll();
    }, 500);
};