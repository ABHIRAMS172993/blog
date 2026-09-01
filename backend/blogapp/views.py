import razorpay
import traceback
from datetime import timedelta
from django.conf import settings
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.utils import timezone
from google.auth.transport import requests
from google.oauth2 import id_token
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.generics import get_object_or_404
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken

from .models import BlogModel, Comment, Payment, Subscription
from .serializers import (
    BlogSerializer,
    CommentSerializer,
    LoginSerializer,
    LogoutSerializer,
    RegisterSerializer,
)

# ----------------- BLOG VIEWS ----------------- #

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def view_blog(request):
    blogs = BlogModel.objects.all().order_by('-created_at')
    serializer = BlogSerializer(blogs, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def view_blog_user(request):
    blogs = BlogModel.objects.filter(author=request.user).order_by('-created_at')
    serializer = BlogSerializer(blogs, many=True)
    return Response(serializer.data)

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_blog(request):
    serializer = BlogSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(author=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_blog_user(request):
    serializer = BlogSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(author=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def blog_detail(request, id):
    blog = get_object_or_404(BlogModel, id=id)
    serializer = BlogSerializer(blog)
    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def edit_blog(request, id):
    blog = get_object_or_404(BlogModel, id=id)
    if blog.author != request.user:
        return Response({"error": "You do not have permission to edit this post."}, status=status.HTTP_403_FORBIDDEN)
    
    serializer = BlogSerializer(blog, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_blog(request, id):
    blog = get_object_or_404(BlogModel, id=id)
    if blog.author != request.user:
        return Response(
            {"error": "You do not have permission to delete this post."}, 
            status=status.HTTP_403_FORBIDDEN
        )
    
    blog.delete()
    return Response({"message": "Blog deleted successfully"}, status=status.HTTP_200_OK)

from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from .models import BlogModel
from .serializers import CommentSerializer

# ----------------- COMMENT VIEWS ----------------- #

@api_view(['GET', 'POST', 'DELETE'])
@permission_classes([IsAuthenticatedOrReadOnly])
def blog_comments(request, id):
    # 1. GET: List comments for a blog post (id = blog_id)
    if request.method == 'GET':
        blog = get_object_or_404(BlogModel, id=id)
        comments = blog.comments.all().order_by('-created_at')
        serializer = CommentSerializer(comments, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    # 2. POST: Add a new comment to a blog post (id = blog_id)
    elif request.method == 'POST':
        blog = get_object_or_404(BlogModel, id=id)
        serializer = CommentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user, blog=blog)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    # 3. DELETE: Remove a comment by its ID (id = comment_id)
    elif request.method == 'DELETE':
        comment = get_object_or_404(Comment, id=id)
        if comment.user != request.user and comment.blog.author != request.user:
            return Response(
                {"error": "You do not have permission to delete this comment."},
                status=status.HTTP_403_FORBIDDEN
            )
        comment.delete()
        return Response({"message": "Comment deleted successfully."}, status=status.HTTP_200_OK)


    
# ----------------- AUTH VIEWS ----------------- #

@api_view(['POST'])
@permission_classes([AllowAny])
def register_login(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def user_login(request):
    serializer = LoginSerializer(data=request.data)
    if serializer.is_valid():
        username = serializer.validated_data["username"]
        password = serializer.validated_data["password"]
        user = authenticate(username=username, password=password)

        if user:
            refresh = RefreshToken.for_user(user)
            return Response({
                "access": str(refresh.access_token),
                "refresh": str(refresh),
                "message": f"Login Successful. User: {user.username}"
            })

    return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def user_logout(request):
    serializer = LogoutSerializer(data=request.data)
    if serializer.is_valid():
        try:
            token = RefreshToken(serializer.validated_data["refresh"])
            token.blacklist()
            return Response({"message": "Logged out successfully"}, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(["POST"])
@permission_classes([AllowAny])
def google_login(request):
    try:
        token = request.data.get("token")
        idinfo = id_token.verify_oauth2_token(
            token,
            requests.Request(),
            settings.GOOGLE_CLIENT_ID,
            clock_skew_in_seconds=10
        )

        email = idinfo["email"]
        first_name = idinfo.get("given_name", "")
        last_name = idinfo.get("family_name", "")
        picture = idinfo.get("picture", "")

        user, _ = User.objects.get_or_create(
            username=email,
            defaults={
                "email": email,
                "first_name": first_name,
                "last_name": last_name,
            }
        )

        refresh = RefreshToken.for_user(user)
        return Response({
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "username": first_name or user.username,
            "picture": picture,
        })
    except Exception as e:
        traceback.print_exc()
        return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)

# ----------------- PAYMENTS & PROFILE ----------------- #

client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_order(request):
    amount = 19900  # ₹199
    order = client.order.create({
        "amount": amount,
        "currency": "INR",
        "payment_capture": 1
    })

    Payment.objects.create(
        user=request.user,
        razorpay_order_id=order["id"],
        amount=amount / 100
    )

    return Response({
        "order_id": order["id"],
        "amount": amount,
        "key": settings.RAZORPAY_KEY_ID
    })

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def verify_payment(request):
    order_id = request.data["razorpay_order_id"]
    payment_id = request.data["razorpay_payment_id"]
    signature = request.data["razorpay_signature"]

    client.utility.verify_payment_signature({
        "razorpay_order_id": order_id,
        "razorpay_payment_id": payment_id,
        "razorpay_signature": signature,
    })

    payment = Payment.objects.get(razorpay_order_id=order_id)
    payment.razorpay_payment_id = payment_id
    payment.razorpay_signature = signature
    payment.status = "Success"
    payment.save()

    subscription, created = Subscription.objects.get_or_create(
        user=request.user,
        defaults={
            "plan": "MONTHLY",
            "is_active": True,
            "end_date": timezone.now() + timedelta(days=30),
        },
    )

    if not created:
        subscription.plan = "MONTHLY"
        subscription.is_active = True
        subscription.end_date = timezone.now() + timedelta(days=30)
        subscription.save()

    return Response({"message": "Payment Successful"})

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):
    blogs = BlogModel.objects.filter(author=request.user)
    return Response({
        "count": blogs.count(),
        "user": {
            "id": request.user.id,
            "username": request.user.username,
            "first_name": request.user.first_name,
            "last_name": request.user.last_name,
            "email": request.user.email,
        },
    }, status=status.HTTP_200_OK)