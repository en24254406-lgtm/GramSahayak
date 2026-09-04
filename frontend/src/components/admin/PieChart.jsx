import {
PieChart,
Pie,
Tooltip,
Cell,
ResponsiveContainer
} from "recharts";

const data=[

{
name:"Education",
value:20
},

{
name:"Health",
value:25
},

{
name:"Agriculture",
value:30
},

{
name:"Women",
value:25
}

];

const colors=[
"#dc2626",
"#ea580c",
"#16a34a",
"#2563eb"
];

function CategoryPieChart(){

return(

<div className="bg-white rounded-2xl shadow p-6 h-[350px]">

<h2 className="text-xl font-bold mb-6">

Scheme Categories

</h2>

<ResponsiveContainer>

<PieChart>

<Pie

data={data}

dataKey="value"

label

>

{data.map((entry,index)=>(

<Cell
key={index}
fill={colors[index]}
/>

))}

</Pie>

<Tooltip/>

</PieChart>

</ResponsiveContainer>

</div>

)

}

export default CategoryPieChart;