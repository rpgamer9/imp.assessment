<?php
session_start();

// Set default timezone
date_default_timezone_set('UTC');

// Simple routing
$request_uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

// Initialize session data if not exists
if (!isset($_SESSION['posts'])) {
    $_SESSION['posts'] = [
        ['id' => 1, 'title' => 'Welcome to IMP Blog - Laravel', 'content' => 'This is a simple Laravel-like blog application with authentication and CRUD functionality.', 'author' => 'Admin', 'created_at' => date('Y-m-d H:i:s')],
        ['id' => 2, 'title' => 'Getting Started with Web Development', 'content' => 'Learn how to build modern web applications with different frameworks.', 'author' => 'User', 'created_at' => date('Y-m-d H:i:s')]
    ];
}

if (!isset($_SESSION['users'])) {
    $_SESSION['users'] = [];
}

// Simple template function
function render_template($template, $data = []) {
    extract($data);
    ob_start();
    include $template;
    return ob_get_clean();
}

// Routes
switch ($request_uri) {
    case '/':
        $html = render_template('views/home.php');
        send_response($html);
        break;
        
    case '/posts':
        $user = $_SESSION['user'] ?? null;
        $html = render_template('views/posts/index.php', [
            'posts' => $_SESSION['posts'],
            'user' => $user
        ]);
        send_response($html);
        break;
        
    case '/login':
        if ($method === 'POST') {
            handle_login();
        } else {
            $html = render_template('views/auth/login.php');
            send_response($html);
        }
        break;
        
    case '/register':
        if ($method === 'POST') {
            handle_register();
        } else {
            $html = render_template('views/auth/register.php');
            send_response($html);
        }
        break;
        
    case '/logout':
        handle_logout();
        break;
        
    case '/posts/create':
        if ($method === 'POST') {
            handle_create_post();
        } else {
            $user = $_SESSION['user'] ?? null;
            if (!$user) {
                redirect('/login');
            }
            $html = render_template('views/posts/create.php');
            send_response($html);
        }
        break;
        
    default:
        http_response_code(404);
        echo "Page not found";
        break;
}

function handle_login() {
    $username = $_POST['username'] ?? '';
    
    if ($username) {
        $_SESSION['user'] = [
            'id' => count($_SESSION['users']) + 1,
            'username' => $username,
            'name' => $username
        ];
        $_SESSION['users'][] = $_SESSION['user'];
    }
    
    redirect('/posts');
}

function handle_register() {
    $username = $_POST['username'] ?? '';
    $email = $_POST['email'] ?? '';
    $name = $_POST['name'] ?? $username;
    
    if ($username) {
        $user = [
            'id' => count($_SESSION['users']) + 1,
            'username' => $username,
            'email' => $email,
            'name' => $name
        ];
        $_SESSION['users'][] = $user;
        $_SESSION['user'] = $user;
    }
    
    redirect('/posts');
}

function handle_logout() {
    session_destroy();
    redirect('/');
}

function handle_create_post() {
    $user = $_SESSION['user'] ?? null;
    if (!$user) {
        redirect('/login');
    }
    
    $title = $_POST['title'] ?? '';
    $content = $_POST['content'] ?? '';
    
    if ($title && $content) {
        $new_post = [
            'id' => count($_SESSION['posts']) + 1,
            'title' => $title,
            'content' => $content,
            'author' => $user['name'],
            'created_at' => date('Y-m-d H:i:s')
        ];
        $_SESSION['posts'][] = $new_post;
    }
    
    redirect('/posts');
}

function send_response($content, $status_code = 200) {
    http_response_code($status_code);
    header('Content-Type: text/html; charset=utf-8');
    echo $content;
    exit;
}

function redirect($url) {
    header("Location: $url");
    exit;
}