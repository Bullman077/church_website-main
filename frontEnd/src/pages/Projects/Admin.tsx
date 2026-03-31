import { useState, useEffect } from 'react';

const Admin = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [sliderImages, setSliderImages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showSliderForm, setShowSliderForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('all');
  const [activeSection, setActiveSection] = useState<'orders' | 'products' | 'slider'>('orders');

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    desc: '',
    category: 'sacramentals',
    subcategory: '',
    features: '',
    sizes: '',
    imageFile: null as File | null,
    previewUrl: ''
  });

  const [sliderFormData, setSliderFormData] = useState({
    imageFile: null as File | null,
    previewUrl: '',
    message: '',
    editingIndex: null as number | null
  });

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [ordersRes, productsRes, configRes] = await Promise.all([
        fetch('http://localhost:5000/api/orders'),
        fetch('http://localhost:5000/api/products'),
        fetch('http://localhost:5000/api/config')
      ]);
      if (ordersRes.ok) setOrders(await ordersRes.json());
      if (productsRes.ok) setProducts(await productsRes.json());
      if (configRes.ok) {
        const config = await configRes.json();
        setSliderImages(config.SLIDER_IMAGES || []);
      }
    } catch (err) { console.error(err); }
    finally { setIsLoading(false); }
  };

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', formData.name);
    data.append('category', formData.category);
    data.append('subcategory', formData.subcategory);
    data.append('desc', formData.desc);
    if (formData.price) data.append('price', formData.price);
    if (formData.features) data.append('features', JSON.stringify(formData.features.split(',').map(s => s.trim()).filter(Boolean)));
    if (formData.sizes) data.append('sizes', JSON.stringify(formData.sizes.split(',').map(s => s.trim()).filter(Boolean)));
    if (formData.imageFile) data.append('image', formData.imageFile);

    try {
      const url = editingProduct ? `http://localhost:5000/api/products/${editingProduct.id}` : 'http://localhost:5000/api/products';
      const method = editingProduct ? 'PUT' : 'POST';
      const res = await fetch(url, { method, body: data });
      if (res.ok) { fetchData(); setShowProductForm(false); setEditingProduct(null); }
    } catch (err) { console.error(err); }
  };

  const handleLogout = () => { localStorage.removeItem('csa_admin_auth'); window.location.href = '/login'; };

  const categories = ['all', 'sacramentals', 'tshirts', 'chairs', 'instruments', 'other'];
  const filteredProducts = activeTab === 'all' ? products : products.filter(p => p.category === activeTab);
  const categoryIcons: any = { all: '📱', sacramentals: '✦', tshirts: '👕', chairs: '🪑', instruments: '🎵', other: '✨' };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Topbar */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 sm:px-6 lg:px-8">
          <div className="text-xl font-extrabold text-gray-900">CSA <span className="text-indigo-600">Admin</span></div>
          <nav className="flex items-center gap-4">
            {['orders','products','slider'].map(sec => (
              <button
                key={sec}
                onClick={() => setActiveSection(sec as any)}
                className={`font-semibold text-sm sm:text-base ${activeSection===sec ? 'text-indigo-600' : 'text-gray-500'} hover:text-indigo-600`}
              >
                {sec.charAt(0).toUpperCase() + sec.slice(1)}
              </button>
            ))}
            <div className="w-px h-6 bg-gray-300"></div>
            <a href="/" className="text-gray-700 font-medium text-sm sm:text-base hover:text-gray-900">Back to Shop</a>
            <button onClick={handleLogout} className="ml-2 px-3 py-1 text-sm font-medium bg-gray-200 hover:bg-gray-300 rounded">Logout</button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-indigo-600 text-white rounded-xl p-5 shadow flex flex-col gap-1">
            <span className="text-sm font-medium opacity-90">Total Orders</span>
            <span className="text-2xl font-bold">{orders.length}</span>
          </div>
          <div className="bg-green-500 text-white rounded-xl p-5 shadow flex flex-col gap-1">
            <span className="text-sm font-medium opacity-90">Total Revenue</span>
            <span className="text-2xl font-bold">KES {orders.reduce((sum, o) => sum + (Number(o.total) || 0),0).toLocaleString()}</span>
          </div>
          <div className="bg-indigo-300 text-white rounded-xl p-5 shadow flex flex-col gap-1">
            <span className="text-sm font-medium opacity-90">Total Products</span>
            <span className="text-2xl font-bold">{products.length}</span>
          </div>
        </div>

        {/* Sections */}
        {activeSection==='orders' && (
          <div>
            <h2 className="text-xl font-bold mb-4">Order Management</h2>
            {isLoading ? <p className="text-gray-500">Loading orders...</p> : (
              <div className="overflow-x-auto bg-white rounded-xl shadow p-4">
                <table className="min-w-full table-auto">
                  <thead className="border-b">
                    <tr className="text-gray-500 text-left">
                      {['Order ID','Customer','Phone','Total Price','Status','Date'].map(th=>(
                        <th key={th} className="py-2 px-3">{th}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order=>(
                      <tr key={order.id} className="border-b hover:bg-gray-50">
                        <td className="py-2 px-3 font-bold">#{order.id}</td>
                        <td className="py-2 px-3">{order.customer_name}</td>
                        <td className="py-2 px-3">{order.customer_phone}</td>
                        <td className="py-2 px-3 font-semibold">KES {order.total}</td>
                        <td className="py-2 px-3">
                          <select
                            value={order.status}
                            onChange={e=>{}}
                            className={`px-2 py-1 rounded font-bold text-sm ${order.status==='pending'?'bg-yellow-100 text-yellow-600':'bg-green-100 text-green-600'}`}
                          >
                            <option value="pending">PENDING</option>
                            <option value="shipped">SHIPPED</option>
                            <option value="completed">COMPLETED</option>
                            <option value="cancelled">CANCELLED</option>
                          </select>
                        </td>
                        <td className="py-2 px-3 text-gray-500 text-sm">{new Date(order.created_at).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Product Section */}
        {activeSection==='products' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Product Overview</h2>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700" onClick={()=>setShowProductForm(true)}>+ Add Product</button>
            </div>
            <div className="flex gap-2 overflow-x-auto mb-4">
              {categories.map(tab=>(
                <button
                  key={tab}
                  onClick={()=>setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full flex items-center gap-1 text-sm font-semibold whitespace-nowrap ${
                    activeTab===tab?'bg-indigo-600 text-white shadow-md':'bg-gray-200 text-gray-700'
                  }`}
                >
                  <span>{categoryIcons[tab]}</span>
                  <span>{tab==='all'?'All Products':tab}</span>
                </button>
              ))}
            </div>
            <div className="overflow-x-auto bg-white rounded-xl shadow p-4">
              <table className="min-w-full table-auto">
                <thead className="border-b">
                  <tr className="text-gray-500 text-left">
                    {['Image','Name','Category','Price','Actions'].map(th=>(
                      <th key={th} className="py-2 px-3">{th}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map(product=>(
                    <tr key={product.id} className="border-b hover:bg-gray-50">
                      <td className="py-2 px-3">{product.img?<img src={product.img} className="w-12 h-12 object-cover rounded" />:<div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center">🖼️</div>}</td>
                      <td className="py-2 px-3 font-semibold">{product.name}</td>
                      <td className="py-2 px-3 flex items-center gap-1"><span>{categoryIcons[product.category]||'📦'}</span><span className="text-xs uppercase opacity-70">{product.category}</span></td>
                      <td className="py-2 px-3 font-bold text-indigo-600">{product.price?`KES ${product.price}`:'Rental'}</td>
                      <td className="py-2 px-3 flex justify-end gap-2">
                        <button className="px-2 py-1 text-indigo-600 border border-indigo-200 rounded hover:bg-indigo-50" onClick={()=>{}}>Edit</button>
                        <button className="px-2 py-1 text-red-600 bg-red-100 rounded hover:bg-red-200" onClick={()=>{}}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Slider Section */}
        {activeSection==='slider' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Slider Management</h2>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700" onClick={()=>setShowSliderForm(true)}>+ Add Slider Image</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {sliderImages.map((img: any, idx: number)=>{
                const url = typeof img==='string'?img:img.url;
                const msg = typeof img==='string'?'':img.message;
                return (
                  <div key={idx} className="relative rounded-xl overflow-hidden shadow border border-gray-200 h-56 flex flex-col">
                    <img src={url} className="w-full h-36 object-cover"/>
                    <div className="p-2 flex flex-col gap-1 bg-white flex-1">
                      <span className="text-xs font-bold uppercase text-indigo-600">Slide #{idx+1}</span>
                      <p className="text-sm text-gray-700 truncate">{msg}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default Admin;