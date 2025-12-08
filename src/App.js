import React, { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Link,
  useNavigate,
  Navigate,
} from "react-router-dom";
import Swal from "sweetalert2";

import Recomended from "./components/client/Recomended";
import SignIn from "./components/auth/SignIn";
import SignUp from "./components/auth/SignUp";
import ShoeDetail from "./components/client/ShoeDetail";
import Cart from "./components/client/Cart";
import Payment from "./components/client/Payment";
import Product from "./components/client/Product";
import AdminSepatu from "./components/admin/AdminSepatu";
import AdminUser from "./components/admin/AdminUser";
import AdminPayments from "./components/admin/AdminPayments";
import AdminWishlists from "./components/admin/AdminWishlists";
import AdminOrders from "./components/admin/AdminOrders";
import AdminInteractions from "./components/admin/AdminInteractions";
import OrderPage from "./components/client/OrderPage";
import ProfilePage from "./components/client/ProfilePage";

// Home Component
const Home = ({ userData }) => {
  const navigate = useNavigate();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading featured products
    const timer = setTimeout(() => {
      setFeaturedProducts([
        { id: 1, name: "Nike Air Max", price: 1500000, image: "/images/nike-air-max.jpg", category: "Sport", discount: 20 },
        { id: 2, name: "Adidas Ultraboost", price: 2000000, image: "/images/adidas-ultraboost.jpg", category: "Sport", discount: 0 },
        { id: 3, name: "Converse Classic", price: 800000, image: "/images/converse-classic.jpg", category: "Casual", discount: 15 },
        { id: 4, name: "Vans Old Skool", price: 900000, image: "/images/vans-old-skool.jpg", category: "Casual", discount: 0 }
      ]);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const formatPrice = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-8 lg:px-16 py-20 lg:py-32 min-h-screen flex items-center">
        {/* Modern Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/30 via-purple-900/20 to-pink-900/30"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5"></div>
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left space-y-8">
              <div className="space-y-6">
                <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-tight">
                  <span className="block text-white mb-2">Step Into</span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient">
                    Style
                  </span>
                </h1>
                <p className="text-xl sm:text-2xl font-light text-gray-300">
                  Premium <span className="font-semibold text-blue-400">Footwear</span> for Every Journey
                </p>
              </div>

              <p className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Discover the perfect blend of comfort, style, and performance. From athletic shoes to casual favorites, we've curated the finest collection to elevate your everyday look.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                {userData.isLoggedIn ? (
                  <>
                    <button
                      onClick={() => navigate('/products')}
                      className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl text-lg"
                    >
                      Shop Collection
                    </button>
                    <button
                      onClick={() => navigate('/recomended')}
                      className="px-8 py-4 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl text-lg border border-gray-600"
                    >
                      Personal Picks
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => navigate('/signin')}
                      className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl text-lg"
                    >
                      Start Shopping
                    </button>
                    <button
                      onClick={() => navigate('/products')}
                      className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-all duration-300 transform hover:scale-105 text-lg"
                    >
                      Browse Catalog
                    </button>
                  </>
                )}
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-6 justify-center lg:justify-start pt-4">
                <div className="flex items-center gap-2 text-gray-300">
                  <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/>
                  </svg>
                  <span className="text-sm font-medium">100% Authentic</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267.658-.23.969-.67.969-.67v-.33h-.641c-.574 0-1.045-.077-1.447-.232-.322-.133-.633-.336-.877-.58-.248-.248-.443-.582-.59-.969-.146-.386-.23-.805-.23-1.242 0-.437.084-.855.23-1.242.147-.387.342-.72.59-.969.244-.244.555-.447.877-.58.402-.155.873-.232 1.447-.232h.641v.33c0 .44-.311.44-.969.67-.221.071-.412.164-.567.267-.294.196-.48.447-.617.67-.14.226-.221.504-.221.826 0 .323.081.602.221.828.137.226.323.475.617.671z"/>
                    <path d="M18.031 4.688c-.339-.094-.942-.293-1.701-.518l-.808-.223c-.241-.066-.482-.125-.718-.183-.247-.059-.497-.104-.746-.134-.259-.032-.521-.05-.784-.053l-.743.002c-.576.006-1.156.082-1.732.193-.576.111-1.148.267-1.712.434-.566.167-1.132.373-1.687.567l-.773.287c-.236.088-.464.194-.688.305-.236.115-.452.247-.66.369-.221.128-.393.287-.537.432-.147.149-.257.331-.354.513-.097.185-.156.394-.202.595-.045.2-.061.419-.061.62 0 .244.074.453.179.654.105.201.242.36.399.465.158.106.332.18.509.216.179.037.36.058.54.058.18 0 .355-.021.527-.058.175-.036.345-.109.502-.216.156-.104.345-.267.5-.465.155-.197.294-.428.417-.656.121-.228.258-.447.402-.673.145-.226.308-.426.473-.594.165-.169.35-.317.523-.449.175-.133.37-.247.547-.328.177-.082.371-.137.553-.16.18-.024.374-.037.546-.037.169 0 .335.013.497.037.162.024.328.066.483.128.149.059.299.136.437.219.135.082.278.18.415.271.135.091.284.17.415.23.132.06.274.12.423.18.15.061.316.12.48.177.165.058.342.115.509.169.164.054.335.108.501.157.164.05.33.098.492.145.161.047.327.094.487.135.16.041.329.083.485.119.158.036.321.073.478.107.158.034.317.07.474.104.158.034.316.068.472.1.157.032.316.064.472.094.156.03.313.059.467.086.154.027.309.052.462.077.152.025.305.047.455.068.151.021.3.041.447.059.148.018.295.034.44.05.147.016.291.03.435.043.144.013.286.025.427.036.143.011.283.021.422.03.14.01.278.018.415.025.137.007.273.013.408.018.136.006.27.011.403.015.134.004.266.008.398.01.132.003.263.006.393.007.131.002.259.004.388.006.13.001.257.002.385.003.128.001.255.001.382.002.642.001 1.286-.004 1.928-.016l.773-.016c.552-.012 1.106-.041 1.658-.089.555-.048 1.108-.121 1.659-.219.551-.099 1.101-.232 1.648-.401.55-.171 1.098-.378 1.641-.62.544-.242 1.084-.525 1.621-.841.538-.317 1.073-.674 1.602-1.067.53-.395 1.056-.845 1.571-1.341.516-.497 1.024-1.071 1.521-1.718.498-.649.925-1.398 1.264-2.213.339-.817.586-1.725.733-2.665.148-.94.219-1.899.219-2.856 0-1.957-.394-3.492-1.182-1.535-.788-2.747-1.795-3.638-3.001-.891-1.206-1.659-2.524-2.304-3.939-.645-1.415-1.151-2.862-1.517-4.335-.366-1.473-.556-2.944-.556-1.373 0-2.742.076-4.106.228-.731.153-1.455.364-2.17.63-.713.266-1.425.594-2.123.969-.697.375-1.386.802-2.06 1.276-.672.474-1.335.998-1.984 1.57-.647.572-1.286 1.191-1.912 1.857-.623.666-1.231 1.363-1.823 2.085-.589.72-1.161 1.474-1.716 2.254-.553.78-1.086 1.582-1.6 2.436-.512.854-.997 1.742-1.451 2.667-.452.925-.868 1.879-1.243 2.849-.374.97-.67 1.962-.891 2.989-.222 1.027-.323 2.078-.323 1.05 0 2.103.109 3.136.328 1.033.219 2.056.539 3.063.957.506.209 1.007.439 1.506.679.499.24.996.51 1.489.789.492.279.982.568 1.47.847.486.279.967.549 1.44.799.471.25.939.49 1.401.7.46.209.917.401 1.363.572.444.17.885.321 1.314.455.428.134.853.246 1.263.349.41.103.819.187 1.212.253.393.066.783.119 1.166.153.383.034.764.059 1.141.074.377.015.752.024 1.122.029.37.005.738.008 1.103.008.366 0 .732-.003 1.098-.008.367-.005.735-.014 1.102-.029.367-.015.735-.037 1.1-.064.366-.027.731-.063 1.095-.108.364-.045.727-.097 1.088-.156.36-.06.719-.127 1.075-.203.354-.077.706-.166 1.055-.268.347-.102.691-.221 1.03-.351.336-.131.669-.275.997-.428.326-.154.649-.32.968-.496.318-.177.633-.369.944-.569.31-.201.617-.411.921-.631.301-.221.598-.451.888-.689.288-.239.571-.491.848-.754.274-.264.543-.539.804-.821.258-.283.511-.574.756-.872.243-.298.48-.606.712-.921.229-.315.453-.642.669-.975.213-.334.421-.673.624-1.018.2-.346.395-.698.581-1.053.186-.355.36-.715.52-1.075.159-.361.313-.726.447-1.094.134-.369.242-.742.334-1.113.092-.371.083-.743.13-1.113.147-.371.018-.742.028-1.112.037-.371.01-.742.017-1.113.025-.371.008-.742.012-1.112.012-.369 0-.737.003-1.105.009-.368.006-.736.018-1.104.036-.368.018-.735.042-1.103.068-.368.026-.734.063-1.099.108-.365.045-.727.108-1.089.182-.36.075-.718.163-1.073.26-.354.097-.705.213-1.051.347-.344.134-.685.285-1.02.447-.332.162-.66.339-.981.537-.318.198-.632.416-.94.648-.305.231-.607.483-.897.754-.288.27-.571.563-.841.864-.267.301-.527.617-.777.951-.247.335-.488.68-.72 1.036-.229.356-.451.73-.66 1.117-.207.388-.406.79-.59 1.205-.182.416-.354.848-.511 1.293-.156.445-.281.907-.373 1.374-.091.468-.133.945-.145 1.425-.012.48-.011.962.011 1.44.069.479.058.958.142 1.437.25.48.109.96.256 1.437.443.477.187.954.41 1.428.658.474.247.946.535 1.415.821.468.286.933.59 1.391.875.457.285.91.58 1.36.89.448.31.895.61 1.334.919.438.309.874.609 1.303.88.428.271.851.609 1.269.924.418.315.831.618 1.236.905.403.287.804.62 1.2.935.398.315.793.646 1.18.965.393.319.785.703 1.165 1.057.38.354.767.724 1.14 1.07.375.346.75.746 1.119 1.12.378.375.76.803 1.122 1.17.403.367.79.823 1.17 1.23.393.368.79.856 1.17 1.27.394.414.79.894 1.17 1.27.394.389.48.931 1.17 1.27.394.393.48.936 1.17 1.27.395.368.79.899 1.17 1.27.396z"/>
                  </svg>
                  <span className="text-sm font-medium">Free Shipping</span>
                </div>
              </div>
            </div>

            {/* Right Content - Image */}
            <div className="relative order-first lg:order-last">
              <div className="relative">
                {/* Glowing Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-purple-500/30 rounded-3xl blur-2xl scale-110"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-pink-400/20 rounded-3xl blur-xl scale-105"></div>

                {/* Main Image */}
                <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-3xl p-8 backdrop-blur-sm border border-white/10">
                  <img
                    src="/images/cart_ring.png"
                    alt="Premium Footwear Collection"
                    className="w-full h-auto max-h-[500px] object-contain filter drop-shadow-2xl transform hover:scale-105 transition-all duration-700"
                    style={{
                      filter: 'drop-shadow(0 20px 40px rgba(59, 130, 246, 0.4))'
                    }}
                  />
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl animate-bounce">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>

                <div className="absolute top-1/2 -left-6 w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 sm:px-8 lg:px-16 py-16 bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Why Choose Us?</h2>
            <p className="text-gray-400 text-lg">Experience the difference with our premium services</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Fast Delivery</h3>
              <p className="text-gray-400">Quick and reliable shipping to your doorstep</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Secure Payment</h3>
              <p className="text-gray-400">Safe and secure payment methods</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Premium Quality</h3>
              <p className="text-gray-400">Only the best products selected for you</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="px-4 sm:px-8 lg:px-16 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Featured Products</h2>
            <p className="text-gray-400 text-lg">Check out our handpicked selection</p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, index) => (
                <div key={index} className="bg-gray-800 rounded-xl p-4 animate-pulse">
                  <div className="bg-gray-700 h-48 rounded-lg mb-4"></div>
                  <div className="h-4 bg-gray-700 rounded mb-2"></div>
                  <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <div key={product.id} className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform transition-all duration-300 hover:-translate-y-2 cursor-pointer border border-gray-700 hover:border-blue-500">
                  <div className="relative overflow-hidden bg-gray-700 h-64">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/400x400?text=Product";
                      }}
                    />
                    {product.discount > 0 && (
                      <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        -{product.discount}%
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-medium text-blue-400 uppercase tracking-wider">
                      {product.category}
                    </span>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div>
                        {product.discount > 0 ? (
                          <>
                            <span className="text-lg font-bold text-green-400">
                              {formatPrice(product.price * (1 - product.discount / 100))}
                            </span>
                            <span className="text-sm text-gray-500 line-through ml-2">
                              {formatPrice(product.price)}
                            </span>
                          </>
                        ) : (
                          <span className="text-lg font-bold text-green-400">
                            {formatPrice(product.price)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <button
              onClick={() => navigate('/products')}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-8 lg:px-16 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 lg:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Step Up Your Style?
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Join thousands of satisfied customers who trust Roots & Routes for their footwear needs.
              </p>
              <button
                onClick={() => userData.isLoggedIn ? navigate('/products') : navigate('/signup')}
                className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl text-lg"
              >
                {userData.isLoggedIn ? 'Start Shopping' : 'Sign Up Now'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

function AppContent() {
  // State untuk menyimpan data user
  const [userData, setUserData] = useState({
    username: "",
    role: "",
    accessToken: "",
    userId: "",
    isLoggedIn: false,
  });
  
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Optional: Load dari sessionStorage saat pertama kali
  // sessionStorage akan hilang saat browser ditutup
  useEffect(() => {
    const savedData = sessionStorage.getItem("userData");
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setUserData(parsed);
      } catch (error) {
        console.error("Error parsing saved user data:", error);
      }
    }
  }, []);

  // Optional: Save ke sessionStorage setiap kali userData berubah
  useEffect(() => {
    if (userData.isLoggedIn) {
      sessionStorage.setItem("userData", JSON.stringify(userData));
    } else {
      sessionStorage.removeItem("userData");
    }
  }, [userData]);

  // Handler untuk login - menerima 4 parameter terpisah
  const handleLogin = (username, role, accessToken, userId) => {
    console.log('App.js handleLogin received:', { username, role, accessToken, userId });

    // Validasi: pastikan bukan object yang dikirim
    if (typeof username === 'object' || typeof role === 'object') {
      console.error('ERROR: handleLogin received object instead of separate parameters!');
      console.error('Received:', { username, role, accessToken, userId });
      // Jika accidentally kirim object, ekstrak datanya
      if (username && typeof username === 'object') {
        const data = username;
        const newUserData = {
          username: String(data.username || ''),
          role: String(data.role || ''),
          accessToken: String(data.access_token || data.accessToken || ''),
          userId: String(data.user_id || data.userId || ''),
          isLoggedIn: true,
        };
        console.log('Setting userData (object case):', newUserData);
        setUserData(newUserData);
        return;
      }
    }

    // Normal case: 4 parameter terpisah
    const newUserData = {
      username: String(username || ''),
      role: String(role || ''),
      accessToken: String(accessToken || ''),
      userId: String(userId || ''),
      isLoggedIn: true,
    };
    console.log('Setting userData (normal case):', newUserData);
    setUserData(newUserData);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to log out?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, log out!",
      cancelButtonText: "No, stay logged in",
      background: '#1f2937',
      color: '#fff',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280',
    }).then((result) => {
      if (result.isConfirmed) {
        // Reset state
        setUserData({
          username: "",
          role: "",
          accessToken: "",
          userId: "",
          isLoggedIn: false,
        });
        sessionStorage.removeItem("userData");
        navigate("/");
        setMobileMenuOpen(false);
        setIsOpen(false);
      }
    });
  };

  // PrivateRoute Component - menggunakan state
  const PrivateRoute = ({ children }) => {
    if (!userData.isLoggedIn) {
      return <Navigate to="/signin" />;
    }
    return children;
  };

  // AdminRoute Component - menggunakan state
  const AdminRoute = ({ children }) => {
    if (!userData.isLoggedIn) {
      return <Navigate to="/signin" />;
    }
    if (userData.role === "User") {
      return <Navigate to="/" />;
    }
    return children;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-gradient-to-r from-gray-800 to-gray-900 text-white shadow-2xl sticky top-0 z-50 border-b border-gray-700">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <div className="text-2xl sm:text-3xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              R&R
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-2">
              <Link
                to={userData.isLoggedIn ? "/" : "/signin"}
                className="text-base text-gray-300 hover:text-blue-400 hover:bg-gray-700 transition-all duration-200 font-medium px-3 py-2 rounded-lg"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  Home
                </span>
              </Link>

              {userData.role === "User" && (
                <>
                  <Link
                    to={userData.isLoggedIn ? "/recomended" : "/signin"}
                    className="text-base text-gray-300 hover:text-blue-400 hover:bg-gray-700 transition-all duration-200 font-medium px-3 py-2 rounded-lg"
                  >
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      Recommended
                    </span>
                  </Link>
                  <Link
                    to={userData.isLoggedIn ? "/products" : "/signin"}
                    className="text-base text-gray-300 hover:text-blue-400 hover:bg-gray-700 transition-all duration-200 font-medium px-3 py-2 rounded-lg"
                  >
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                      Products
                    </span>
                  </Link>
                  <Link
                    to={userData.isLoggedIn ? "/orders" : "/signin"}
                    className="text-base text-gray-300 hover:text-blue-400 hover:bg-gray-700 transition-all duration-200 font-medium px-3 py-2 rounded-lg"
                  >
                    <span className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                      Orders
                    </span>
                  </Link>
                  <Link
                    to="/cart"
                    className="text-base text-gray-300 hover:text-blue-400 transition-colors duration-200 font-medium flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-700"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Cart
                  </Link>
                </>
              )}

              {userData.role === "Admin" && (
                <>
                  <Link
                    to="/admin/categories"
                    className="text-base text-gray-300 hover:text-blue-400 transition-colors duration-200 font-medium"
                  >
                    Categories
                  </Link>
                  <Link
                    to="/admin/users"
                    className="text-base text-gray-300 hover:text-blue-400 transition-colors duration-200 font-medium"
                  >
                    Users
                  </Link>
                  <Link
                    to="/admin/payments"
                    className="text-base text-gray-300 hover:text-blue-400 transition-colors duration-200 font-medium"
                  >
                    Payments
                  </Link>
                  <Link
                    to="/admin/wishlists"
                    className="text-base text-gray-300 hover:text-blue-400 transition-colors duration-200 font-medium"
                  >
                    Wishlists
                  </Link>
                  <Link
                    to="/admin/orders"
                    className="text-base text-gray-300 hover:text-blue-400 transition-colors duration-200 font-medium"
                  >
                    Orders
                  </Link>
                  <Link
                    to="/admin/interactions"
                    className="text-base text-gray-300 hover:text-blue-400 transition-colors duration-200 font-medium"
                  >
                    Interactions
                  </Link>
                </>
              )}
            </nav>

            {/* Desktop Auth Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              {userData.isLoggedIn ? (
                <div className="relative">
                  <button
                    onClick={toggleMenu}
                    className="flex items-center space-x-2 bg-gray-700/50 hover:bg-gray-700 px-4 py-2 rounded-lg transition-all duration-200 border border-gray-600"
                  >
                    <span className="text-sm font-medium text-gray-200">
                      Welcome, {userData.username || 'User'}
                    </span>
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-xl overflow-hidden z-10 border border-gray-700">
                      <button
                        className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-gray-700 hover:text-blue-400 transition-colors duration-150"
                        onClick={() => {
                          navigate("/profile");
                          setIsOpen(false);
                        }}
                      >
                        Profile
                      </button>
                      <button
                        className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-red-900/20 transition-colors duration-150"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link to="/signin">
                    <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium shadow-lg">
                      Sign in
                    </button>
                  </Link>
                  <Link to="/signup">
                    <button className="bg-gradient-to-r from-green-600 to-green-700 text-white px-5 py-2 rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 font-medium shadow-lg">
                      Sign Up
                    </button>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-700 transition-colors duration-200"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden pb-4 border-t border-gray-700 mt-2">
              <nav className="flex flex-col space-y-1 mt-4">
                <Link
                  to={userData.isLoggedIn ? "/" : "/signin"}
                  className="px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-blue-400 rounded-lg transition-all duration-200 flex items-center gap-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <span className="font-medium">Home</span>
                </Link>

                {userData.role === "User" && (
                  <>
                    <Link
                      to={userData.isLoggedIn ? "/recomended" : "/signin"}
                      className="px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-blue-400 rounded-lg transition-all duration-200 flex items-center gap-3"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      <span className="font-medium">Recommended</span>
                    </Link>
                    <Link
                      to={userData.isLoggedIn ? "/products" : "/signin"}
                      className="px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-blue-400 rounded-lg transition-all duration-200 flex items-center gap-3"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                      <span className="font-medium">Products</span>
                    </Link>
                    <Link
                      to={userData.isLoggedIn ? "/orders" : "/signin"}
                      className="px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-blue-400 rounded-lg transition-all duration-200 flex items-center gap-3"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <span className="font-medium">Orders</span>
                    </Link>
                    <Link
                      to="/cart"
                      className="px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-blue-400 rounded-lg transition-all duration-200 flex items-center gap-3"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span className="font-medium">Cart</span>
                    </Link>
                  </>
                )}

                {userData.role === "Admin" && (
                  <>
                    <Link
                      to="/admin/categories"
                      className="px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-blue-400 rounded-lg transition-all duration-200 flex items-center gap-3"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                      </svg>
                      <span className="font-medium">Categories</span>
                    </Link>
                    <Link
                      to="/admin/users"
                      className="px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-blue-400 rounded-lg transition-all duration-200 flex items-center gap-3"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                      <span className="font-medium">Users</span>
                    </Link>
                    <Link
                      to="/admin/payments"
                      className="px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-blue-400 rounded-lg transition-all duration-200 flex items-center gap-3"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm-6 0V7a2 2 0 012-2h2a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2z" />
                      </svg>
                      <span className="font-medium">Payments</span>
                    </Link>
                    <Link
                      to="/admin/wishlists"
                      className="px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-blue-400 rounded-lg transition-all duration-200 flex items-center gap-3"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      <span className="font-medium">Wishlists</span>
                    </Link>
                    <Link
                      to="/admin/orders"
                      className="px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-blue-400 rounded-lg transition-all duration-200 flex items-center gap-3"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <span className="font-medium">Orders</span>
                    </Link>
                    <Link
                      to="/admin/interactions"
                      className="px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-blue-400 rounded-lg transition-all duration-200 flex items-center gap-3"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span className="font-medium">Interactions</span>
                    </Link>
                  </>
                )}
              </nav>

              {/* Mobile Auth Buttons */}
              <div className="mt-4 space-y-2">
                {userData.isLoggedIn ? (
                  <>
                    <button
                      className="w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-blue-400 rounded-lg transition-colors duration-200"
                      onClick={() => {
                        navigate("/profile");
                        setMobileMenuOpen(false);
                      }}
                    >
                      Profile - {userData.username || 'User'}
                    </button>
                    <button
                      className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-900/20 rounded-lg transition-colors duration-200"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/signin" className="block">
                      <button
                        className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Sign in
                      </button>
                    </Link>
                    <Link to="/signup" className="block">
                      <button
                        className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Sign Up
                      </button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto">
        <Routes>
          <Route path="/" element={<Home userData={userData} />} />
          <Route 
            path="/signin" 
            element={
              userData.isLoggedIn ? (
                <Navigate to="/" replace />
              ) : (
                <SignIn onLogin={handleLogin} />
              )
            } 
          />
          <Route path="/signup" element={<SignUp />} />
          <Route
            path="/recomended"
            element={
              <PrivateRoute>
                <Recomended 
                  userId={userData.userId}
                  accessToken={userData.accessToken}
                />
              </PrivateRoute>
            }
          />
          <Route
            path="/products"
            element={
              <PrivateRoute>
                <Product 
                  userId={userData.userId}
                  accessToken={userData.accessToken}
                />
              </PrivateRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <PrivateRoute>
                <OrderPage
                  userId={userData.userId}
                  accessToken={userData.accessToken}
                />
              </PrivateRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <PrivateRoute>
                <Cart
                  userId={userData.userId}
                  accessToken={userData.accessToken}
                />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <ProfilePage
                  userId={userData.userId}
                  username={userData.username}
                  accessToken={userData.accessToken}
                  role={userData.role}
                />
              </PrivateRoute>
            }
          />
          
          {/* Admin Routes */}
          <Route 
            path="/admin" 
            element={
              <AdminRoute>
                <Navigate to="/admin/categories" replace />
              </AdminRoute>
            } 
          />
          <Route
            path="/admin/categories"
            element={
              <AdminRoute>
                <AdminSepatu accessToken={userData.accessToken} />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <AdminRoute>
                <AdminUser accessToken={userData.accessToken} />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/payments"
            element={
              <AdminRoute>
                <AdminPayments accessToken={userData.accessToken} />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/wishlists"
            element={
              <AdminRoute>
                <AdminWishlists accessToken={userData.accessToken} />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/orders"
            element={
              <AdminRoute>
                <AdminOrders accessToken={userData.accessToken} />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/interactions"
            element={
              <AdminRoute>
                <AdminInteractions accessToken={userData.accessToken} />
              </AdminRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

// Export AppContent sebagai App
export default AppContent;