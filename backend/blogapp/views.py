from django.shortcuts import render,redirect
from rest_framework.response import Response
from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated,AllowAny
from rest_framework_simplejwt.tokens import RefreshToken
from .models import BlogModel,Payment,Subscription
from .serializers import BlogSerializer,RegisterSerializer,LoginSerializer,LogoutSerializer
from rest_framework import status
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from google.oauth2 import id_token
from google.auth.transport import requests
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.models import User
from django.conf import settings
import razorpay
from django.utils import timezone
from datetime import timedelta



# Create your views here.


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def view_blog(request):
    blogs = BlogModel.objects.all()
    serializer = BlogSerializer(blogs,many = True)
    return Response(serializer.data)


# view only user's blogs
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def view_blog_user(request):
    blogs = BlogModel.objects.filter(author = request.user)
    serializer = BlogSerializer(blogs,many = True)
    return Response(serializer.data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_blog(request):
    serializer = BlogSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save(author=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

@api_view(['PUT'])

def edit_blog(request,id):
    try:
        blog = BlogModel.objects.get(id=id)
    except BlogModel.DoesNotExist:
        return Response(status = status.HTTP_404_NOT_FOUND)
    
    serializer = BlogSerializer(blog,data = request.data,partial =True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
def delete_blog(request,id):
    try:
        blog = BlogModel.objects.get(id=id)
    except BlogModel.DoesNotExist:
        return Response({'error':f"Blog with id {id} not found"})
    
    blog.delete()
    return redirect('/')

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def blog_detail(request,id):
    try:
        blog = BlogModel.objects.get(id=id)
        serializer = BlogSerializer(blog)
        return Response(serializer.data)
    
    except BlogModel.DoesNotExist:
        return Response({"error":"Blog not found"},status=status.HTTP_404_NOT_FOUND)

    

@api_view(['POST'])
@permission_classes([AllowAny])
def register_login(request):
    serializer = RegisterSerializer(data = request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data,status=status.HTTP_201_CREATED)
    return Response(serializer.errors,status = status.HTTP_400_BAD_REQUEST)
    
from rest_framework_simplejwt.tokens import RefreshToken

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
                "message": f"Login Successfull.User:{user}"
            })
        

    return Response(
        {"error": "Invalid credentials"},
        status=status.HTTP_401_UNAUTHORIZED
    )
        

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def user_logout(request):
    serializer = LogoutSerializer(data=request.data)

    if serializer.is_valid():
        refresh_token = serializer.validated_data["refresh"]

        try:
            token = RefreshToken(refresh_token)
            token.blacklist()

            return Response(
                {"message": "Logged out successfully"},
                status=status.HTTP_200_OK
            )

        except Exception as e:
            print(e)  # This will appear in the Django terminal

            return Response(
                {"error": str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



from google.oauth2 import id_token
from google.auth.transport import requests
from django.conf import settings
from django.contrib.auth.models import User
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
import traceback


@api_view(["POST"])
@permission_classes([AllowAny])
def google_login(request):

    try:
        token = request.data.get("token")
        print("Received token:", token)

        print("GOOGLE_CLIENT_ID =", settings.GOOGLE_CLIENT_ID)

        idinfo = id_token.verify_oauth2_token(
            token,
            requests.Request(),
            settings.GOOGLE_CLIENT_ID,
            clock_skew_in_seconds=10

        )

        print("Google response:", idinfo)

        email = idinfo["email"]
        first_name = idinfo.get("given_name", "")
        last_name = idinfo.get("family_name", "")
        picture = idinfo.get("picture", "")

        user, created = User.objects.get_or_create(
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
            "username": first_name,
            "picture": picture,
        })

    except Exception as e:
        traceback.print_exc()
        print("ERROR:", repr(e))

        return Response(
            {"error": str(e)},
            status=400
        )


    

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_blog_user(request):
    serializer = BlogSerializer(data=request.data)
    if serializer.is_valid():
        # serializer.save(author=request.user)
        serializer.save(author=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])

def edit_blog(request,id):
    try:
        blog = BlogModel.objects.get(id=id)
    except BlogModel.DoesNotExist:
        return Response(status = status.HTTP_404_NOT_FOUND)
    
    serializer = BlogSerializer(blog,data = request.data,partial =True)
    if serializer.is_valid():
        serializer.save(author = request.user)
        return Response(serializer.data)
    return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)



client = razorpay.Client(
    auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET)
)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_order(request):

    amount = 19900        # ₹199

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

    blogs = BlogModel.objects.filter(author = request.user)
    return Response(
    {
        "count": blogs.count(),
        "user": {
            "id": request.user.id,
            "username": request.user.username,
            "first_name": request.user.first_name,
            "last_name": request.user.last_name,
            "email": request.user.email,
        },
    },
    status=status.HTTP_200_OK,
    )


# {
#   "username": "AbhiramS",
#   "email": "abhi@gmail.com",
#   "password": "Abhi@12Chediroad"
# }