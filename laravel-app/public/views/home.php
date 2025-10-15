<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>IMP Blog - Laravel</title>
    <link href="https://cdn.jsdelivr.net/npm/daisyui@4.12.10/dist/full.min.css" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="min-h-screen bg-base-200">
    <div class="navbar bg-base-100 shadow-lg">
        <div class="navbar-start">
            <a href="/" class="btn btn-ghost text-xl">IMP Blog - Laravel</a>
        </div>
        <div class="navbar-end">
            <?php if (isset($_SESSION['user'])): ?>
                <span class="mr-4">Hello, <?= htmlspecialchars($_SESSION['user']['name']) ?></span>
                <a href="/logout" class="btn btn-outline btn-error">Logout</a>
            <?php else: ?>
                <a href="/login" class="btn btn-ghost">Login</a>
                <a href="/register" class="btn btn-primary">Register</a>
            <?php endif; ?>
        </div>
    </div>

    <div class="hero min-h-[60vh] bg-base-100">
        <div class="hero-content text-center">
            <div class="max-w-md">
                <h1 class="text-5xl font-bold">Welcome to IMP Blog</h1>
                <p class="py-6">Laravel Implementation - Simple Version with Authentication & CRUD</p>
                <a href="/posts" class="btn btn-primary">Browse Posts</a>
                <?php if (!isset($_SESSION['user'])): ?>
                    <a href="/register" class="btn btn-secondary ml-2">Get Started</a>
                <?php endif; ?>
            </div>
        </div>
    </div>

    <div class="container mx-auto px-4 py-12">
        <h2 class="text-3xl font-bold text-center mb-8">Features</h2>
        <div class="grid md:grid-cols-3 gap-6">
            <div class="card bg-base-100 shadow-xl">
                <div class="card-body">
                    <h3 class="card-title">Authentication</h3>
                    <p>User registration and login system</p>
                </div>
            </div>
            <div class="card bg-base-100 shadow-xl">
                <div class="card-body">
                    <h3 class="card-title">CRUD Posts</h3>
                    <p>Create, read, update, and delete blog posts</p>
                </div>
            </div>
            <div class="card bg-base-100 shadow-xl">
                <div class="card-body">
                    <h3 class="card-title">Responsive UI</h3>
                    <p>Beautiful design with DaisyUI components</p>
                </div>
            </div>
        </div>
    </div>
</body>
</html>