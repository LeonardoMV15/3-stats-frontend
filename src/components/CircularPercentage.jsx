import {RadialBarChart,RadialBar,PolarAngleAxis} from "recharts";

function CircularPercentage({ percentage }) {

  const data = [
    { value: percentage }
  ];
    return(
         <RadialBarChart
      width={150}
      height={150}
      innerRadius="80%"
      outerRadius="100%"
      data={data}
      startAngle={90}
      endAngle={-270}
    >
      <PolarAngleAxis
        type="number"
        domain={[0, 100]}
        tick={false}
      />

      <RadialBar
        dataKey="value"
        fill="#ff7540"
        background={{ fill: "#343b35" }}
        cornerRadius={10}
      />

      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="black"
        fontSize={25}
      >
        {percentage}%
      </text>

    </RadialBarChart>
    )
}

export default CircularPercentage