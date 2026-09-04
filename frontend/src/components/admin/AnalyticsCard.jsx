const cards = [

{
title:"Users",
value:"1,258"
},

{
title:"Schemes",
value:"356"
},

{
title:"Views",
value:"21,450"
},

{
title:"Searches",
value:"15,789"
}

];

function AnalyticsCards(){

return(

<div className="grid lg:grid-cols-4 gap-6">

{cards.map(card=>(

<div
key={card.title}
className="bg-white rounded-2xl shadow p-6"
>

<h3 className="text-gray-500">

{card.title}

</h3>

<h1 className="text-4xl font-bold text-red-700 mt-4">

{card.value}

</h1>

</div>

))}

</div>

)

}

export default AnalyticsCards;