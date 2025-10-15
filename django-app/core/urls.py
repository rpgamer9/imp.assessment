from django.contrib import admin
from django.urls import path
from django.views.generic import TemplateView
from posts import views as post_views
from users import views as user_views

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # Auth URLs - Simple names
    path('register/', user_views.register, name='register'),
    path('login/', user_views.login_view, name='login'),
    path('logout/', user_views.logout_view, name='logout'),
    
    # Post URLs - Simple names
    path('posts/', post_views.post_list, name='posts'),
    path('posts/create/', post_views.post_create, name='create_post'),
    path('posts/<int:pk>/', post_views.post_detail, name='post_detail'),
    path('posts/<int:pk>/edit/', post_views.post_edit, name='edit_post'),
    path('posts/<int:pk>/delete/', post_views.post_delete, name='delete_post'),
    
    # Home
    path('', TemplateView.as_view(template_name='home.html'), name='home'),
]