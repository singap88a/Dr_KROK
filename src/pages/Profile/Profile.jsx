/**
 * Profile Dashboard - Professional Modern UI
 * React + TailwindCSS + react-icons
 * Features:
 *   • Two-column dashboard layout (Sidebar + Main Content)
 *   • Dynamic content based on selected menu item
 *   • My Courses, My Orders, My Profile, Logout pages
 *   • Premium design with glassmorphism effects
 *   • Full responsive design with mobile drawer
 *   • Light/Dark mode support
 */

import React, { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import {
  FaUser,
  FaShoppingCart,
  FaSignOutAlt,
  FaStar,
  FaExclamationTriangle,
  FaTimes,
  FaGraduationCap,
  FaHeart,
  FaBell,
  FaBook,
  FaBuilding,
  FaEnvelope,
  FaThLarge,
  FaFire,
} from "react-icons/fa";

import MyProfile from "./MyProfile";
import { useUser } from "../../context/UserContext";
import MyOrders from "./MyOrders";
import MyCourses from "./MyCourses";
import MyFavorites from "./MyFavorites";
import MyRatings from "./MyRatings";
import MyNotifications from "./MyNotifications";
import MyMaterials from "./MyMaterials";
import UniversityStudents from "./UniversityStudents";
import StudentDashboard from "./StudentDashboard";
import StudyTrackerReport from "./StudyTrackerReport";
import LogoutConfirmModal from "../../components/Modals/LogoutConfirmModal";
import { useApi } from "../../context/ApiContext";
import LoadingSpinner from "../../components/Common/LoadingSpinner";
import StudentOnboardingModal from "./StudentOnboardingModal";
import WelcomeMessagesModal from "../../components/Modals/WelcomeMessagesModal";
import ProfileSidebar from "../../components/Profile/ProfileSidebar";

export default function Profile() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { updateUser, logout, userData } = useUser();
  const { getOrders, getMyCourses, getMyProfile, getNotifications, getMyOrderMessages, request } = useApi();
  const [user, setUser] = useState(null);
  const selectedRole = user?.role || userData?.role || localStorage.getItem("DR_KROK_selected_role");
  const isRepRole = selectedRole === "university_rep" || selectedRole === "university_representative";
  const [activeTab, setActiveTab] = useState(() => {
    if (location.state?.activeTab) return location.state.activeTab;
    const initialRole = localStorage.getItem("DR_KROK_selected_role");
    const isRep = initialRole === "university_rep" || initialRole === "university_representative";
    return isRep ? "profile" : "dashboard";
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orders, setOrders] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [showWelcomeMessages, setShowWelcomeMessages] = useState(false);
  const [forceEdit, setForceEdit] = useState(false);
  const [onboardingSuccessNotice, setOnboardingSuccessNotice] = useState(false);
  const [onboardingIncompleteNotice, setOnboardingIncompleteNotice] = useState(false);
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(0);
  const [unreadOrdersMessagesCount, setUnreadOrdersMessagesCount] = useState(0);
  const [unreadOrderMessagesTabCount, setUnreadOrderMessagesTabCount] = useState(0);

  useEffect(() => {
    if (isRepRole && activeTab === "dashboard") {
      setActiveTab("profile");
    }
  }, [isRepRole, activeTab]);

  const updateOrdersMessagesCount = useCallback(() => {
    try {
      const savedReadIds = JSON.parse(localStorage.getItem("dr_krok_read_messages") || "[]");
      let unreadCount = 0;
      if (Array.isArray(orders)) {
        orders.forEach(order => {
          if (order && order.messages && Array.isArray(order.messages)) {
            unreadCount += order.messages.filter(m => m && m.id && !savedReadIds.includes(m.id)).length;
          }
        });
      }
      setUnreadOrdersMessagesCount(unreadCount);
    } catch (e) {
      console.warn("Failed to calculate unread orders messages count", e);
    }
  }, [orders]);

  useEffect(() => {
    updateOrdersMessagesCount();
    
    // Listen for order messages updates
    const handleUpdate = () => updateOrdersMessagesCount();
    window.addEventListener('orders-messages-updated', handleUpdate);
    return () => window.removeEventListener('orders-messages-updated', handleUpdate);
  }, [updateOrdersMessagesCount]);

  // Fetch notifications count
  const updateNotificationsCount = useCallback(async () => {
    try {
      const res = await getNotifications();
      if (res?.success) {
        const notifications = res?.data?.data || res?.data || [];
        const savedReadIds = JSON.parse(localStorage.getItem("dr_krok_read_notifications") || "[]");
        const unreadCount = Array.isArray(notifications) ? notifications.filter(n => n && n.id && !savedReadIds.includes(n.id)).length : 0;
        setUnreadNotificationsCount(unreadCount);
      }
    } catch (e) {
      console.warn("Failed to fetch notification count", e);
    }
  }, [getNotifications]);

  useEffect(() => {
    updateNotificationsCount();
    
    // Listen for notification updates
    const handleUpdate = () => {
      updateNotificationsCount();
      updateOrderMessagesTabCount();
    };
    window.addEventListener('notifications-updated', handleUpdate);
    return () => window.removeEventListener('notifications-updated', handleUpdate);
  }, [updateNotificationsCount]);

  // Fetch new order messages count
  const updateOrderMessagesTabCount = useCallback(async () => {
    try {
      const res = await getMyOrderMessages();
      if (res?.success) {
        const messages = res?.data?.messages || res?.messages || [];
        const savedReadIds = JSON.parse(localStorage.getItem("dr_krok_read_order_messages") || "[]");
        const unreadCount = Array.isArray(messages) ? messages.filter(m => m && m.id && !savedReadIds.includes(m.id)).length : 0;
        setUnreadOrderMessagesTabCount(unreadCount);
      }
    } catch (e) {
      console.warn("Failed to fetch order messages count", e);
    }
  }, [getMyOrderMessages]);

  useEffect(() => {
    updateOrderMessagesTabCount();
  }, [updateOrderMessagesTabCount]);

  const isProfileIncomplete = (u) => {
    if (!u) return false;
    const hasPhone = Boolean(u.phone && String(u.phone).trim() !== "");
    const hasUniversity = Boolean(
      u.university_id ||
      u.university?.id ||
      (typeof u.university === "string" && u.university.trim() !== "") ||
      u.university?.name
    );
    const hasYear = Boolean(u.college_year && String(u.college_year).trim() !== "");
    return !hasPhone || !hasUniversity || !hasYear;
  };

  // Fetch profile data on component mount
  useEffect(() => {
    let isMounted = true;
    const fetchProfile = async () => {
      try {
        const data = await getMyProfile();

        if (data?.success && data?.data && isMounted) {
          const full = {
            ...data.data,
            stats: {
              courses: data.data?.courses_count || 0,
              orders: data.data?.orders_count || 0,
              rating: data.data?.rating || 0,
            },
          };
          setUser(full);
          updateUser((prev) => ({ ...(prev || {}), ...full }));
          
          const isNewStudent = localStorage.getItem('DR_KROK_new_student_onboarding') === 'true';
          const shouldShowModal = isNewStudent || localStorage.getItem('DR_KROK_show_completion_modal') === 'true';
          if (!isRepRole && isProfileIncomplete(full) && shouldShowModal) {
            setShowCompletionModal(true);
          }
          // Clear completion modal flag
          localStorage.removeItem('DR_KROK_show_completion_modal');
        } else if (isMounted) {
          setError(data?.message || "Failed to load profile");
          toast.error(data?.message || "Failed to load profile");
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
        if (isMounted) {
          setError("Network error occurred");
          toast.error("Network error occurred");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProfile();
    return () => {
      isMounted = false;
    };
  }, []);

  // Fetch enrolled courses once when courses tab is active
  useEffect(() => {
    if (activeTab === "courses" && enrolledCourses.length === 0) {
      let isMounted = true;
      const fetchEnrolledCourses = async () => {
        try {
          setCoursesLoading(true);
          const courses = await getMyCourses();
          if (isMounted) {
            setEnrolledCourses(Array.isArray(courses) ? courses : []);
          }
        } catch (err) {
          console.error("Failed to fetch enrolled courses:", err);
        } finally {
          if (isMounted) setCoursesLoading(false);
        }
      };
      fetchEnrolledCourses();
      return () => {
        isMounted = false;
      };
    }
  }, [activeTab]);

  // Load real orders for the logged-in user
  useEffect(() => {
    const loadOrders = async () => {
      try {
        const ordersData = await getOrders();
        setOrders(Array.isArray(ordersData?.orders) ? ordersData.orders : Array.isArray(ordersData) ? ordersData : []);
      } catch (e) {
        console.warn("Failed to load orders", e);
      }
    };
    loadOrders();
  }, [getOrders]);

  // Set active tab from location state
  useEffect(() => {
    if (location.state?.activeTab) {
      setActiveTab(location.state.activeTab);
    }
  }, [location.state]);

  const menuItems = [
    ...(!isRepRole ? [
      { id: "dashboard", label: t('profile.sidebar.dashboard', 'Dashboard'), icon: FaThLarge },
      { id: "study_tracker", label: t('profile.sidebar.studyTracker', 'Study Tracker & Streak'), icon: FaFire }
    ] : []),
    { id: "profile", label: t('profile.sidebar.myProfile'), icon: FaUser },
    ...(isRepRole ? [
      {
        id: "university_students",
        label: t("universityRepresentative.studentsList", "My university students"),
        icon: FaGraduationCap,
      }
    ] : []),
    { id: "courses", label: t('profile.sidebar.myCourses'), icon: FaGraduationCap },
    { id: "materials", label: t('profile.sidebar.myMaterials', 'My Material'), icon: FaBook },
    { id: "orders", label: t('profile.sidebar.myOrders'), icon: FaShoppingCart, badge: unreadOrdersMessagesCount },
    { id: "favorites", label: t('profile.sidebar.myFavorites'), icon: FaHeart },
    { id: "ratings", label: t('profile.sidebar.myRatings'), icon: FaStar },
    { id: "notifications", label: t('profile.sidebar.myNotifications', 'My Notifications'), icon: FaBell, badge: unreadNotificationsCount + unreadOrderMessagesTabCount },
    { id: "logout", label: t('profile.sidebar.logout'), icon: FaSignOutAlt },
  ];

  const handleLogout = () => {
    setLogoutModalOpen(true);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <FaStar
        key={i}
        className={`text-sm ${
          i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 border-4 rounded-full border-primary border-t-transparent animate-spin"></div>
            <p className="text-text-secondary">{t("profile.loading")}</p>
          </div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 text-red-500">
              <FaExclamationTriangle className="w-full h-full" />
            </div>
            <h3 className="mb-2 text-lg font-semibold">{t("profile.error_loading")}</h3>
            <p className="text-text-secondary">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 mt-4 text-white transition-colors rounded-lg bg-primary hover:bg-secondary"
            >
              {t("common.retry")}
            </button>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case "dashboard":
        return <StudentDashboard user={user} setActiveTab={setActiveTab} />;
      case "study_tracker":
        return <StudyTrackerReport />;
      case "courses":
        return <MyCourses enrolledCourses={enrolledCourses} renderStars={renderStars} />;
      case "materials":
        return <MyMaterials user={user} setActiveTab={setActiveTab} setForceEdit={setForceEdit} />;
      case "orders":
        return <MyOrders orders={orders} />;
      case "favorites":
        return <MyFavorites />;
      case "ratings":
        return <MyRatings user={user} onRatingsUpdate={(updatedRatings) => {
          setUser(prev => ({
            ...prev,
            ratings: updatedRatings
          }));
        }} />;
      case "notifications":
        return <MyNotifications />;
      case "university_students":
        return <UniversityStudents />;
      case "profile":
        return (
          <MyProfile
            user={user}
            initialIsEditing={forceEdit}
            onboardingSuccessNotice={onboardingSuccessNotice}
            onboardingIncompleteNotice={onboardingIncompleteNotice}
            onProfileUpdate={(updated) => {
              // First time the account is completed from this page instead of the wizard
              if (isProfileIncomplete(user) && !isProfileIncomplete(updated)) {
                setShowWelcomeMessages(true);
              }
              const merged = {
                ...updated,
                stats: user?.stats || { courses: 0, orders: 0, rating: 0 },
              };
              setUser(merged);
              updateUser((prev) => ({ ...(prev || {}), ...merged }));
              setForceEdit(false);
              setOnboardingIncompleteNotice(false);
            }}
          />
        );
      default:
        return !isRepRole ? (
          <StudentDashboard user={user} setActiveTab={setActiveTab} />
        ) : coursesLoading ? (
          <div className="flex items-center justify-center min-h-96">
            <LoadingSpinner />
          </div>
        ) : (
          <MyCourses enrolledCourses={enrolledCourses} renderStars={renderStars} />
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-text">
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="fixed left-0 z-30 flex items-center justify-center w-12 h-12 text-white transition-all duration-300 shadow-lg top-20 rounded-br-2xl bg-gradient-to-r from-primary to-primary hover:scale-105 hover:shadow-2xl lg:hidden backdrop-blur-md bg-opacity-80"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h10M4 18h16"
          />
        </svg>
      </button>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black bg-opacity-50"
            onClick={() => setIsMobileMenuOpen(false)}
          ></div>
          <aside className="fixed top-0 left-0 z-50 h-full border-r shadow-xl w-80 bg-surface border-border flex flex-col">
            <ProfileSidebar
              loading={loading}
              user={user}
              menuItems={menuItems}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              handleLogout={handleLogout}
              setIsMobileMenuOpen={setIsMobileMenuOpen}
            />
          </aside>
        </div>
      )}

      {/* Desktop Sticky Sidebar */}
      <aside className="sticky top-16 h-[calc(100vh-4rem)] hidden lg:flex flex-col w-80 shrink-0 self-start border-r border-border shadow-xl bg-surface z-20">
        <ProfileSidebar
          loading={loading}
          user={user}
          menuItems={menuItems}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          handleLogout={handleLogout}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 pt-14 lg:p-8 lg:pt-8">
        <div className="mx-auto max-w-7xl">{renderContent()}</div>
      </main>

      <LogoutConfirmModal
        isOpen={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
        onConfirm={() => {
          logout();
          window.location.href = "/";
        }}
      />

      <StudentOnboardingModal 
        isOpen={showCompletionModal}
        user={user}
        onComplete={(updatedUser) => {
          const merged = {
            ...updatedUser,
            stats: user?.stats || { courses: 0, orders: 0, rating: 0 },
          };
          setUser(merged);
          updateUser((prev) => ({ ...(prev || {}), ...merged }));
          setShowCompletionModal(false);
          setShowWelcomeMessages(true);
          setOnboardingSuccessNotice(true);
          setOnboardingIncompleteNotice(false);
          setActiveTab("profile");
        }}
        onRedirectToProfile={() => {
          setShowCompletionModal(false);
          setForceEdit(true);
          setOnboardingIncompleteNotice(true);
          setOnboardingSuccessNotice(false);
          setActiveTab("profile");
        }}
      />

      <WelcomeMessagesModal
        isOpen={showWelcomeMessages}
        onClose={() => setShowWelcomeMessages(false)}
      />
    </div>
  );
}
