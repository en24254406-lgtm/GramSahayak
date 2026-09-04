import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Bell, ArrowLeft, Calendar, Image as ImageIcon, X, ZoomIn, Download } from "lucide-react";
import { getNotifications } from "../api/adminApi";
import API from "../api/axios";

function NotificationsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [showImageModal, setShowImageModal] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await getNotifications();
        setNotifications(res.data || []);
      } catch (err) {
        console.error("Failed to load notifications", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleDownloadImage = () => {
    if (selectedNotification?.image_url) {
      const link = document.createElement('a');
      link.href = selectedNotification.image_url;
      link.download = `notification-${selectedNotification.title || 'image'}.jpg`;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 via-red-700 to-orange-600 shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-white hover:text-red-200 transition-colors -ml-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full hover:bg-white/20"
            >
              <ArrowLeft size={24} />
              <span className="font-medium">Back</span>
            </button>
            <div className="flex-1">
              <div className="flex items-center gap-4">
                <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full">
                  <Bell size={36} className="text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-white">Notifications</h1>
                  <p className="text-red-100 mt-1 text-lg">Stay updated with latest government scheme announcements</p>
                </div>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Bell size={20} className="text-white" />
              <span className="text-white font-medium">{notifications.length} New</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-red-200 border-t-red-600"></div>
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="bg-gradient-to-br from-red-100 to-orange-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <Bell size={48} className="text-red-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">No Notifications</h3>
            <p className="text-gray-500 text-lg">You're all caught up! Check back later for updates.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {notifications.map((n, index) => (
              <div
                key={n.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100 hover:border-red-200"
                onClick={() => {
                  if (n.image_url) {
                    console.log('Opening modal for notification:', n.title, 'Image URL:', n.image_url);
                    setSelectedNotification(n);
                    setShowImageModal(true);
                  }
                }}
              >
                <div className="flex flex-col md:flex-row">
                  {n.image_url ? (
                    <div className="md:w-64 h-56 md:h-auto flex-shrink-0 relative group bg-white cursor-pointer overflow-hidden border-r border-gray-200">
                      <img
                        src={n.image_url}
                        alt={n.title}
                        className="w-full h-full object-cover bg-gray-50 transition-transform duration-300 group-hover:scale-105"
                        loading="eager"
                        style={{ minHeight: '200px', display: 'block' }}
                        onError={(e) => {
                          console.error('Image failed to load:', n.image_url);
                          e.target.style.display = 'none';
                          e.target.parentElement.style.background = 'linear-gradient(to bottom right, #fee2e2, #fed7aa)';
                        }}
                        onLoad={() => {
                          console.log('Image loaded successfully:', n.image_url);
                        }}
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center pointer-events-none">
                        <ZoomIn size={32} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </div>
                  ) : (
                    <div className="md:w-64 h-56 md:h-auto flex-shrink-0 bg-gradient-to-br from-red-100 to-orange-100 flex items-center justify-center">
                      <ImageIcon size={48} className="text-red-400" />
                    </div>
                  )}
                  
                  <div className="flex-1 p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{n.title}</h3>
                      <span className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-md">
                        New
                      </span>
                    </div>
                    
                    <p className="text-gray-600 leading-relaxed mb-4 whitespace-pre-wrap">
                      {n.message}
                    </p>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 inline-flex px-3 py-1.5 rounded-full">
                      <Calendar size={16} className="text-red-500" />
                      <span>{new Date(n.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Image Modal */}
      {showImageModal && selectedNotification && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={() => setShowImageModal(false)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute top-4 right-4 z-10 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-colors"
            >
              <X size={24} className="text-gray-800" />
            </button>
            <button
              onClick={handleDownloadImage}
              className="absolute top-4 left-4 z-10 bg-white rounded-full p-3 shadow-lg hover:bg-gray-100 transition-colors"
              title="Download image"
            >
              <Download size={24} className="text-gray-800" />
            </button>
            <div className="bg-white rounded-lg overflow-hidden shadow-2xl">
              <img
                src={selectedNotification.image_url}
                alt={selectedNotification.title}
                className="w-full h-auto max-h-[85vh] object-contain"
                onError={(e) => {
                  console.error('Image failed to load:', selectedNotification.image_url);
                  e.target.style.display = 'none';
                }}
                onLoad={() => {
                  console.log('Image loaded successfully:', selectedNotification.image_url);
                }}
              />
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/70 to-transparent p-6 rounded-b-lg">
              <h3 className="text-white text-xl font-bold">{selectedNotification.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationsPage;
