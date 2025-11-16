'use client'

import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, Car } from 'lucide-react';

const CarCRUD = () => {
  const [cars, setCars] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentCar, setCurrentCar] = useState({
    id: null,
    carname: '',
    carbrand: '',
    carmodel: '',
    carprice: ''
  });

  // ========= LOAD DATA DARI DATABASE =========
  useEffect(() => {
    loadCars();
  }, []);

  const loadCars = async () => {
    try {
      const res = await fetch("/api/cars");
      const data = await res.json();
      setCars(data);
    } catch (error) {
      console.error("Gagal load data:", error);
    }
  };

  // ========= TAMBAH & UPDATE =========
  const handleSubmit = async (e) => {
    e.preventDefault();

    const method = isEditing ? "PUT" : "POST";
    const url = isEditing ? `/api/cars/${currentCar.id}` : `/api/cars`;

    await fetch(url, {
      method: method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(currentCar),
    });

    await loadCars();
    closeModal();
  };

  // ========= HAPUS DATA =========
  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus data?")) return;
    await fetch(`/api/cars/${id}`, { method: "DELETE" });
    loadCars();
  };

  // ========= FORM HANDLING =========
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentCar(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const openModal = (car = null) => {
    if (car) {
      setCurrentCar(car);
      setIsEditing(true);
    } else {
      setCurrentCar({
        id: null,
        carname: '',
        carbrand: '',
        carmodel: '',
        carprice: ''
      });
      setIsEditing(false);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  // ========= FILTER SEARCH =========
  const filteredCars = cars.filter(car =>
    car.carname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    car.carbrand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    car.carmodel?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ========= FORMAT HARGA =========
  const formatPrice = (price) => {
    if (!price) return '-';
    const numPrice = parseInt(price);
    if (isNaN(numPrice)) return price;
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR'
    }).format(numPrice);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-3 rounded-lg">
                <Car className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Car Data Management</h1>
                <p className="text-gray-600">Kelola data mobil Anda dengan mudah</p>
              </div>
            </div>
            <button
              onClick={() => openModal()}
              className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors shadow-md"
            >
              <Plus className="w-5 h-5" />
              Tambah Mobil
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Cari nama, brand, atau model..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-indigo-600 text-white">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Nama Mobil</th>
                  <th className="px-6 py-4">Brand</th>
                  <th className="px-6 py-4">Model</th>
                  <th className="px-6 py-4">Harga</th>
                  <th className="px-6 py-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredCars.length === 0 ? (
                  <tr><td colSpan="6" className="text-center p-8">Tidak ada data ditemukan</td></tr>
                ) : (
                  filteredCars.map((car) => (
                    <tr key={car.id} className="odd:bg-gray-50">
                      <td className="px-6 py-4">{car.id}</td>
                      <td className="px-6 py-4 font-medium">{car.carname}</td>
                      <td className="px-6 py-4">{car.carbrand}</td>
                      <td className="px-6 py-4">{car.carmodel}</td>
                      <td className="px-6 py-4">{formatPrice(car.carprice)}</td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => openModal(car)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                          >
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(car.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="bg-gray-50 px-6 py-3 border-t">
            <p className="text-sm text-gray-600">
              Total: <span className="font-semibold">{filteredCars.length}</span> mobil
            </p>
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg w-full max-w-md shadow-xl">
              <div className="bg-indigo-600 text-white px-6 py-4 rounded-t-lg">
                <h2 className="text-xl font-bold">
                  {isEditing ? 'Edit Data Mobil' : 'Tambah Mobil Baru'}
                </h2>
              </div>

              <div className="p-6 space-y-4">
                {/* Form Fields */}
                {["carname", "carbrand", "carmodel", "carprice"].map((field, i) => (
                  <div key={i}>
                    <label className="block text-sm font-medium text-gray-700 capitalize">
                      {field.replace("car", "Car ")}
                    </label>
                    <input
                      type="text"
                      name={field}
                      value={currentCar[field]}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                      required
                    />
                  </div>
                ))}
              </div>

              <div className="flex gap-3 p-6">
                <button
                  onClick={closeModal}
                  className="flex-1 border px-4 py-2 rounded-lg"
                >
                  Batal
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg"
                >
                  {isEditing ? "Update" : "Simpan"}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default CarCRUD;
