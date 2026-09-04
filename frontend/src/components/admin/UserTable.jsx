import {
  Eye,
  Pencil,
  Trash2
} from "lucide-react";

const users = [

  {
    id:1,
    name:"Shravani Desai",
    email:"shravanidesai@gmail.com",
    mobile:"9876543210",
    role:"User",
    status:"Active"
  },

  {
    id:2,
    name:"Admin",
    email:"admin@postsahay.com",
    mobile:"9999999999",
    role:"Admin",
    status:"Active"
  }

];

function UserTable(){

    return(

<div className="bg-white rounded-2xl shadow p-6">

<table className="w-full">

<thead>

<tr className="border-b">

<th>Name</th>

<th>Email</th>

<th>Mobile</th>

<th>Role</th>

<th>Status</th>

<th>Action</th>

</tr>

</thead>

<tbody>

{users.map(user=>(

<tr
key={user.id}
className="border-b hover:bg-gray-50"
>

<td className="py-5">{user.name}</td>

<td>{user.email}</td>

<td>{user.mobile}</td>

<td>{user.role}</td>

<td>

<span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">

{user.status}

</span>

</td>

<td>

<div className="flex gap-3 justify-center">

<button>

<Eye className="text-blue-600"/>

</button>

<button>

<Pencil className="text-orange-500"/>

</button>

<button>

<Trash2 className="text-red-600"/>

</button>

</div>

</td>

</tr>

))}

</tbody>

</table>

</div>

    )

}

export default UserTable;