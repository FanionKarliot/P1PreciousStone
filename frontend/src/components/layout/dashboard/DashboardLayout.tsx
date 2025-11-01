import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  HiMenu,
  HiX,
  HiChartPie,
  HiViewBoards,
  HiInbox,
  HiUsers,
  HiShoppingBag,
  HiLogin,
  HiDocumentAdd,
  HiUser,
  HiChevronDown,
  HiHome,
} from "react-icons/hi";
import { BiChevronRight, BiChevronLeft, BiLeftArrowCircle, BiRightArrowCircle } from "react-icons/bi";
import { ROUTES } from "../../../utils/constants/routes/route.config";
import { useUser } from "../../../contexts/user/UserContext";

interface DashboardLayoutInterface {
  children?: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutInterface) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user } = useUser();

  const menuItems = [
    { name: "Acceuil", href: ROUTES.PUBLIC.HOME.path, icon: HiHome, badge: null },
    { name: "Dashboard", href: "/dashboard", icon: HiChartPie, badge: null },
    { name: "Kanban", href: "/kanban", icon: HiViewBoards, badge: "Pro" },
    { name: "Inbox", href: "/inbox", icon: HiInbox, badge: "3" },
    { name: "Users", href: "/users", icon: HiUsers, badge: null },
    { name: "Products", href: "/products", icon: HiShoppingBag, badge: null },
    { name: "Sign In", href: "/signin", icon: HiLogin, badge: null },
    { name: "Sign Up", href: "/signup", icon: HiDocumentAdd, badge: null },
  ];

  const userMenuItems = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Settings", href: "/settings" },
    { name: "Earnings", href: "/earnings" },
    { name: "Sign out", href: "/logout" },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Navbar */}
      <nav className="fixed top-0 z-50 w-full bg-bg border-b border-secondary/20">
        <div className="px-3 py-3 lg:px-5 lg:pl-3">
          <div className="flex items-center justify-between">
            {/* Left side - Logo & Menu Toggle */}
            <div className="flex items-center justify-start">
              {/* Desktop menu toggle */}
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="hidden sm:inline-flex items-center p-2 text-secondary rounded-lg bg-(--color-primary) hover:bg-(--color-primary-light) hover:text-primary transition-all duration-300"
              >
                {isSidebarOpen ? (
                  <HiX className="w-6 h-6" />
                ) : (
                  <HiMenu className="w-6 h-6" />
                )}
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="inline-flex sm:hidden items-center p-2 text-secondary rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-300"
              >
                {isSidebarOpen ? (
                  <HiX className="w-6 h-6" />
                ) : (
                  <HiMenu className="w-6 h-6" />
                )}
              </button>

              {/* Logo */}
              <NavLink to="/" className="flex items-center ml-2 md:mr-24 group">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white text-xl font-bold">PS</span>
                </div>
                <span className="ml-3 text-xl font-bold text-default text-fashion sm:text-2xl whitespace-nowrap">
                  Precious<span className="text-primary">Stone</span>
                </span>
              </NavLink>
            </div>

            {/* Right side - User menu */}
            <div className="flex items-center">
              <div className="relative ml-3">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-1 rounded-lg hover:bg-secondary/10 transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <HiUser className="text-white text-xl" />
                  </div>
                  <HiChevronDown
                    className={`text-secondary transition-transform duration-300 ${
                      isUserMenuOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* User Dropdown */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-bg border border-secondary/20 rounded-lg shadow-2xl z-50 overflow-hidden">
                    <div className="px-4 py-3 border-b border-secondary/20 bg-primary/5">
                      <p className="text-sm font-semibold text-default">
                        {user?.name}
                      </p>
                      <p className="text-xs text-secondary truncate">
                        {user?.email}
                      </p>
                    </div>
                    <ul className="py-2">
                      {userMenuItems.map((item, index) => (
                        <li key={index}>
                          <NavLink
                            to={item.href}
                            className="block px-4 py-2 text-sm text-secondary hover:bg-primary/10 hover:text-primary transition-all duration-200"
                          >
                            {item.name}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen pt-20 transition-all duration-300 bg-bg border-r border-secondary/20 ${
          isSidebarOpen ? "w-64 translate-x-0" : "w-20 -translate-x-full sm:translate-x-0"
        }`}
      >
        {/* Bouton toggle sidebar (visible uniquement desktop) */}
        {/* <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="hidden sm:flex absolute -right-3 top-17 bg-primary hover:bg-primary-light text-white rounded-xl p-1 items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 z-100"
        >
          {isSidebarOpen ? (
            <BiLeftArrowCircle className="text-3xl" />
          ) : (
            <BiRightArrowCircle className="text-3xl" />
          )}
        </button> */}

        <div className="h-full px-3 pb-4 overflow-y-auto overflow-x-hidden">
          <ul className="space-y-2 font-medium">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={index}>
                  <NavLink
                    to={item.href}
                    className={({ isActive }) => `
                      flex items-center p-3 rounded-lg transition-all duration-300 group relative
                      ${
                        isActive
                          ? "bg-primary text-white"
                          : "text-secondary hover:bg-primary/10 hover:text-primary"
                      }
                    `}
                    title={!isSidebarOpen ? item.name : ""}
                  >
                    <Icon
                      className="w-5 h-5 transition-all duration-300 flex-shrink-0"
                    />
                    <span
                      className={`flex-1 ml-3 whitespace-nowrap transition-all duration-300 ${
                        isSidebarOpen ? "opacity-100" : "opacity-0 w-0"
                      }`}
                    >
                      {item.name}
                    </span>

                    {/* Badge */}
                    {item.badge && isSidebarOpen && (
                      <span
                        className={`
                        inline-flex items-center justify-center px-2 py-1 text-xs font-medium rounded-full transition-all duration-300
                        ${
                          item.badge === "Pro"
                            ? "bg-accent/20 text-accent"
                            : "bg-primary-light text-white"
                        }
                      `}
                      >
                        {item.badge}
                      </span>
                    )}

                    {/* Tooltip pour sidebar réduite */}
                    {!isSidebarOpen && (
                      <div className="absolute left-full ml-2 px-3 py-2 bg-bg border border-secondary/20 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap z-50">
                        <span className="text-sm text-default">{item.name}</span>
                        {item.badge && (
                          <span className="ml-2 text-xs text-primary">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>

      {/* Overlay pour fermer la sidebar sur mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 sm:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div
        className={`p-4 transition-all duration-300 ${
          isSidebarOpen ? "sm:ml-64" : "sm:ml-20"
        }`}
      >
        <div className="p-4 border-2 border-secondary/20 border-dashed rounded-lg mt-14">
          {children}
        </div>
      </div>

      {/* Overlay pour fermer le user menu */}
      {isUserMenuOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsUserMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default DashboardLayout;