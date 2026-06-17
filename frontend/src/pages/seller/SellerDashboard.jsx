import React, { useEffect, useState } from 'react';
import SellerLayout from '../../components/common/SellerLayout';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import API_URL from '../../config';
import { 
  HiOutlineHome, 
  HiOutlineUserGroup, 
  HiOutlineChat,
  HiOutlineClipboardList,
  HiOutlineEye,
  HiOutlineHeart,
  HiOutlineCurrencyDollar,
  HiOutlineTrendingUp
} from 'react-icons/hi';
import { FaBuilding } from 'react-icons/fa';

const SellerDashboard = () => {
  const { user, token } = useAuth();
  const [stats, setStats] = useState({
    totalProperties: 0,
    activeListings: 0,
    totalInquiries: 0,
    totalViews: 0,
    totalSales: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/seller/dashboard/stats`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.data.success) {
          setStats(res.data.stats);
          setRecentActivity(res.data.recentActivity || []);
        }
        setLoading(false);
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
        setLoading(false);
      }
    };

    if (token) {
      fetchDashboardData();
    } else {
      setLoading(false);
    }
  }, [token]);

  const isMobile = window.innerWidth < 768;

  if (loading) {
    return (
      <SellerLayout>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "60vh"
        }}>
          <div style={{
            width: "40px",
            height: "40px",
            border: "3px solid rgba(76,175,80,0.2)",
            borderTop: "3px solid #4caf50",
            borderRadius: "50%",
            animation: "spin 1s linear infinite"
          }} />
        </div>
      </SellerLayout>
    );
  }

  const statCards = [
    { title: "Total Properties", value: stats.totalProperties, icon: <HiOutlineHome size={24} />, color: "#4caf50", bg: "rgba(76,175,80,0.1)" },
    { title: "Active Listings", value: stats.activeListings, icon: <HiOutlineClipboardList size={24} />, color: "#3b82f6", bg: "rgba(59,130,246,0.1)" },
    { title: "Inquiries", value: stats.totalInquiries, icon: <HiOutlineChat size={24} />, color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
    { title: "Total Views", value: stats.totalViews, icon: <HiOutlineEye size={24} />, color: "#8b5cf6", bg: "rgba(139,92,246,0.1)" },
    { title: "Total Sales", value: stats.totalSales, icon: <HiOutlineCurrencyDollar size={24} />, color: "#10b981", bg: "rgba(16,185,129,0.1)" },
  ];

  return (
    <SellerLayout>
      <div style={{ padding: isMobile ? "16px 12px" : "24px" }}>
        {/* Welcome Section */}
        <div style={{ marginBottom: isMobile ? "20px" : "32px" }}>
          <h1 style={{ fontSize: isMobile ? "22px" : "28px", fontWeight: "700", color: "#1e293b", marginBottom: "4px" }}>
            Welcome back, {user?.name || "Seller"}! 👋
          </h1>
          <p style={{ fontSize: isMobile ? "13px" : "15px", color: "#64748b" }}>
            Here's an overview of your property business
          </p>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
          gap: isMobile ? "12px" : "20px",
          marginBottom: isMobile ? "20px" : "32px"
        }}>
          {statCards.map((stat, index) => (
            <div
              key={index}
              style={{
                background: "white",
                borderRadius: isMobile ? "12px" : "16px",
                padding: isMobile ? "14px" : "20px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease"
              }}
              onMouseEnter={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.08)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.04)";
                }
              }}
            >
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: isMobile ? "8px" : "12px"
              }}>
                <div style={{
                  width: isMobile ? "36px" : "44px",
                  height: isMobile ? "36px" : "44px",
                  background: stat.bg,
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: stat.color
                }}>
                  {stat.icon}
                </div>
                <span style={{ fontSize: isMobile ? "10px" : "12px", color: "#94a3b8", fontWeight: "500" }}>
                  {stat.title}
                </span>
              </div>
              <div style={{ fontSize: isMobile ? "22px" : "28px", fontWeight: "800", color: "#1e293b" }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
          gap: isMobile ? "10px" : "16px"
        }}>
          {[
            { label: "➕ Add Property", path: "/add-property", color: "#4caf50" },
            { label: "📋 My Listings", path: "/my-properties", color: "#3b82f6" },
            { label: "💬 Inquiries", path: "/inquiries", color: "#f59e0b" },
            { label: "👤 Profile", path: "/profile", color: "#8b5cf6" }
          ].map((btn, idx) => (
            <button
              key={idx}
              onClick={() => window.location.href = btn.path}
              style={{
                padding: isMobile ? "10px" : "14px",
                background: idx === 0 ? `linear-gradient(135deg, ${btn.color}, ${btn.color}dd)` : "white",
                border: idx === 0 ? "none" : "1px solid #e2e8f0",
                borderRadius: "10px",
                color: idx === 0 ? "white" : "#1e293b",
                fontWeight: "600",
                fontSize: isMobile ? "12px" : "14px",
                cursor: "pointer",
                transition: "transform 0.3s ease",
                boxShadow: idx === 0 ? `0 4px 15px rgba(76,175,80,0.3)` : "none"
              }}
              onMouseEnter={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = "translateY(-2px)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isMobile) {
                  e.currentTarget.style.transform = "translateY(0)";
                }
              }}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </SellerLayout>
  );
};

export default SellerDashboard;