
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip
} from "recharts";

function SpotsPorcentage ({data}){

    return(
          <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} layout="vertical">

        <XAxis
          type="number"
          domain={[0, 100]}
          hide
        />

        <YAxis
          type="category"
          dataKey="name"
          width={130}
          axisLine={false}
          tickLine={false}
        />

        <Tooltip />

        <Bar
          dataKey="percentage"
          fill="#ff7540"
          background={{ fill: "#343b35" }}
          radius={5}
          barSize={6}
        />

      </BarChart>
    </ResponsiveContainer>

    )
}

export default SpotsPorcentage