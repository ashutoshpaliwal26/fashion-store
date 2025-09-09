import React, { useEffect, useState, type ChangeEvent } from 'react';
import { FiUser, FiPackage, FiMapPin, FiHeart, FiSettings, FiLogOut } from 'react-icons/fi';
import Loader from '../components/Loader';
import { apiClient } from '../utils/apiClient';
import { useNavigate } from 'react-router-dom';
import { FaSave, FaUser } from 'react-icons/fa';

interface UserProfileType {
  fname: string,
  lname: string,
  email: string,
  createAt: string,
  picture: string,
  isVerified: boolean,
  dateOfBirth : Date,
  phone : string,
  bio : string,
}
const UserProfilePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();
  const [saveLoading, setSaveLoading] = useState<boolean>(false);
  const [user, setUser] = useState<UserProfileType>({
    fname: "",
    lname: "",
    email: "",
    createAt: "",
    phone: "",
    dateOfBirth: new Date(),
    bio: "",
    picture: "",
    isVerified : false
  });

  const navigationItems = [
    { id: 'profile', label: 'Profile', icon: FiUser },
    { id: 'orders', label: 'My Orders', icon: FiPackage },
    { id: 'addresses', label: 'Addresses', icon: FiMapPin },
    { id: 'wishlist', label: 'Wishlist', icon: FiHeart },
    { id: 'settings', label: 'Settings', icon: FiSettings },
  ];

  // Mock data
  const orders = [
    {
      id: '#ORD-001',
      date: '2024-01-15',
      status: 'Delivered',
      total: 488,
      items: [
        { name: 'Silk Midi Dress', image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=200' },
        { name: 'Cashmere Sweater', image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=200' },
      ],
    },
    {
      id: '#ORD-002',
      date: '2024-01-10',
      status: 'In Transit',
      total: 349,
      items: [
        { name: 'Tailored Blazer', image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=200' },
      ],
    },
  ];

  const wishlistItems = [
    {
      id: 1,
      name: 'Designer Handbag',
      price: 459,
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
    {
      id: 2,
      name: 'Pleated Midi Skirt',
      price: 129,
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=200',
    },
  ];

  const fetchUserDetails = async () => {
    setLoading(true);
    try {
      console.log({ token: localStorage.getItem("user_token") })
      const res = await apiClient.get("/auth/profile", {
        headers: {
          Authorization: `Bearer ${JSON.parse(localStorage.getItem('user_token') as string)}`
        }
      })

      if (res.status === 200) {
        const userProfile = res.data.user
        const date = new Date(userProfile.createdAt);
        const parsedDate = date.toLocaleString("en-US", { month: "short", year: "numeric" });
        console.log(res.data.user);
        setUser({
          fname: userProfile.name.split(" ")[0],
          lname : userProfile.name.split(" ")[1],
          email: userProfile.email,
          createAt: parsedDate,
          picture: userProfile.picture,
          isVerified: userProfile.isVerified,
          dateOfBirth : userProfile.dateOfBirth,
          bio : userProfile.bio,
          phone : userProfile.phone
        });
      }
    } catch (err) {
      navigate("/login");
    } finally {
      setLoading(false);
    }
  }

  const handelEditProfileChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setUser((prev) =>{
      return {
        ...prev,
        [e.target.name] : e.target.value
      }
    })
  }


  useEffect(() => {
    fetchUserDetails();
  }, [])

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            {/* Header with Edit Button */}
            {
              loading ? <Loader /> : <>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className='flex gap-2 items-end justify-start w-full h-8'>
                      <h2 className="text-2xl font-bold">My Profile</h2>
                      <button className={`text-xs font-bold ${user && user.isVerified ? "text-green-500" : "text-red-500"}`}>({user && user.isVerified ? "Verified" : "Not Verified"})</button>
                    </div>
                    <p className="text-gray-500">Manage your personal information</p>
                  </div>
                </div>

                {/* Profile Card */}
                <div className="card p-6 space-y-6">
                  {/* Profile Picture and Basic Info */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pb-6 border-b border-gray-100">
                    <div className="relative group">
                      <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                        {user.picture !== "" &&<img src={user.picture} alt='user profile' />}
                        {!user && <FaUser size={20}/>}
                      </div>
                      <button
                        className="cursor-pointer absolute -bottom-1 -right-1 bg-white p-2 rounded-full shadow-md hover:bg-gray-50 transition-colors duration-200"
                        onClick={() => {/* Add photo upload functionality */ }}
                      >
                        <FiSettings size={16} className="text-gray-600" />
                      </button>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold">{user && `${user.fname} ${user.lname}`}</h3>
                      <p className="text-gray-600">{user && user.email}</p>
                      <p className="text-sm text-gray-500 mt-1">Member since {user && user.createAt}</p>
                    </div>
                  </div>

                  {/* Personal Information */}
                  <div className="space-y-6">
                    <h4 className="text-lg font-semibold">Personal Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                        <input name="fname" placeholder="John" className="input-field" value={user && user.fname} onChange={handelEditProfileChange} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                        <input name="fname" placeholder="Doe" className="input-field" value={user && user.lname} onChange={handelEditProfileChange} />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input name="email" placeholder="john@example.com" className="input-field" value={user && user.email} onChange={handelEditProfileChange} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                        <input name="phone" placeholder="+11234512345" className="input-field" value={user && user.phone} onChange={handelEditProfileChange} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                        <input name="dateOfBirt" type="date" className="input-field" value={user && user.dateOfBirth} onChange={handelEditProfileChange} />
                      </div>
                    </div>
                  </div>

                  {/* About Me */}
                  <div className="pt-4">
                    <h4 className="text-lg font-semibold mb-3">About Me</h4>
                    <textarea name="bio" placeholder='Bio Section.' className="input-field min-h-[100px]" value={user.bio} onChange={handelEditProfileChange} />
                  </div>
                  <div className='w-full h-full'>
                    <button
                      className="inline-flex items-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-full shadow-sm text-white bg-accent hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent/80 transition-colors duration-200"
                      onClick={() => {/* Add edit functionality */ }}
                    >
                      <FaSave size={16} className="mr-2" aria-hidden="true" />
                      {saveLoading ? "Saving..." : "Save"}
                    </button>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="card p-4 text-center">
                    <div className="text-2xl font-bold text-accent">12</div>
                    <p className="text-sm text-gray-600">Orders</p>
                  </div>
                  <div className="card p-4 text-center">
                    <div className="text-2xl font-bold text-accent">5</div>
                    <p className="text-sm text-gray-600">Wishlist Items</p>
                  </div>
                  <div className="card p-4 text-center">
                    <div className="text-2xl font-bold text-accent">2</div>
                    <p className="text-sm text-gray-600">Saved Addresses</p>
                  </div>
                </div>
              </>
            }
          </div>
        );

      case 'orders':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Order History</h2>
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="card">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div>
                      <h3 className="font-semibold">{order.id}</h3>
                      <p className="text-sm text-secondary">Placed on {order.date}</p>
                    </div>
                    <div className="flex items-center space-x-4 mt-2 sm:mt-0">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${order.status === 'Delivered'
                        ? 'bg-green-100 text-green-600'
                        : 'bg-blue-100 text-blue-600'
                        }`}>
                        {order.status}
                      </span>
                      <span className="font-semibold">${order.total}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    {order.items.map((item, index) => (
                      <img
                        key={index}
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    ))}
                    <div className="flex-1">
                      <p className="text-sm text-secondary">
                        {order.items.length} item{order.items.length > 1 ? 's' : ''}
                      </p>
                    </div>
                    <button className="btn-secondary">View Details</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'addresses':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Saved Addresses</h2>
              <button className="btn-primary">Add New Address</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold">Home</h3>
                  <span className="bg-accent text-white text-xs px-2 py-1 rounded-full">Default</span>
                </div>
                <p className="text-secondary text-sm">
                  Sarah Johnson<br />
                  123 Fashion Street<br />
                  New York, NY 10001<br />
                  United States
                </p>
                <div className="flex space-x-2 mt-4">
                  <button className="btn-secondary text-sm">Edit</button>
                  <button className="text-red-500 text-sm hover:underline">Delete</button>
                </div>
              </div>
              <div className="card border-2 border-dashed border-gray-200 flex items-center justify-center min-h-[150px]">
                <button className="text-accent hover:underline">+ Add New Address</button>
              </div>
            </div>
          </div>
        );

      case 'wishlist':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Wishlist ({wishlistItems.length} items)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlistItems.map((item) => (
                <div key={item.id} className="card p-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold mb-2">{item.name}</h3>
                    <p className="text-accent font-bold mb-3">${item.price}</p>
                    <div className="space-y-2">
                      <button className="btn-primary w-full text-sm">Add to Cart</button>
                      <button className="btn-secondary w-full text-sm">Remove</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Account Settings</h2>
            <div className="space-y-6">
              <div className="card">
                <h3 className="font-semibold mb-4">Email Preferences</h3>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="checkbox" defaultChecked className="text-accent focus:ring-accent" />
                    <span className="ml-2">Order updates and shipping notifications</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" defaultChecked className="text-accent focus:ring-accent" />
                    <span className="ml-2">New arrivals and product recommendations</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="text-accent focus:ring-accent" />
                    <span className="ml-2">Promotional offers and sales</span>
                  </label>
                </div>
              </div>

              <div className="card">
                <h3 className="font-semibold mb-4">Privacy Settings</h3>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="checkbox" defaultChecked className="text-accent focus:ring-accent" />
                    <span className="ml-2">Allow personalized recommendations</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="text-accent focus:ring-accent" />
                    <span className="ml-2">Share data with partners for better experience</span>
                  </label>
                </div>
              </div>

              <div className="card">
                <h3 className="font-semibold mb-4">Account Actions</h3>
                <div className="space-y-3">
                  <button className="btn-secondary">Change Password</button>
                  <button className="text-red-500 hover:underline">Delete Account</button>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="card">
              <div className="flex items-center space-x-3 mb-6 pb-6 border-b border-gray-200">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white font-semibold object-contain">{user && user.fname.slice(0, 2).toUpperCase()}</div>
                <div>
                  <h3 className="font-semibold">{user && `${user.fname} ${user.lname}`}</h3>
                  <p className="text-sm text-secondary">Premium Member</p>
                </div>
              </div>

              {/* Desktop Navigation */}
              <nav className="hidden lg:block space-y-2">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors duration-300 ${activeTab === item.id
                        ? 'bg-accent text-white'
                        : 'text-secondary hover:text-primary hover:bg-light'
                        }`}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
                <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left text-red-500 hover:bg-red-50 transition-colors duration-300 mt-4 pt-4 border-t border-gray-200">
                  <FiLogOut size={18} />
                  <span>Sign Out</span>
                </button>
              </nav>

              {/* Mobile Navigation */}
              <div className="lg:hidden">
                <select
                  value={activeTab}
                  onChange={(e) => setActiveTab(e.target.value)}
                  className="input-field w-full"
                >
                  {navigationItems.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="card">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;