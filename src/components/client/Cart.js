import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../../config/api";

function Cart({ userId, accessToken }) {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [shoesDetails, setShoesDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const fetchCartItems = useCallback(async () => {
    try {
      setLoading(true);
      console.log('Fetching cart for user:', userId);
      console.log('Token:', accessToken ? 'exists' : 'missing');

      const response = await fetch(`${API_URL}/cart/${userId}`, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      });

      console.log('Response status:', response.status);
      const data = await response.json();
      console.log('Response data:', data);

      if (response.status === 401 || response.status === 422) {
        setError("Your session has expired. Please login again.");
        return;
      }

      if (response.status === 403) {
        setError("Authorization failed. Please login again.");
        return;
      }

      if (Array.isArray(data)) {
        setCartItems(data);
        const shoeIds = data.map((item) => item.shoe_detail_id);
        await fetchShoesDetails(shoeIds);
      } else {
        setError("Your cart is empty or invalid cart data");
      }
      setLoading(false);
    } catch (error) {
      console.error('Cart fetch error:', error);
      setError("Failed to load cart. Please try again.");
      setLoading(false);
    }
  }, [userId, accessToken, fetchShoesDetails]);

  useEffect(() => {
    if (userId && accessToken) {
      fetchCartItems();
    } else {
      setError("User ID or Token not found");
      setLoading(false);
    }
  }, [userId, accessToken, fetchCartItems]);

  const fetchShoesDetails = useCallback(async (shoeIds) => {
    try {
      if (shoeIds.length > 0) {
        const shoes = await Promise.all(
          shoeIds.map((id) =>
            fetch(`${API_URL}/shoes/${id}`, {
              headers: {
                Authorization: `Bearer ${accessToken}`,
                "Content-Type": "application/json",
              },
            }).then((response) => response.json())
          )
        );
        setShoesDetails(shoes);
      }
    } catch (error) {
      setError(error.message);
    }
  }, []);

  const handleDelete = async (id) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this item?"
      );
      if (confirmDelete) {
        await fetch(`${API_URL}/cart/${id}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        });
        setCartItems(cartItems.filter((item) => item.id_cart !== id));
        setShowModal(false); // Close modal after deletion
      }
    } catch (error) {
      setError(error.message);
    }
  };

  const handleItemClick = (item) => {
    setSelectedItem(item); // Set selected item to show in modal
    setShowModal(true); // Show the modal
    document.body.style.overflow = 'hidden';
  };

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentCartItems = cartItems.slice(indexOfFirstItem, indexOfLastItem);

  const totalPages = Math.ceil(cartItems.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedItem(null);
    document.body.style.overflow = 'unset';
  };

  const formatPrice = (amount) => {
    return parseFloat(amount).toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 mb-4"></div>
          <p className="text-xl text-gray-300">Loading your cart...</p>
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
          <h2 className="text-xl font-semibold text-red-400 mb-2">Authentication Error</h2>
          <p className="text-gray-300 mb-6">{error}</p>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/signin')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors font-semibold"
            >
              Login Again
            </button>
            <button
              onClick={fetchCartItems}
              className="w-full bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Try Again
            </button>
          </div>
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
            My Cart
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Review and manage your selected items
          </p>
          {cartItems.length > 0 && (
            <p className="text-gray-500 text-sm mt-2">
              Total Items: {cartItems.length}
            </p>
          )}
        </div>

        {/* Cart Items Grid */}
        {cartItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="inline-block bg-gradient-to-br from-gray-800 to-gray-900 rounded-full p-6 mb-4 border border-gray-700">
              <svg className="w-16 h-16 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-400 mb-2">Your cart is empty</h3>
            <p className="text-gray-500 mb-6">Start shopping to add items to your cart</p>
            <a href="/products" className="inline-block bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Browse Products
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
            {currentCartItems.map((item) => {
              const shoe = shoesDetails.find(
                (shoeDetail) => shoeDetail.shoe_detail_id === item.shoe_detail_id
              );
              return (
                <div
                  key={item.id_cart}
                  className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform transition-all duration-300 hover:-translate-y-2 cursor-pointer border border-gray-700 hover:border-blue-500"
                  onClick={() => handleItemClick(item)}
                >
                  {/* Image Container */}
                  <div className="relative overflow-hidden bg-gray-700 h-64 sm:h-72">
                    <img
                      src={`/images/${shoe?.shoe_name || 'placeholder'}.jpg`}
                      alt={shoe?.shoe_name || 'Product'}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x400?text=No+Image';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Quantity Badge */}
                    <div className="absolute top-3 right-3">
                      <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        Qty: {item.quantity}
                      </span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4 sm:p-5">
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors h-14 sm:h-16">
                      {shoe?.shoe_name || 'Unknown Product'}
                    </h3>

                    {/* Product Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">Price:</span>
                        <span className="text-xl font-bold text-green-400">
                          {shoe ? formatPrice(shoe.shoe_price) : 'N/A'}
                        </span>
                      </div>
                      {shoe && (
                        <div className="flex items-center justify-between pt-2 border-t border-gray-700">
                          <span className="text-sm text-gray-400">Size:</span>
                          <span className="text-sm font-medium text-white">
                            {shoe.shoe_size}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-2">
                      <button
                        onClick={() => handleItemClick(item)}
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                      >
                        View Details
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (window.confirm("Are you sure you want to delete this item from your cart?")) {
                            handleDelete(item.id_cart);
                          }
                        }}
                        className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-2 rounded-lg font-semibold hover:from-red-700 hover:to-red-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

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
      {showModal && selectedItem && (() => {
        const shoe = shoesDetails.find(
          (shoeDetail) => shoeDetail.shoe_detail_id === selectedItem.shoe_detail_id
        );
        return (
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
                    Cart Item Details
                  </span>
                  <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Qty: {selectedItem.quantity}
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
              {/* Left Side - Image */}
              <div className="relative bg-gray-900/50 p-6 lg:p-8">
                <div className="relative">
                  <img
                    src={`/images/${shoe?.shoe_name || 'placeholder'}.jpg`}
                    alt={shoe?.shoe_name || 'Product'}
                    className="w-full h-80 lg:h-96 object-contain rounded-lg"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/500x500?text=No+Image';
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
                    <p className="text-lg font-bold text-white">{shoe?.shoe_size || 'N/A'}</p>
                  </div>
                  <div className="bg-gray-700/50 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-400 mb-1">Cart ID</p>
                    <p className="text-lg font-bold text-blue-400">#{selectedItem.id_cart}</p>
                  </div>
                </div>
              </div>

              {/* Right Side - Product Details */}
              <div className="p-6 lg:p-8">
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4 leading-tight">
                  {shoe?.shoe_name || 'Unknown Product'}
                </h2>

                {/* Price Display */}
                <div className="bg-gray-700/30 rounded-xl p-4 mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-300">Price per item:</span>
                    <span className="text-2xl font-bold text-green-400">
                      {shoe ? formatPrice(shoe.shoe_price) : 'N/A'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Quantity:</span>
                    <span className="text-xl font-semibold text-white">{selectedItem.quantity}</span>
                  </div>
                  <div className="border-t border-gray-600 mt-3 pt-3">
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-gray-300">Total Price:</span>
                      <span className="text-3xl font-bold text-green-400">
                        {shoe ? formatPrice(shoe.shoe_price * selectedItem.quantity) : 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Product Features */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">Cart Actions</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-blue-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2H9z" />
                      </svg>
                      <span className="text-sm">Ready for checkout</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-blue-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5H6m0 0v5" />
                      </svg>
                      <span className="text-sm">Review before purchase</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-blue-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                      <span className="text-sm">Flexible quantity management</span>
                    </li>
                  </ul>
                </div>

                {/* Quick Actions */}
                <div className="space-y-3">
                  <button
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-4 rounded-xl font-bold text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                    onClick={() => navigate('/checkout')}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
                    </svg>
                    Proceed to Checkout
                  </button>
                  <div className="flex gap-3">
                    <button
                      className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200"
                      onClick={closeModal}
                    >
                      Keep Shopping
                    </button>
                    <button
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-semibold transition-all duration-200"
                      onClick={() => handleDelete(selectedItem.id_cart)}
                    >
                      Remove Item
                    </button>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="mt-6 pt-6 border-t border-gray-700">
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Free shipping available</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Easy returns</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        );
      })()}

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

export default Cart;
