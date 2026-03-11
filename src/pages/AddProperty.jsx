import React,{useState} from "react";
import {addProperty} from "../services/api";

const AddProperty = () => {

const [form,setForm]=useState({
description:"",
address:"",
price:"",
area:"",
pincode:"",
city:"",
type:"",
contactnumber:"",
images:[]
});

const handleChange=(e)=>{
setForm({...form,[e.target.name]:e.target.value});
};

const handleImages=(e)=>{
setForm({...form,images:e.target.files});
};

const handleSubmit=async(e)=>{
e.preventDefault();

const data = new FormData();

Object.keys(form).forEach(key=>{
if(key==="images"){
for(let i=0;i<form.images.length;i++){
data.append("images",form.images[i]);
}
}else{
data.append(key,form[key]);
}
});

const res = await addProperty(data);
alert(res);
};

return(
<div className="p-10">

<h1 className="text-3xl font-semibold mb-6">
Add Property
</h1>

<form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-[500px]">

<input name="description" placeholder="Description" onChange={handleChange}/>
<input name="address" placeholder="Address" onChange={handleChange}/>
<input name="price" placeholder="Price" onChange={handleChange}/>
<input name="area" placeholder="Area" onChange={handleChange}/>
<input name="pincode" placeholder="Pincode" onChange={handleChange}/>
<input name="city" placeholder="City" onChange={handleChange}/>
<input name="type" placeholder="Type" onChange={handleChange}/>
<input name="contactnumber" placeholder="Contact Number" onChange={handleChange}/>

<input type="file" multiple onChange={handleImages}/>

<button className="bg-violet-700 text-white p-3 rounded">
Add Property
</button>

</form>

</div>
);
};

export default AddProperty;