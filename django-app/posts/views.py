from django.shortcuts import render, get_object_or_404, redirect
from django.contrib.auth.decorators import login_required
from django.core.paginator import Paginator
from .models import Post
from django.contrib import messages

def post_list(request):
    posts_list = Post.objects.all().select_related('author')
    paginator = Paginator(posts_list, 10)
    page_number = request.GET.get('page')
    posts = paginator.get_page(page_number)
    return render(request, 'posts/index.html', {'posts': posts})

def post_detail(request, pk):
    post = get_object_or_404(Post, pk=pk)
    return render(request, 'posts/detail.html', {'post': post})

@login_required
def post_create(request):
    if request.method == 'POST':
        title = request.POST['title']
        content = request.POST['content']
        post = Post.objects.create(title=title, content=content, author=request.user)
        messages.success(request, 'Post created successfully!')
        return redirect('posts:index')
    return render(request, 'posts/create.html')

@login_required
def post_edit(request, pk):
    post = get_object_or_404(Post, pk=pk)
    if post.author != request.user:
        messages.error(request, 'You can only edit your own posts!')
        return redirect('posts:index')
    
    if request.method == 'POST':
        post.title = request.POST['title']
        post.content = request.POST['content']
        post.save()
        messages.success(request, 'Post updated successfully!')
        return redirect('posts:detail', pk=post.pk)
    
    return render(request, 'posts/edit.html', {'post': post})

@login_required
def post_delete(request, pk):
    post = get_object_or_404(Post, pk=pk)
    if post.author != request.user:
        messages.error(request, 'You can only delete your own posts!')
        return redirect('posts:index')
    
    post.delete()
    messages.success(request, 'Post deleted successfully!')
    return redirect('posts:index')