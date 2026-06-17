import React, { useState } from 'react';
import { sellerLayoutStyles as s } from '../../assets/dummyStyles';
import SellerSidebar from './SellerSidebar';
import { HiOutlineMenu } from 'react-icons/hi';

const SellerLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className={s.layout} style={{
            display: "flex",
            minHeight: "100vh",
            background: "#f8fafc"
        }}>
            <SellerSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            
            {/* Mobile Menu Button */}
            <button
                onClick={() => setSidebarOpen(true)}
                style={{
                    position: "fixed",
                    top: "16px",
                    left: "16px",
                    zIndex: 40,
                    background: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    padding: "8px",
                    cursor: "pointer",
                    display: window.innerWidth < 768 ? "block" : "none",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
                }}
            >
                <HiOutlineMenu size={20} />
            </button>
            
            {/* Main Content */}
            <div className={s.contentWrapper} style={{
                flex: 1,
                marginLeft: window.innerWidth >= 768 ? "260px" : 0,
                transition: "margin-left 0.3s ease",
                minHeight: "100vh",
                padding: "24px"
            }}>
                {children}
            </div>
        </div>
    );
};

export default SellerLayout;