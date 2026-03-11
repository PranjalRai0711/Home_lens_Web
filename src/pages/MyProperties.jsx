import React,{useEffect,useState} from "react";
import {getMyProperties} from "../services/api";

const MyProperties = () => {

const [properties,setProperties]=useState([]);

useEffect(()=>{
load();
},[]);

const load=async()=>{
const data = await getMyProperties();
setProperties(data);
};

return(
<div className="p-10">

<h1 className="text-3xl mb-6">My Properties</h1>

{properties.map(p=>(
<div key={p.id} className="bg-white shadow p-4 mb-4">

<h2>{p.address}</h2>
<p>{p.price}</p>

</div>
))}

</div>
);
};

export default MyProperties;