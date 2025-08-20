import React from "react";
import {
  Home,
  Settings,
  Users,
  CreditCard,
  PieChart,
  HardHat,
  Coins,
  Megaphone,
  Server,
  Database,
  Wallet,
  List,
  MessageCircle,
  UserCog,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Extract the active page from the URL path
  const activePage = location.pathname.substring(1) || "dashboard";

  const menuItems = [
    { id: "dashboard", label: "Home", icon: Home },
    { id: "webSetting", label: "Web Setting", icon: Settings },
    { id: "userManagement", label: "User Management", icon: Users },
    { id: "finance", label: "Finance", icon: CreditCard },
    { id: "tradeCenter", label: "Trade Center", icon: PieChart },
    { id: "mining", label: "Mining", icon: HardHat },
    { id: "coinSubscribe", label: "Coin Subscribe", icon: Coins },
    { id: "announcement", label: "Announcement", icon: Megaphone },
  ];

  const systemItems = [
    { id: "system", label: "System", icon: Server },
    { id: "webInfo", label: "Web Info", icon: Database },
    { id: "systemManagement", label: "System Management", icon: Settings },
    { id: "walletCoin", label: "Wallet Coin", icon: Wallet },
    { id: "marketList", label: "Market List", icon: List },
  ];

  const userManagementItems = [
    { id: "agentManagement", label: "Agent Management", icon: UserCog },
    { id: "userWallet", label: "User Wallet", icon: Wallet },
    { id: "userCoin", label: "User Coin", icon: Coins },
    { id: "onlineChat", label: "Online Chat", icon: MessageCircle },
    { id: "adminManagement", label: "Admin Management", icon: UserCog },
  ];

  const handleNavigation = (pageId) => {
    navigate(`/${pageId}`);
  };

  return (
    <div className='sidebar'>
      <div className='logo'>
        <div className='logo-circle'>A</div>
        <span>Admin Panel</span>
      </div>

      <div className='nav-section'>
        <div className='nav-title'>MAIN</div>
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => handleNavigation(item.id)}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      <div className='nav-section'>
        <div className='nav-title'>SYSTEM</div>
        {systemItems.map((item) => (
          <div
            key={item.id}
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => handleNavigation(item.id)}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      <div className='nav-section'>
        <div className='nav-title'>USER MANAGEMENT</div>
        {userManagementItems.map((item) => (
          <div
            key={item.id}
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => handleNavigation(item.id)}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
