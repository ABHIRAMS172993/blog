import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

function GoogleLoginButton() {

    const handleSuccess = async (credentialResponse) => {

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/google-login/",
                {
                    token: credentialResponse.credential
                }
            );

            console.log(response.data);
            console.log(response.data.first_name)

            localStorage.setItem(
                "access",
                response.data.access
            );

            localStorage.setItem(
                "refresh",
                response.data.refresh
            );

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