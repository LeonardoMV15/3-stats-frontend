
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
            tick={{ fill: "white" }}

        />

        <YAxis
          type="category"
          dataKey="name"
          width={130}
          axisLine={false}
          tickLine={false}
            tick={{ fill: "white" }}

        />

        <Tooltip />

        <Bar
          dataKey="percentage"
          fill="#ff7540"
          background={{ fill: "white" }}
          radius={5}
          barSize={6}
        />

      </BarChart>
    </ResponsiveContainer>

    )
}

export default SpotsPorcentage