import React from 'react';
import ProfileHeader from '../components/ProfileHeader';
import ProfileWelcome from '../components/ProfileWelcome';
import ProfileCard from '../components/ProfileCard';
import AddressesSection from '../components/AddressesSection';
import Footer from '../components/Footer';

const ProfilePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <ProfileHeader />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProfileWelcome />
        <div className="mt-8">
          <ProfileCard />
        </div>
        <div className="mt-8">
          <AddressesSection />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProfilePage;
