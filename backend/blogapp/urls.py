from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import (
    create_blog,
    view_blog,
    edit_blog,
    delete_blog,
    user_login,
    register_login,
    view_blog_user,
    user_logout,
    google_login,
    blog_detail,
    create_order,
    verify_payment,
    profile,
    blog_comments, 
  
)

urlpatterns = [
    # Blog endpoints
    path('', view_blog),
    path('create/', create_blog),
    path('edit/<int:id>/', edit_blog),
    path('delete/<int:id>/', delete_blog),
    path('blog/<int:id>/', blog_detail),

    # Combined Comments endpoint (handles both GET and POST)
    path('blog/<int:id>/comments/', blog_comments),


    # User-specific blog management
    path('view_user/', view_blog_user),
    path('view_create/', create_blog),

    # Authentication & JWT endpoints
    path('register/', register_login),
    path('login/', user_login),
    path('logout/', user_logout),
    path('google-login/', google_login),
    path('api/token/', TokenObtainPairView.as_view()),
    path('api/token/refresh/', TokenRefreshView.as_view()),

    # Payment & Profile endpoints
    path('create-order/', create_order),
    path('verify-payment/', verify_payment),
    path('profile/', profile),
]