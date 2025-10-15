<?php
$posts = $posts ?? [];
$user = $user ?? null;
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>All Posts - IMP Blog</title>
    <link href="https://cdn.jsdelivr.net/npm/daisyui@4.12.10/dist/full.min.css" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="min-h-screen bg-base-200">
    <div class="navbar bg-base-100 shadow-lg">
        <div class="navbar-start">
            <a href="/" class="btn btn-ghost text-xl">IMP Blog</a>
        </div>
        <div class="navbar-center hidden lg:flex">
            <ul class="menu menu-horizontal px-1">
                <li><a href="/posts">All Posts</a></li>
                <?php if ($user): ?>
                    <li><a href="/posts/create">Create Post</a></li>
                <?php endif; ?>
            </ul>
        </div>
        <div class="navbar-end">
            <?php if ($user): ?>
                <span class="mr-4">Hello, <?= htmlspecialchars($user['name']) ?></span>
                <a href="/logout" class="btn btn-outline btn-error">Logout</a>
            <?php else: ?>
                <a href="/login" class="btn btn-ghost">Login</a>
                <a href="/register" class="btn btn-primary">Register</a>
            <?php endif; ?>
        </div>
    </div>

    <div class="container mx-auto px-4 py-8">
        <div class="flex justify-between items-center mb-6">
            <h1 class="text-3xl font-bold">All Posts</h1>
            <?php if ($user): ?>
                <a href="/posts/create" class="btn btn-primary">Create Post</a>
            <?php endif; ?>
        </div>

        <div class="grid gap-6">
            <?php if (empty($posts)): ?>
                <div class="text-center py-8">
                    <p class="text-lg text-gray-600">No posts yet. Be the first to create one!</p>
                    <?php if ($user): ?>
                        <a href="/posts/create" class="btn btn-primary mt-4">Create First Post</a>
                    <?php else: ?>
                        <a href="/register" class="btn btn-primary mt-4">Register to Create Posts</a>
                    <?php endif; ?>
                </div>
            <?php else: ?>
                <?php foreach ($posts as $post): ?>
                    <div class="card bg-base-100 shadow-xl">
                        <div class="card-body">
                            <h2 class="card-title"><?= htmlspecialchars($post['title']) ?></h2>
                            <p class="text-gray-600">
                                By <?= htmlspecialchars($post['author']) ?> • 
                                <?= date('M d, Y', strtotime($post['created_at'])) ?>
                            </p>
                            <p><?= htmlspecialchars($post['content']) ?></p>
                            <div class="card-actions justify-end">
                                <?php if ($user && $post['author'] === $user['name']): ?>
                                    <button class="btn btn-secondary">Edit</button>
                                    <button class="btn btn-error">Delete</button>
                                <?php endif; ?>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
    </div>
</body>
</html>