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

// get single property
export const getProperty = async (id) => {
  const res = await fetch(`${API}/viewproperty/${id}`);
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
  const res = await fetch(`${API}/viewpostedjobs`, {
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