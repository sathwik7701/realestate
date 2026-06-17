import React from 'react';
import { sellerSidebarStyles as s } from '../../assets/dummyStyles';
import { useAuth } from '../../context/AuthContext';
import { NavLink } from 'react-router-dom';
import { 
  HiOutlineViewGrid, 
  HiOutlineClipboardList, 
  HiOutlineChartBar,
  HiOutlineUser, 
  HiOutlineSupport,
  HiOutlineLogout,
  HiOutlineChat,
  HiOutlinePlusCircle,
  HiOutlineHeart
} from 'react-icons/hi';
import { FaBuilding } from 'react-icons/fa';

const SellerSidebar = ({ isOpen, onClose }) => {
    const { logout, user } = useAuth();

    const navItems = [
        { name: "Dashboard", icon: HiOutlineViewGrid, path: "/dashboard" },
        { name: "My Listings", icon: HiOutlineClipboardList, path: "/my-properties" },
        { name: "Add Property", icon: HiOutlinePlusCircle, path: "/add-property" },
        { name: "Leads", icon: HiOutlineChartBar, path: "/inquiries" },
        { name: "Messages", icon: HiOutlineChat, path: "/chat-messages" },
        { name: "Wishlist", icon: HiOutlineHeart, path: "/wishlist" },
        { name: "Profile", icon: HiOutlineUser, path: "/profile" },
        { name: "Support", icon: HiOutlineSupport, path: "/contact" },
    ];

    return (
        <>
            {/* Backdrop */}
            {isOpen && window.innerWidth < 768 && (
                <div
                    onClick={onClose}
                    style={{
                        position: "fixed",
                        inset: 0,
                        background: "rgba(0,0,0,0.5)",
                        zIndex: 40,
                    }}
                />
            )}

            {/* Sidebar */}
            <aside style={{
                position: "fixed",
                left: 0,
                top: 0,
                bottom: 0,
                width: "260px",
                background: "white",
                borderRight: "1px solid #e2e8f0",
                transform: isOpen ? "translateX(0)" : "translateX(-100%)",
                transition: "transform 0.3s ease-in-out",
                zIndex: 50,
                display: "flex",
                flexDirection: "column",
                overflowY: "auto"
            }}>
                {/* Logo */}
                <div style={{
                    padding: "24px 20px",
                    borderBottom: "1px solid #e2e8f0",
                    marginBottom: "16px"
                }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={{
                            width: "32px",
                            height: "32px",
                            background: "linear-gradient(135deg, #4caf50, #2e7d32)",
                            borderRadius: "8px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }}>
                            <FaBuilding size={16} color="white" />
                        </div>
                        <span style={{
                            fontSize: "18px",
                            fontWeight: "700",
                            color: "#1e293b"
                        }}>RealEstate</span>
                    </div>
                    <p style={{
                        fontSize: "12px",
                        color: "#94a3b8",
                        marginTop: "4px",
                        marginLeft: "42px"
                    }}>Seller Portal</p>
                </div>

                {/* User Info */}
                <div style={{
                    padding: "0 20px 16px 20px",
                    borderBottom: "1px solid #e2e8f0",
                    marginBottom: "16px"
                }}>
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px"
                    }}>
                        <div style={{
                            width: "40px",
                            height: "40px",
                            background: "linear-gradient(135deg, #4caf50, #2e7d32)",
                            borderRadius: "10px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "16px",
                            fontWeight: "700",
                            color: "white"
                        }}>
                            {user?.name?.charAt(0).toUpperCase() || "S"}
                        </div>
                        <div>
                            <div style={{
                                fontSize: "14px",
                                fontWeight: "600",
                                color: "#1e293b"
                            }}>{user?.name || "Seller"}</div>
                            <div style={{
                                fontSize: "11px",
                                color: "#94a3b8"
                            }}>{user?.email || "seller@email.com"}</div>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav style={{
                    flex: 1,
                    padding: "0 12px"
                }}>
                    <div style={{
                        padding: "0 12px 8px 12px",
                        fontSize: "11px",
                        fontWeight: "600",
                        color: "#94a3b8",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px"
                    }}>
                        Main Menu
                    </div>
                    
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            onClick={onClose}
                            style={({ isActive }) => ({
                                display: "flex",
                                alignItems: "center",
                                gap: "12px",
                                width: "100%",
                                padding: "10px 12px",
                                marginBottom: "4px",
                                borderRadius: "10px",
                                background: isActive ? "#eff6ff" : "transparent",
                                color: isActive ? "#3b82f6" : "#64748b",
                                textDecoration: "none",
                                fontSize: "14px",
                                fontWeight: isActive ? "500" : "400",
                                transition: "all 0.2s ease"
                            })}
                        >
                            <item.icon size={18} />
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* Logout */}
                <div style={{
                    padding: "16px 20px",
                    borderTop: "1px solid #e2e8f0",
                    marginTop: "auto"
                }}>
                    {/* Seller Stats */}
                    <div style={{
                        marginBottom: "16px",
                        padding: "12px",
                        background: "#f8fafc",
                        borderRadius: "10px"
                    }}>
                        <div style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: "6px"
                        }}>
                            <span style={{ fontSize: "12px", color: "#64748b" }}>Properties</span>
                            <span style={{ fontSize: "14px", fontWeight: "600", color: "#1e293b" }}>0</span>
                        </div>
                        <div style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                        }}>
                            <span style={{ fontSize: "12px", color: "#64748b" }}>Inquiries</span>
                            <span style={{ fontSize: "14px", fontWeight: "600", color: "#1e293b" }}>0</span>
                        </div>
                    </div>

                    <button
                        onClick={() => {
                            onClose?.();
                            logout();
                        }}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            width: "100%",
                            padding: "10px 12px",
                            background: "#fef2f2",
                            border: "none",
                            borderRadius: "10px",
                            color: "#dc2626",
                            fontSize: "14px",
                            fontWeight: "500",
                            cursor: "pointer",
                            transition: "all 0.2s ease"
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = "#fee2e2";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = "#fef2f2";
                        }}
                    >
                        <HiOutlineLogout size={18} />
                        Logout
                    </button>
                </div>
            </aside>

            <style>{`
                @media (min-width: 768px) {
                    aside {
                        transform: translateX(0) !important;
                    }
                }
            `}</style>
        </>
    );
};

export default SellerSidebar;