import NavBar from "../components/NavBar"
import HomeCalculate from "../components/HomeCalculate"
import "../style/homePage.css"
import BasketballCourt from "../components/BasketballCourt"


function homePage (){

    return(
        <div >
            
            <div className="home-page">
                <NavBar/>
            <HomeCalculate/>
            </div>
            <div>
                <BasketballCourt/>
            </div>
        </div>
    )
}

export default homePage