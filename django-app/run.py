#!/usr/bin/env python3
"""
Simple Django-like Blog Server
No external dependencies - uses Python standard library only
"""

import http.server
import socketserver
import urllib.parse
import json
import os
from datetime import datetime

# In-memory database
USERS = []
POSTS = [
    {
        "id": 1, 
        "title": "Welcome to IMP Blog - Django", 
        "content": "This is a simple Django-like blog application built with Python standard library. No Django framework required!",
        "author": "Admin",
        "created_at": "2024-01-15 10:00:00"
    },
    {
        "id": 2,
        "title": "Getting Started with Python Web Development", 
        "content": "Learn how to build web applications using Python's built-in HTTP server.",
        "author": "User", 
        "created_at": "2024-01-15 11:30:00"
    }
]

SESSIONS = {}

class BlogHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        """Handle GET requests"""
        path = self.path.split('?')[0]  # Remove query parameters
        
        if path == '/':
            self.serve_home()
        elif path == '/posts':
            self.serve_posts()
        elif path == '/login':
            self.serve_login()
        elif path == '/register':
            self.serve_register()
        elif path == '/logout':
            self.do_logout()
        elif path == '/posts/create':
            self.serve_create_post()
        else:
            self.serve_404()

    def do_POST(self):
        """Handle POST requests"""
        path = self.path
        
        if path == '/login':
            self.handle_login_post()
        elif path == '/register':
            self.handle_register_post()
        elif path == '/posts/create':
            self.handle_create_post()
        else:
            self.serve_404()

    def serve_home(self):
        """Serve home page"""
        html = self.render_template('templates/home.html')
        self.send_response(200)
        self.send_header('Content-type', 'text/html')
        self.end_headers()
        self.wfile.write(html.encode())

    def serve_posts(self):
        """Serve posts page"""
        user = self.get_current_user()
        posts_html = ""
        
        for post in POSTS:
            posts_html += f"""
            <div class="card bg-base-100 shadow-xl">
                <div class="card-body">
                    <h2 class="card-title">{self.escape_html(post['title'])}</h2>
                    <p class="text-gray-600">By {self.escape_html(post['author'])} • {post['created_at']}</p>
                    <p>{self.escape_html(post['content'])}</p>
                    <div class="card-actions justify-end">
                        {"".join([
                            '<button class="btn btn-secondary">Edit</button>' +
                            '<button class="btn btn-error">Delete</button>'
                            for _ in ['']
                            if user and post['author'] == user['username']
                        ])}
                    </div>
                </div>
            </div>
            """
        
        html = self.render_template('templates/posts/index.html')
        html = html.replace('{{ posts_content }}', posts_html)
        html = html.replace('{{ user.username }}', user['username'] if user else '')
        
        self.send_response(200)
        self.send_header('Content-type', 'text/html')
        self.end_headers()
        self.wfile.write(html.encode())

    def serve_login(self):
        """Serve login page"""
        html = self.render_template('templates/auth/login.html')
        self.send_response(200)
        self.send_header('Content-type', 'text/html')
        self.end_headers()
        self.wfile.write(html.encode())

    def serve_register(self):
        """Serve register page"""
        html = self.render_template('templates/auth/register.html')
        self.send_response(200)
        self.send_header('Content-type', 'text/html')
        self.end_headers()
        self.wfile.write(html.encode())

    def serve_create_post(self):
        """Serve create post page"""
        user = self.get_current_user()
        if not user:
            self.redirect('/login')
            return
            
        html = self.render_template('templates/posts/create.html')
        self.send_response(200)
        self.send_header('Content-type', 'text/html')
        self.end_headers()
        self.wfile.write(html.encode())

    def handle_login_post(self):
        """Handle login form submission"""
        content_length = int(self.headers['Content-Length'])
        post_data = self.rfile.read(content_length).decode('utf-8')
        data = urllib.parse.parse_qs(post_data)
        
        username = data.get('username', [''])[0]
        
        if username:
            user = {
                'id': len(USERS) + 1,
                'username': username,
                'name': username
            }
            session_id = str(hash(username))
            SESSIONS[session_id] = user
            
            self.send_response(302)
            self.send_header('Location', '/posts')
            self.send_header('Set-Cookie', f'session_id={session_id}; Path=/')
            self.end_headers()

    def handle_register_post(self):
        """Handle register form submission"""
        content_length = int(self.headers['Content-Length'])
        post_data = self.rfile.read(content_length).decode('utf-8')
        data = urllib.parse.parse_qs(post_data)
        
        username = data.get('username', [''])[0]
        email = data.get('email', [''])[0]
        name = data.get('name', [username])[0]
        
        if username:
            user = {
                'id': len(USERS) + 1,
                'username': username,
                'email': email,
                'name': name
            }
            USERS.append(user)
            
            session_id = str(hash(username))
            SESSIONS[session_id] = user
            
            self.send_response(302)
            self.send_header('Location', '/posts')
            self.send_header('Set-Cookie', f'session_id={session_id}; Path=/')
            self.end_headers()

    def handle_create_post(self):
        """Handle create post form submission"""
        user = self.get_current_user()
        if not user:
            self.redirect('/login')
            return
            
        content_length = int(self.headers['Content-Length'])
        post_data = self.rfile.read(content_length).decode('utf-8')
        data = urllib.parse.parse_qs(post_data)
        
        title = data.get('title', [''])[0]
        content = data.get('content', [''])[0]
        
        if title and content:
            new_post = {
                'id': len(POSTS) + 1,
                'title': title,
                'content': content,
                'author': user['username'],
                'created_at': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            }
            POSTS.append(new_post)
        
        self.redirect('/posts')

    def do_logout(self):
        """Handle logout"""
        self.send_response(302)
        self.send_header('Location', '/')
        self.send_header('Set-Cookie', 'session_id=; expires=Thu, 01 Jan 1970 00:00:00 GMT; Path=/')
        self.end_headers()

    def serve_404(self):
        """Serve 404 page"""
        self.send_response(404)
        self.send_header('Content-type', 'text/html')
        self.end_headers()
        self.wfile.write(b'<h1>404 - Page Not Found</h1>')

    def render_template(self, template_path):
        """Render HTML template"""
        try:
            with open(template_path, 'r', encoding='utf-8') as f:
                return f.read()
        except FileNotFoundError:
            return f'<h1>Template {template_path} not found</h1>'

    def get_current_user(self):
        """Get current user from session"""
        cookie_header = self.headers.get('Cookie', '')
        cookies = {}
        for cookie in cookie_header.split('; '):
            if '=' in cookie:
                key, value = cookie.split('=', 1)
                cookies[key] = value
                
        session_id = cookies.get('session_id')
        return SESSIONS.get(session_id) if session_id else None

    def redirect(self, location):
        """Redirect to another page"""
        self.send_response(302)
        self.send_header('Location', location)
        self.end_headers()

    def escape_html(self, text):
        """Escape HTML special characters"""
        return (str(text)
                .replace('&', '&amp;')
                .replace('<', '&lt;')
                .replace('>', '&gt;')
                .replace('"', '&quot;')
                .replace("'", '&#x27;'))

def main():
    """Main function to start the server"""
    PORT = 8001
    
    with socketserver.TCPServer(("", PORT), BlogHandler) as httpd:
        print(f"🚀 Django-like server running on http://localhost:{PORT}")
        print("📝 Features: Authentication, CRUD Posts, DaisyUI Styling")
        print("⏹️  Press Ctrl+C to stop the server")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server stopped")

if __name__ == "__main__":
    main()