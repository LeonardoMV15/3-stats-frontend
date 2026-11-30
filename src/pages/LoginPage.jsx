import { Link } from "react-router-dom";


function LoginPage(){
    return(
        <div>
            <div>
            <h1> Login into your account</h1>
            </div>
            <div>
                   <label>Name</label>
                <input type="text" placeholder="email" />
                   <label>Name</label>
                <input type="text" placeholder="password" />
                
            </div>
            <div>
                <p>Login into your account and check yours results </p>
                <button>Login</button>
                <p>Dont have an account? <Link to={"/signup"}>Signup</Link></p>
            </div>
        </div>
    )
}

export default LoginPage