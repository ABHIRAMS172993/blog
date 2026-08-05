import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useNavigate } from "react-router-dom";   

function GoogleLoginButton() {

    const navigate = useNavigate();

    const handleSuccess = async (credentialResponse) => {

        try {

            const response = await axios.post("http://127.0.0.1:8000/google-login/", {
                token: credentialResponse.credential,
            });


            localStorage.setItem(
                "access",
                response.data.access
            );

            localStorage.setItem(
                "refresh",
                response.data.refresh
            );

            navigate("/home");

        }

        catch(error){

            console.log(error.response);

        }

    };

    return (

        <GoogleLogin

            onSuccess={handleSuccess}

            onError={() => {

                console.log("Login Failed");

            }}

        />

    );

}

export default GoogleLoginButton;