function TopSchemes(){

const schemes=[

{
name:"PM Kisan",
views:5200
},

{
name:"PM Awas",
views:4300
},

{
name:"Ayushman Bharat",
views:3800
}

];

return(

<div className="bg-white rounded-2xl shadow mt-8 p-6">

<h2 className="text-2xl font-bold mb-5">

Most Viewed Schemes

</h2>

<table className="w-full">

<thead>

<tr>

<th>Scheme</th>

<th>Views</th>

</tr>

</thead>

<tbody>

{schemes.map((scheme,index)=>(

<tr
key={index}
className="border-t"
>

<td className="py-4">

{scheme.name}

</td>

<td>

{scheme.views}

</td>

</tr>

))}

</tbody>

</table>

</div>

)

}

export default TopSchemes;