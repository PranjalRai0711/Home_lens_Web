const API = "http://localhost:8080";

// register
export const registerUser = async (user) => {
  const res = await fetch(`${API}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(user)
  });

  return res.text();
};

// get properties by city
export const getProperties = async (city) => {
  const res = await fetch(`${API}/viewproperty?city=${city}`);
  return res.json();
};

export const searchProperty = async (city, price, type) => {

  const res = await fetch(
    `${API}/searchproperty?city=${city}&price=${price}&type=${type}`,
    {
      credentials: "include"   // ✅ IMPORTANT
    }
  );

  return res.json();
};

export const getProperty = async (id) => {
  const res = await fetch(`${API}/viewproperty/${id}`, {
    credentials: "include"
  });

  if (!res.ok) {
    throw new Error("Failed to fetch property");
  }

  return res.json();
};

// wishlist
export const getWishlist = async () => {
  const res = await fetch(`${API}/wishlist`, {
    credentials: "include"
  });

  return res.json();
};

// broker properties
export const getMyProperties = async () => {
  const res = await fetch(`${API}/viewpostedproperties`, {
    credentials: "include"
  });

  return res.json();
};

// add property
export const addProperty = async (formData) => {
  const res = await fetch(`${API}/addproperty`, {
    method: "POST",
    body: formData,
    credentials: "include"
  });

  return res.text();
};

// ✅ update property
export const updateProperty = async (id, formData) => {
  const res = await fetch(`${API}/updateproperty/${id}`, {
    method: "PUT",
    body: formData,
    credentials: "include"
  });

  return res.text();
};

export const addToWishlist = async (propid) => {
  const res = await fetch(`${API}/addtowishlist/${propid}`, {
    method: "POST",
    credentials: "include"
  });

  return res.text();
};

