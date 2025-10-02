import React, { useState } from 'react'
import Title from '../../components/Title'
import { assets, dashboardDummyData } from '../../assets/assets'

const Dashboard = () => {
  const [dashboardData, setDashBoardData] = useState(dashboardDummyData)

  return (
    <div className="p-6">
      {/* Dashboard Title */}
      <Title
        align="left"
        font="outfit"
        title="Dashboard"
        subTitle="Monitor your room listings, track bookings and analyze revenue—all in one place. Stay updated with real-time insights to ensure smooth operations."
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
        {/* Total Bookings */}
        <div className="bg-blue-50 border border-blue-100 rounded-lg flex items-center p-4">
          <img src={assets.totalBookingIcon} alt="" className="hidden sm:block h-10" />
          <div className="ml-4 font-medium">
            <p className="text-blue-500 text-lg">Total Bookings</p>
            <p className="text-gray-600 text-base">{dashboardData.totalBookings}</p>
          </div>
        </div>

        {/* Total Revenue */}
        <div className="bg-blue-50 border border-blue-100 rounded-lg flex items-center p-4">
          <img src={assets.totalRevenueIcon} alt="" className="hidden sm:block h-10" />
          <div className="ml-4 font-medium">
            <p className="text-blue-500 text-lg">Total Revenue</p>
            <p className="text-gray-600 text-base">₹ {dashboardData.totalRevenue}</p>
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <h2 className="text-xl text-gray-800 font-semibold mb-4">Recent Bookings</h2>
      <div className="w-full max-w-4xl border border-gray-300 rounded-lg overflow-y-scroll max-h-80">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-gray-800 font-medium">User Name</th>
              <th className="py-3 px-4 text-gray-800 font-medium hidden sm:table-cell">Room Name</th>
              <th className="py-3 px-4 text-gray-800 font-medium text-center">Total Amount</th>
              <th className="py-3 px-4 text-gray-800 font-medium text-center">Payment Status</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {dashboardData.bookings.map((item, index) => (
              <tr key={index} className="border-t border-gray-200">
                <td className="py-3 px-4 text-gray-700">{item.user.username}</td>
                <td className="py-3 px-4 text-gray-700 hidden sm:table-cell">{item.room.roomType}</td>
                <td className="py-3 px-4 text-gray-700 text-center">₹ {item.totalPrice}</td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`py-1 px-3 text-xs font-semibold rounded-full ${
                      item.isPaid
                        ? 'bg-green-200 text-green-700'
                        : 'bg-yellow-200 text-yellow-700'
                    }`}
                  >
                    {item.isPaid ? 'Completed' : 'Pending'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard
