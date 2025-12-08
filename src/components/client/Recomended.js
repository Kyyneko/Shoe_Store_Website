import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';

function Recomended({ userId, accessToken }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const itemsPerPage = 8;
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId || !accessToken) {
      setError("User not found. Please login again.");
      setLoading(false);
      navigate("/signin");
      return;
    }

    const startTraining = async () => {
      try {
        await axios.post(
          "http://localhost:5000/api/train_recommendation",
          {},
          { headers: { Authorization: `Bearer ${accessToken}` } }
        );
        console.log("Model training started successfully.");
      } catch (err) {
        console.error("Error starting model training:", err);
        // Don't set error here, training is background process
      }
    };

    const fetchRecommendations = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/shoe_recommendations/${userId}`,
          { headers: { Authorization: `Bearer ${accessToken}` } }
        );

        if (!response.data || response.data.length === 0) {
          setError("No recommendations found. Browse our products to get personalized recommendations!");
          setLoading(false);
          return;
        }

        const shoeDetails = response.data.map((rec) => ({
          id: rec.shoe_detail_id,
          shoeName: rec.shoe_name,
          shoePrice: rec.shoe_price,
          shoeSize: rec.shoe_size,
          stock: rec.stock,
          categoryId: rec.category_id,
          dateAdded: rec.date_added,
          lastUpdated: rec.last_updated,
        }));

        setProducts(shoeDetails);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching recommendations:", err);
        if (err.response && (err.response.status === 401 || err.response.status === 422)) {
          Swal.fire({
            icon: 'error',
            title: 'Session Expired',
            text: 'Your session has expired. Please login again.',
            showConfirmButton: true,
            confirmButtonColor: '#3B82F6',
          }).then(() => {
            navigate("/signin");
          });
        } else {
          setError("Failed to fetch recommendations. Please try again later.");
        }
        setLoading(false);
      }
    };

    startTraining();
    fetchRecommendations();
  }, [userId, accessToken, navigate]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const displayedProducts = products.slice(startIndex, endIndex);
  const totalPages = Math.ceil(products.length / itemsPerPage);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setSelectedQuantity(1);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
    setSelectedQuantity(1);
    document.body.style.overflow = 'unset';
  };

  const addToCart = async (shoeId, quantity) => {
    if (!userId || !accessToken) {
      Swal.fire({
        icon: 'warning',
        title: 'Login Required',
        text: 'Please login to add items to cart',
        showConfirmButton: true,
        confirmButtonColor: '#3B82F6',
        timer: 3000,
        timerProgressBar: true,
      }).then(() => {
        navigate("/signin");
      });
      return;
    }

    try {
      Swal.fire({
        title: 'Adding to Cart...',
        html: 'Please wait while we add your item',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });

      const response = await axios.post(
        "http://localhost:5000/api/cart",
        {
          shoe_detail_id: shoeId,
          id_user: userId,
          quantity: quantity,
        },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: response.data.message || "Item successfully added to cart!",
        showConfirmButton: true,
        confirmButtonColor: '#10B981',
        timer: 2000,
        timerProgressBar: true,
        showClass: {
          popup: 'animate__animated animate__fadeInDown'
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp'
        }
      });

      closeModal();
    } catch (error) {
      console.error("Error adding to cart:", error);

      if (error.response && (error.response.status === 401 || error.response.status === 422)) {
        Swal.fire({
          icon: 'error',
          title: 'Session Expired',
          text: 'Your session has expired. Please login again.',
          showConfirmButton: true,
          confirmButtonColor: '#3B82F6',
        }).then(() => {
          navigate("/signin");
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Failed to Add Item',
          text: error.response?.data?.message || "Failed to add item to cart. Please try again.",
          showConfirmButton: true,
          confirmButtonColor: '#EF4444',
        });
      }
    }
  };

  const getCategoryName = (categoryId) => {
    const categories = {
      1: "Sport",
      2: "Casual",
      3: "Boots",
      4: "Heels",
      5: "Formal",
    };
    return categories[categoryId] || "Unknown";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 mb-4"></div>
          <p className="text-xl text-gray-300">Loading recommendations...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center px-4">
        <div className="bg-red-900/20 border border-red-500 rounded-lg p-6 max-w-md w-full text-center">
          <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="text-xl font-semibold text-red-400 mb-2">Error</h2>
          <p className="text-gray-300 mb-4">{error}</p>
          <button
            onClick={() => navigate("/products")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-3">
            Recommended for You
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Personalized picks based on your preferences
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {displayedProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform transition-all duration-300 hover:-translate-y-2 cursor-pointer border border-gray-700 hover:border-blue-500"
              onClick={() => handleProductClick(product)}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden bg-gray-700 h-64 sm:h-72">
                <img
                  src={`/images/${product.shoeName}.jpg`}
                  alt={product.shoeName}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Stock Badge */}
                <div className="absolute top-3 right-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    product.stock > 10 
                      ? 'bg-green-500 text-white' 
                      : product.stock > 0 
                        ? 'bg-yellow-500 text-gray-900' 
                        : 'bg-red-500 text-white'
                  }`}>
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4 sm:p-5">
                <div className="mb-2">
                  <span className="text-xs font-medium text-blue-400 uppercase tracking-wider">
                    {getCategoryName(product.categoryId)}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors h-14 sm:h-16">
                  {product.shoeName}
                </h3>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xl sm:text-2xl font-bold text-green-400">
                    {product.shoePrice.toLocaleString("id-ID", {
                      style: "currency",
                      currency: "IDR",
                    })}
                  </p>
                  <span className="text-sm text-gray-400">
                    Size: {product.shoeSize}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                currentPage === 1
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg'
              }`}
            >
              Previous
            </button>

            <div className="flex flex-wrap gap-2 justify-center">
              {Array.from({ length: totalPages }, (_, index) => {
                const pageNumber = index + 1;
                if (
                  pageNumber === 1 ||
                  pageNumber === totalPages ||
                  (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                ) {
                  return (
                    <button
                      key={index}
                      onClick={() => handlePageChange(pageNumber)}
                      className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                        currentPage === pageNumber
                          ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg scale-110'
                          : 'bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white'
                      }`}
                    >
                      {pageNumber}
                    </button>
                  );
                } else if (
                  pageNumber === currentPage - 2 ||
                  pageNumber === currentPage + 2
                ) {
                  return (
                    <span key={index} className="px-2 py-2 text-gray-500">
                      ...
                    </span>
                  );
                }
                return null;
              })}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                currentPage === totalPages
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg'
              }`}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && selectedProduct && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto"
          onClick={closeModal}
        >
          <div
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl max-w-5xl w-full shadow-2xl border border-gray-700 my-8 animate-fadeIn overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative bg-gradient-to-r from-gray-700 to-gray-800 px-6 py-4 border-b border-gray-600">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-wider bg-blue-500/20 px-3 py-1 rounded-full">
                    {getCategoryName(selectedProduct.categoryId)}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    selectedProduct.stock > 10
                      ? 'bg-green-500 text-white'
                      : selectedProduct.stock > 0
                        ? 'bg-yellow-500 text-gray-900'
                        : 'bg-red-500 text-white'
                  }`}>
                    {selectedProduct.stock > 0 ? `${selectedProduct.stock} in stock` : 'Out of stock'}
                  </span>
                </div>
                <button
                  onClick={closeModal}
                  className="bg-gray-600/80 hover:bg-gray-600 text-white rounded-full p-2 transition-colors duration-200"
                  aria-label="Close modal"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Left Side - Image Gallery */}
              <div className="relative bg-gray-900/50 p-6 lg:p-8">
                <div className="relative">
                  <img
                    src={`/images/${selectedProduct.shoeName}.jpg`}
                    alt={selectedProduct.shoeName}
                    className="w-full h-80 lg:h-96 object-contain rounded-lg"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/500x500?text=No+Image";
                    }}
                  />
                  {/* Image indicators */}
                  <div className="flex justify-center mt-4 gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                  </div>
                </div>

                {/* Quick info badges */}
                <div className="grid grid-cols-2 gap-3 mt-6">
                  <div className="bg-gray-700/50 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-400 mb-1">Size</p>
                    <p className="text-lg font-bold text-white">{selectedProduct.shoeSize}</p>
                  </div>
                  <div className="bg-gray-700/50 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-400 mb-1">Product ID</p>
                    <p className="text-lg font-bold text-blue-400">#{selectedProduct.id}</p>
                  </div>
                </div>
              </div>

              {/* Right Side - Product Details */}
              <div className="p-6 lg:p-8">
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4 leading-tight">
                  {selectedProduct.shoeName}
                </h2>

                {/* Rating and Reviews */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-5 h-5 ${i < 4 ? 'text-yellow-400' : 'text-gray-600'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm text-gray-400">(4.0) • 24 reviews</span>
                </div>

                {/* Price Display */}
                <div className="bg-gray-700/30 rounded-xl p-4 mb-6">
                  <div className="flex items-baseline gap-3">
                    <p className="text-3xl font-bold text-green-400">
                      {selectedProduct.shoePrice.toLocaleString("id-ID", {
                        style: "currency",
                        currency: "IDR",
                      })}
                    </p>
                    <span className="text-lg text-gray-500 line-through">
                      {(selectedProduct.shoePrice * 1.2).toLocaleString("id-ID", {
                        style: "currency",
                        currency: "IDR",
                      })}
                    </span>
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">-20%</span>
                  </div>
                </div>

                {/* Product Features */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Key Features</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm">Premium quality materials</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm">Comfortable for all-day wear</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-green-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm">Durable and long-lasting</span>
                    </li>
                  </ul>
                </div>

                {/* Quantity Selector */}
                {selectedProduct.stock > 0 && (
                  <div className="mb-6">
                    <label className="text-sm font-medium text-gray-300 mb-3 block">
                      Select Quantity
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          setSelectedQuantity(Math.max(1, selectedQuantity - 1))
                        }
                        className="bg-gray-700 hover:bg-gray-600 text-white w-12 h-12 rounded-lg font-bold transition-colors flex items-center justify-center disabled:opacity-50"
                        disabled={selectedQuantity <= 1}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                        </svg>
                      </button>
                      <input
                        type="number"
                        min="1"
                        max={selectedProduct.stock}
                        value={selectedQuantity}
                        onChange={(e) => {
                          const val = parseInt(e.target.value) || 1;
                          setSelectedQuantity(
                            Math.min(Math.max(1, val), selectedProduct.stock)
                          );
                        }}
                        className="bg-gray-700 text-white text-center w-20 h-12 rounded-lg font-bold text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={() =>
                          setSelectedQuantity(
                            Math.min(selectedProduct.stock, selectedQuantity + 1)
                          )
                        }
                        className="bg-gray-700 hover:bg-gray-600 text-white w-12 h-12 rounded-lg font-bold transition-colors flex items-center justify-center disabled:opacity-50"
                        disabled={selectedQuantity >= selectedProduct.stock}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                      <span className="text-sm text-gray-400 ml-3">
                        {selectedProduct.stock - selectedQuantity} left
                      </span>
                    </div>
                  </div>
                )}

                {/* Total Price */}
                {selectedProduct.stock > 0 && (
                  <div className="bg-gray-700/30 rounded-xl p-4 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Total Price:</span>
                      <span className="text-2xl font-bold text-green-400">
                        {(selectedProduct.shoePrice * selectedQuantity).toLocaleString("id-ID", {
                          style: "currency",
                          currency: "IDR",
                        })}
                      </span>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none flex items-center justify-center gap-2"
                    onClick={() =>
                      addToCart(selectedProduct.id, selectedQuantity)
                    }
                    disabled={selectedProduct.stock === 0}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {selectedProduct.stock === 0 ? "Out of Stock" : "Add to Cart"}
                  </button>
                  <button
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-6 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none flex items-center justify-center gap-2"
                    disabled={selectedProduct.stock === 0}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    {selectedProduct.stock === 0 ? "Out of Stock" : "Buy Now"}
                  </button>
                </div>

                {/* Additional Info */}
                <div className="mt-6 pt-6 border-t border-gray-700">
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Free shipping</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>30-day return</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>24/7 support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

export default Recomended;