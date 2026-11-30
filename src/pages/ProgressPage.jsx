import CircularPercentage from "../components/CircularPercentage"
import HorizontalPercentage from "../components/HorizontalPercentage"
import LinearPercentage from "../components/LinearPercentage"

function ProgressPage(){

    const spots = [
  { name: "Left Corner", percentage: 60 },
  { name: "Left Wing", percentage: 50 },
  { name: "Front", percentage: 70 },
  { name: "Right Wing", percentage: 55 },
  { name: "Right Corner", percentage: 65 }
];

const sessions = [
  { date: "14 May", percentage: 42 },
  { date: "16 May", percentage: 46 },
  { date: "18 May", percentage: 45 },
  { date: "20 May", percentage: 52 },
  { date: "22 May", percentage: 55 },
  { date: "24 May", percentage: 60 }
];

    return(
        <div>
            
<CircularPercentage percentage={60} />
<HorizontalPercentage data= {spots} />
<LinearPercentage data={sessions}/>
        </div>
    )
}
export default ProgressPage