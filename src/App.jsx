import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Camera, Save } from 'lucide-react';

const App = () => {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Product designer passionate about creating beautiful experiences.'
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Edit Profile</h1>
          <p className="text-gray-400">Update your personal information</p>
        </header>

        <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl rounded-2xl p-8 border border-blue-500/30 shadow-2xl">
          {/* Avatar Section */}
          <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-700/50">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-blue-500 rounded-full hover:bg-blue-600 transition-all shadow-lg">
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{profile.name}</h3>
              <p className="text-gray-400">{profile.email}</p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-gray-300 font-medium mb-2 block flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-400" />
                  Full Name
                </label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full bg-gray-700/50 text-white rounded-xl px-4 py-3 border border-gray-600 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="text-gray-300 font-medium mb-2 block flex items-center gap-2">
                  <Mail className="w-4 h-4 text-blue-400" />
                  Email
                </label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="w-full bg-gray-700/50 text-white rounded-xl px-4 py-3 border border-gray-600 focus:border-blue-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-gray-300 font-medium mb-2 block flex items-center gap-2">
                  <Phone className="w-4 h-4 text-blue-400" />
                  Phone
                </label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="w-full bg-gray-700/50 text-white rounded-xl px-4 py-3 border border-gray-600 focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="text-gray-300 font-medium mb-2 block flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-400" />
                  Location
                </label>
                <input
                  type="text"
                  value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  className="w-full bg-gray-700/50 text-white rounded-xl px-4 py-3 border border-gray-600 focus:border-blue-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-gray-300 font-medium mb-2 block">Bio</label>
              <textarea
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full bg-gray-700/50 text-white rounded-xl px-4 py-3 border border-gray-600 focus:border-blue-500 outline-none resize-none"
                rows="4"
              />
            </div>

            <div className="flex gap-4 pt-6 border-t border-gray-700/50">
              <button className="flex-1 py-3 bg-gray-700/50 text-white rounded-xl font-semibold hover:bg-gray-700/70 transition-all">
                Cancel
              </button>
              <button className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2">
                <Save className="w-5 h-5" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
