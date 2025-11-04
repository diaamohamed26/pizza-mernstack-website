import { useEffect, useState } from "react";
import axios from "../../utils/axios"; // Make sure baseURL = "http://localhost:5000/api"
import { toast } from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { FaPizzaSlice, FaDollarSign, FaStar } from "react-icons/fa";

export default function PizzaAdmin() {
  const { user, isAdmin, logout, loading: authLoading } = useAuth();
  const [pizzas, setPizzas] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "Veg",
    price: "",
    rating: 0,
    featured: false,
    image: null,
  });
  const [editingId, setEditingId] = useState(null);
  const [preview, setPreview] = useState(null);
  const [modalImage, setModalImage] = useState(null);

  // Fetch pizzas
  const fetchPizzas = async () => {
    try {
      const { data } = await axios.get("/pizzas"); // NO double /api
      const pizzaArray = Array.isArray(data) ? data : data.pizzas || [];
      setPizzas(pizzaArray);
    } catch (err) {
      toast.error("Failed to fetch pizzas");
      console.error(err);
      if (err.response?.status === 401) logout();
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (!authLoading && (!user || !isAdmin)) return;
    fetchPizzas();
  }, [user, isAdmin, authLoading]);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "checkbox") {
      setFormData({ ...formData, [name]: checked });
    } else if (type === "file") {
      const file = files?.[0];
      if (file) {
        setFormData({ ...formData, image: file });
        setPreview(URL.createObjectURL(file));
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      category: "Veg",
      price: "",
      rating: 0,
      featured: false,
      image: null,
    });
    setPreview(null);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user || !isAdmin) return toast.error("You must be logged in as admin");

    const data = new FormData();
    for (let key in formData) data.append(key, formData[key]);

    try {
      if (editingId) await axios.put(`/pizzas/${editingId}`, data);
      else await axios.post("/pizzas", data);

      toast.success(editingId ? "Pizza updated" : "Pizza added");
      resetForm();
      fetchPizzas();
    } catch (err) {
      toast.error(err.response?.data?.message || "Error");
    }
  };

  const handleEdit = (pizza) => {
    setEditingId(pizza._id);
    setFormData({
      name: pizza.name,
      description: pizza.description,
      category: pizza.category,
      price: pizza.price,
      rating: pizza.rating,
      featured: pizza.featured,
      image: null,
    });
    setPreview(
      pizza.image
        ? pizza.image.startsWith("http")
          ? pizza.image
          : `http://localhost:5000${pizza.image}`
        : null
    );
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`/pizzas/${id}`);
      toast.success("Pizza deleted");
      setPizzas(pizzas.filter((p) => p._id !== id));
    } catch (err) {
      toast.error("Failed to delete pizza");
    }
  };

  const openModal = (img) => setModalImage(img);
  const closeModal = () => setModalImage(null);

  if (authLoading || fetching)
    return <div className="text-center mt-10 animate-pulse text-gray-600 font-medium">Loading pizzas...</div>;

  if (!isAdmin)
    return <div className="text-center mt-10 text-red-500 font-semibold">Access denied. Admins only.</div>;

  return (
    <div className="p-6 bg-yellow-50 min-h-screen space-y-6">
      <h1 className="text-4xl font-bold text-center text-yellow-700 flex items-center justify-center">
        <FaPizzaSlice className="mr-2" /> Pizza Products Dashboard
      </h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white p-5 rounded-2xl shadow-lg space-y-3">
        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} className="input w-full" required />
        <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} className="input w-full" required />
        <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} className="input w-full" />

        <div className="flex gap-4 items-center">
          <select name="category" value={formData.category} onChange={handleChange} className="input">
            <option value="Veg">Veg</option>
            <option value="Non-Veg">Non-Veg</option>
            <option value="Special">Special</option>
          </select>
          <input type="number" name="rating" min={0} max={5} step={0.1} value={formData.rating} onChange={handleChange} className="input w-24" />
          <label className="flex items-center gap-2">
            <input type="checkbox" name="featured" checked={formData.featured} onChange={handleChange} />
            Featured
          </label>
        </div>

        {/* Add Photo */}
        <div className="flex flex-col items-center">
          <input type="file" name="image" accept="image/*" onChange={handleChange} className="mb-2" />
          {preview && <img src={preview} alt="Preview" className="w-32 h-32 object-cover rounded" />}
        </div>

        <button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-lg">
          {editingId ? "Update" : "Add"} Pizza
        </button>
      </form>

      {/* Pizza cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {pizzas.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">No pizzas found.</p>
        ) : (
          pizzas.map((pizza) => (
            <div key={pizza._id} className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-2xl transition flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-lg text-gray-700">{pizza.name}</h2>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${pizza.featured ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-600"}`}>
                  {pizza.category}
                </span>
              </div>

              <img
                src={pizza.image ? (pizza.image.startsWith("http") ? pizza.image : `http://localhost:5000${pizza.image}`) : "https://via.placeholder.com/150"}
                alt={pizza.name}
                className="w-full h-40 object-cover rounded mb-3 cursor-pointer"
                onClick={() =>
                  openModal(pizza.image ? (pizza.image.startsWith("http") ? pizza.image : `http://localhost:5000${pizza.image}`) : "")
                }
              />

              <div className="flex items-center gap-2 mb-2 text-gray-600">
                <FaDollarSign className="text-green-500" /> ${pizza.price}
                <FaStar className="text-yellow-400" /> {pizza.rating}
              </div>

              <div className="flex gap-2 mt-auto">
                <button onClick={() => handleEdit(pizza)} className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-white py-2 rounded-lg">
                  Edit
                </button>
                <button onClick={() => handleDelete(pizza._id)} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg">
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {modalImage && (
        <div onClick={closeModal} className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 cursor-pointer">
          <img src={modalImage} alt="Preview" className="max-h-[80vh] max-w-[80vw] rounded shadow-lg" />
        </div>
      )}
    </div>
  );
}
