import React from "react";
import {Link} from "react-router-dom";

const SellerHome = () => {

return(
<div className="min-h-screen bg-gray-200 p-10">

<h1 className="text-4xl mb-10 font-semibold">
<span className="text-violet-700">Seller</span> Dashboard
</h1>

<div className="grid grid-cols-2 gap-8">

<Link to="/add-property" className="bg-white p-8 shadow-lg rounded">
<h2 className="text-xl text-violet-700 font-semibold">
Add Property
</h2>
</Link>

<Link to="/my-properties" className="bg-white p-8 shadow-lg rounded">
<h2 className="text-xl text-violet-700 font-semibold">
My Properties
</h2>
</Link>

</div>

</div>
);
};

export default SellerHome;