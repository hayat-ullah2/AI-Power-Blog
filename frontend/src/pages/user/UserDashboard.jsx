import React, { useEffect, useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import moment from 'moment';
import { Link } from 'react-router-dom';

const UserDashboard = () => {
  const { axios, user, logout } = useAppContext();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      const { data } = await axios.get('/api/user/dashboard');
      if (data.success) {
        setDashboardData(data.dashboardData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">User Dashboard</h1>
            <p className="text-sm text-gray-600">Welcome back, {user?.name}!</p>
          </div>
          <div className="flex gap-4">
            <Link
              to="/"
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
            >
              Home
            </Link>
            <button
              onClick={logout}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-500 text-sm font-medium">Total Blogs</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              {dashboardData?.totalBlogs || 0}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-500 text-sm font-medium">My Comments</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              {dashboardData?.totalComments || 0}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-gray-500 text-sm font-medium">Account Status</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">Active</p>
          </div>
        </div>

        {/* Recent Blogs */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Recent Blogs</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {dashboardData?.recentBlogs?.length > 0 ? (
                dashboardData.recentBlogs.map((blog) => (
                  <Link
                    key={blog._id}
                    to={`/blog/${blog._id}`}
                    className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 hover:text-blue-600">
                          {blog.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {blog.subtitle}
                        </p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <span>{blog.category}</span>
                          <span>{moment(blog.createdAt).format('MMM DD, YYYY')}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-gray-500 text-center py-8">No blogs available</p>
              )}
            </div>
          </div>
        </div>

        {/* My Comments */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">My Recent Comments</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {dashboardData?.userComments?.length > 0 ? (
                dashboardData.userComments.map((comment) => (
                  <div
                    key={comment._id}
                    className="p-4 border border-gray-200 rounded-lg"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <Link
                        to={`/blog/${comment.blog?._id}`}
                        className="text-sm font-medium text-blue-600 hover:text-blue-800"
                      >
                        On: {comment.blog?.title}
                      </Link>
                      <span className={`text-xs px-2 py-1 rounded ${
                        comment.isApproved 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {comment.isApproved ? 'Approved' : 'Pending'}
                      </span>
                    </div>
                    <p className="text-gray-700">{comment.content}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {moment(comment.createdAt).fromNow()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-8">No comments yet</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
