import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList
} from "recharts";


function LinearPercentage({data}){
    return( 
        <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={data} margin={{ top: 25, right: 20 }}>

        <CartesianGrid
          vertical={false}
          stroke="white"
        />

        <XAxis
          dataKey="date"
          axisLine={false}
          tickLine={false}
            tick={{ fill: "white" }}

        />

        <YAxis
          domain={[0, 100]}
          tickFormatter={(value) => `${value}%`}
          axisLine={false}
          tickLine={false}
            tick={{ fill: "white" }}

        />

        <Tooltip />

        <Area
          type="linear"
          dataKey="percentage"
          stroke="#ff7540"
          strokeWidth={2}
          fill="#ff7540"
          fillOpacity={0.1}
          dot={{ r: 4, fill: "#ff7540" }}
        >
          <LabelList
            dataKey="percentage"
            position="top"
            fill="white"
            formatter={(value) => `${value}%`}
          />
        </Area>

      </AreaChart>
    </ResponsiveContainer>
    )
}

export default LinearPercentage