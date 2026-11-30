
import { Link } from "react-router-dom";


function Signup (){

    return(
        <div>
            <div>
            <h3>Start your story</h3>
            <h1>Create ypur account</h1>
            <h3>sign up</h3>

            </div>
            <div>
                <label>Name</label>
                <input type="text" placeholder="name" />
                   <label>email</label>
                <input type="text" placeholder="email" />
                   <label>Password</label>
                <input type="text" placeholder="password" />
                
            </div>
            <div>
                <p>create an account to store your results and see your improvement</p>
                <button>Sign up</button>
                <p>Already have an account?  <Link to={"/login"}>Login</Link></p>
            </div>
        </div>
    )
}
export default Signup