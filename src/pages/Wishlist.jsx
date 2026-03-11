import React,{useEffect,useState} from "react";
import {getWishlist} from "../services/api";

const Wishlist = () => {

const [list,setList]=useState([]);

useEffect(()=>{
load();
},[]);

const load = async()=>{
const data = await getWishlist();
setList(data);
};

return(
<div className="p-10">

<h1 className="text-3xl mb-6">Wishlist</h1>

{list.map(p=>(
<div key={p.id} className="bg-white shadow p-4 mb-4">

<h2>{p.address}</h2>
<p>{p.price}</p>

</div>
))}

</div>
);
};

export default Wishlist;