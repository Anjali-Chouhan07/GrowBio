import React, { useState, useEffect } from "react";
import { db, auth } from "../config/firebase";
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";
import { RiDeleteBin6Fill } from "react-icons/ri";

const ADMIN_EMAIL = "anjalichouhan2277@gmail.com";

const Cards = () => {
  const [products, setProducts] = useState([]);
  const [file, setFile] = useState(null);
  const [price, setPrice] = useState("");
  const [caption, setCaption] = useState("");
  const [user, setUser] = useState(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => setUser(u));
    return () => unsubscribe();
  }, []);

  const isAdmin = user?.email === ADMIN_EMAIL;

  useEffect(() => {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) =>
      setProducts(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })))
    );
    return () => unsub();
  }, []);

  const handleUpload = async () => {
    if (!file || !price || !caption) return alert("All fields are required!");
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/upload`,
        { method: "POST", body: formData }
      );

      const data = await res.json();
      if (!res.ok) {
        console.error("Cloudinary Error:", data);
        alert("Upload failed: " + data.error.message);
        setUploading(false);
        return;
      }

      await addDoc(collection(db, "products"), {
        url: data.secure_url,
        caption,
        price,
        createdAt: serverTimestamp(),
      });

      setFile(null);
      setCaption("");
      setPrice("");
      alert("Product uploaded!");
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await deleteDoc(doc(db, "products", id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 pt-32 px-6 md:px-10">
      <h2 className="text-3xl md:text-4xl font-bold text-dark-orange mb-8 text-center">
        Products
      </h2>

      {isAdmin && (
        <div className="mb-8 p-6 border border-gray-200 rounded-lg bg-white shadow-md">
          <h3 className="text-xl font-semibold mb-4">Upload New Product</h3>
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="border border-gray-300 p-2 rounded w-full md:w-auto"
            />
            <input
              type="text"
              value={caption}
              placeholder="Product Name"
              onChange={(e) => setCaption(e.target.value)}
              className="border border-gray-300 p-2 rounded flex-1"
            />
            <input
              type="number"
              value={price}
              placeholder="Price"
              onChange={(e) => setPrice(e.target.value)}
              className="border border-green-300 p-2 rounded flex-1 text-green-700 font-bold text-lg"
            />
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="bg-purple-600 text-white px-5 py-2 rounded hover:bg-purple-700 transition"
            >
              {uploading ? "Uploading..." : "Upload"}
            </button>
            <button
              onClick={() => auth.signOut()}
              className="bg-gray-600 text-white px-5 py-2 rounded hover:bg-gray-700 transition"
            >
              Logout
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-lg shadow-md hover:shadow-2xl transition overflow-hidden flex flex-col transform hover:scale-105"
          >
            <img
              src={p.url}
              alt={p.caption}
              className="w-full h-64 object-cover"
            />
            <div className="p-4 flex flex-col flex-1">
              <p className="text-green-600 font-bold text-xl mb-2">₹ {p.price}</p>
              <p className="text-gray-800 font-medium text-base mb-3 capitalize">{p.caption}</p>
              {isAdmin && (
                <button
                  onClick={() => handleDelete(p.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition self-start flex items-center gap-2"
                >
                  <RiDeleteBin6Fill size={18} /> Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;
