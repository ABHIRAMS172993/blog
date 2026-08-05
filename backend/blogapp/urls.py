from .views import create_blog,view_blog,edit_blog,delete_blog,user_login,register_login,view_blog_user,user_logout,google_login,view_blog_user,create_blog_user,blog_detail,create_order,verify_payment,profile
from rest_framework_simplejwt import views as jwt_views
from rest_framework_simplejwt.views import TokenObtainPairView,TokenRefreshView
from django.urls import path

urlpatterns = [
   path('',view_blog),
   path('create/',create_blog),
   path('edit/<int:id>/',edit_blog),
   path('delete/<int:id>/',delete_blog),
   path('blog/<int:id>/',blog_detail),
   path('register/',register_login),
   path('login/',user_login),
   path('logout/',user_logout),
   path("api/token/", TokenObtainPairView.as_view()),
    path("api/token/refresh/", TokenRefreshView.as_view()),
    path("google-login/", google_login),
    path("view_user/",view_blog_user),
    path("view_create/",create_blog_user),
    path("create-order/", create_order),
path("verify-payment/", verify_payment),
path("profile/",profile),

]