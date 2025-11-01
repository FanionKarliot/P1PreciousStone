import { useState } from "react";
import {
  HiMenu,
  HiX,
  HiUser,
  HiHome,
  HiInformationCircle,
  HiBriefcase,
  HiCurrencyDollar,
  HiMail,
  HiLogout,
  HiCog,
  HiChartBar,
  HiUserAdd,
} from "react-icons/hi";
import { ROUTES } from "../../utils/constants/routes/route.config";
import { NavLink } from "react-router-dom";
import { useUser } from "../../contexts/user/UserContext";

// interface NavBarInterface {
//   user: User | null;
// }

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const { user } = useUser();

  const navLinks = [
    {
      name: ROUTES.PUBLIC.HOME.name,
      href: ROUTES.PUBLIC.HOME.path,
      icon: HiHome,
    },
    { name: "About", href: "none", icon: HiInformationCircle },
    { name: "Services", href: "none", icon: HiBriefcase },
    { name: "Pricing", href: "none", icon: HiCurrencyDollar },
    { name: "Contact", href: "none", icon: HiMail },
  ];

  const authLinks = [
    {
      name: "S'inscrire",
      href: ROUTES.AUTH.REGISTER.path,
      icon: HiUserAdd,
    },

    {
      name: "Connexion",
      href: ROUTES.AUTH.LOGIN.path,
      icon: HiUserAdd,
    },
  ];

  const userMenuItems = [
    { name: "Dashboard", href: "none", icon: HiChartBar },
    { name: "Settings", href: "none", icon: HiCog },
    { name: "Earnings", href: "none", icon: HiCurrencyDollar },
    { name: "Sign out", href: "none", icon: HiLogout },
  ];

  return (
    <nav className="bg-bg border-b border-secondary/20">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-linear-to-br from-primary to-accent rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
              <span className="text-white text-xl font-bold">PS</span>
            </div>
            <span className="text-2xl font-bold text-default text-fashion">
              Precious<span className="text-primary">Stone</span>
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={index}
                  to={link.href}
                  className={({ isActive }) =>
                    `flex items-center space-x-2 px-4 py-2 rounded-lg
                    transition-all duration-300 ${
                      isActive
                        ? "bg-primary text-white"
                        : "text-secondary hover:bg-primary/10 hover:text-primary"
                    }`
                  }
                >
                  <Icon className="text-lg" />
                  <span className="font-medium">{link.name}</span>
                </NavLink>
              );
            })}
          </div>

          {/* Right Side - User Menu & Mobile Toggle */}
          <div className="flex items-center space-x-3">
            {/* Auth link */}
            {!user && (
              <div className="hidden md:flex items-center space-x-1">
                {authLinks.map((link, index) => {
                  const Icon = link.icon;

                  return (
                    <NavLink
                      key={index}
                      to={link.href}
                      className={({ isActive }) =>
                        `hidden md:flex items-center space-x-2 px-5 py-2 text-white rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl cursor-pointer border-2 ${
                          isActive
                            ? "border-transparent bg-(--color-primary-light)"
                            : "border-(--color-primary) hover:bg-(--color-primary-light)"
                        }`
                      }
                    >
                      <Icon className="text-lg" />
                      <span className="font-medium">{link.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            )}
            {/* User Menu */}
            {user && (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 rounded-lg hover:bg-secondary/10 transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-full bg-linear-to-br from-primary to-accent flex items-center justify-center">
                    <HiUser className="text-white text-xl" />
                  </div>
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
                      {userMenuItems.map((item, index) => {
                        const Icon = item.icon;
                        return (
                          <li key={index}>
                            <a
                              href={item.href}
                              className="flex items-center space-x-3 px-4 py-2 text-sm text-secondary hover:bg-primary/10 hover:text-primary transition-all duration-200"
                            >
                              <Icon className="text-base" />
                              <span>{item.name}</span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            )}
            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-secondary hover:text-primary hover:bg-primary/10 rounded-lg transition-all duration-300"
            >
              {isMenuOpen ? (
                <HiX className="text-2xl" />
              ) : (
                <HiMenu className="text-2xl" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-secondary/20 relative z-41">
            <ul className="space-y-2 pt-4">
              {navLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <li key={index}>
                    <NavLink
                      to={link.href}
                      className={ ({ isActive }) => `
                        flex items-center space-x-3 px-4 py-3 rounded-lg
                        transition-all duration-300
                        ${
                          isActive
                            ? "bg-primary text-white"
                            : "text-secondary hover:bg-primary/10 hover:text-primary"
                        }
                      `}
                    >
                      <Icon className="text-xl" />
                      <span className="font-medium">{link.name}</span>
                    </NavLink>
                  </li>
                );
              })}
              {authLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <li key={index}>
                    <NavLink
                      to={link.href}
                      className={({ isActive }) => `
                        flex items-center space-x-3 px-4 py-3 rounded-lg
                        transition-all duration-300 border-2
                        ${
                          isActive
                            ? "border-transparent bg-primary text-white"
                            : "border-(--color-primary) text-secondary hover:bg-primary/10 hover:text-primary"
                        }
                      `}
                    >
                      <Icon className="text-xl" />
                      <span className="font-medium">{link.name}</span>
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Overlay for closing dropdowns */}
      {(isMenuOpen || isUserMenuOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setIsMenuOpen(false);
            setIsUserMenuOpen(false);
          }}
        />
      )}
    </nav>
  );
};

export default Navbar;
