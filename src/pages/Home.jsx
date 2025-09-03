// src/pages/ProfilePage.jsx
import React from "react";
import FooterNav from "../components/FooterNav";

const ProfilePage = ({ currentPage, setCurrentPage }) => {
  return (
    <div className="flex flex-col items-center justify-between min-h-screen bg-gray-50">
      <div className="w-80 bg-white shadow-md border rounded-md flex flex-col">
        {/* Header */}
        <div className="border-b px-4 py-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Account Settings
          </h2>
        </div>

        {/* Profile Content */}
        <div className="p-4 flex flex-col">
          {/* Profile Info */}
          <div className="flex items-center gap-3 mb-4">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="Profile"
              className="w-14 h-14 rounded-full"
            />
            <div>
              <h3 className="text-base font-semibold text-gray-900">
                Marry Doe
              </h3>
              <p className="text-sm text-gray-500">Marry@email.com</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam
            erat, sed diam.
          </p>
        </div>
      </div>

      {/* Footer Navigation */}
      <FooterNav currentPage={currentPage} setCurrentPage={setCurrentPage} />
    </div>
  );
};

export default ProfilePage;
