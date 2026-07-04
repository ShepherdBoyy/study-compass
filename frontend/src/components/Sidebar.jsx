import { useState } from "react";
import {
  BarChart2,
  Menu,
  NotebookPen,
  BookCheck,
  TrendingUp,
  UserRoundPen,
  LogOut,
  ThumbsUp,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom"; // Import useNavigate for redirection

const SIDEBAR_ITEMS = [
  {
    name: "Analyzer",
    icon: NotebookPen,
    color: "#EC4899",
    href: "/",
  },
  {
    name: "Assessment",
    icon: BookCheck,
    color: "#6EE7B7",
    href: "/assessment",
  },
  {
    name: "Recommendation",
    icon: ThumbsUp,
    color: "#3B82F6",
    href: "/recommendation",
  },
  {
    name: "Development",
    icon: TrendingUp,
    color: "#3B82F6",
    href: "/development",
  },
  {
    name: "Report",
    icon: UserRoundPen,
    color: "#F59E0B",
    href: "/report",
  },
  {
    name: "Logout",
    icon: LogOut,
    color: "#FF4D4D",
    href: "/logout",
  },
];

const Sidebar = ({ setIsLoggedIn }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate(); // Initialize the navigation hook

  // Placeholder avatar image
  const randomAvatar =
    "https://cliparts101.com/files/367/63BA654AECB7FD26A32D08915C923030/avatar_nick.png";

  // Dummy user name (Replace with actual user name from context or props)
  const username = "Juan Dela Cruz";

  // Logout function
  const handleLogout = () => {
    // Reset login state
    setIsLoggedIn(false);

    // You may want to clear any authentication tokens here if you're using them (localStorage, sessionStorage, etc.)
    // Example: localStorage.removeItem('authToken');

    // Redirect to the login/signup page
    navigate("/login");
  };

  return (
    <motion.div
      className={`relative z-10 transition-all duration-300 ease-in-out flex-shrink-0 ${
        isSidebarOpen ? "w-64" : "w-20"
      }`}
      animate={{ width: isSidebarOpen ? 256 : 80 }}
    >
      <div className="h-full bg-gray-800 bg-opacity-50 backdrop-blur-md p-4 flex flex-col border-r border-gray-700">
        {/* Profile section */}
        <div className="flex flex-col items-center mb-8">
          <img
            src={randomAvatar}
            alt="User Avatar"
            className="w-12 h-12 rounded-full object-cover"
          />
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.span
                className="mt-2 text-white font-semibold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {username}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-full hover:bg-gray-700 transition-colors max-w-fit"
        >
          <Menu size={24} />
        </motion.button>

        <nav className="mt-8 flex-grow">
          {SIDEBAR_ITEMS.map((item) =>
            item.name === "Logout" ? (
              <motion.div
                key={item.name}
                className="flex items-center p-4 text-sm font-medium rounded-lg hover:bg-gray-700 transitions-colors mb-2 cursor-pointer"
                onClick={handleLogout} // Add click handler for logout
              >
                <item.icon
                  size={20}
                  style={{ color: item.color, minWidth: "20px" }}
                />
                <AnimatePresence>
                  {isSidebarOpen && (
                    <motion.span
                      className="ml-4 whitespace-nowrap"
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2, delay: 0.3 }}
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <Link key={item.href} to={item.href}>
                <motion.div className="flex items-center p-4 text-sm font-medium rounded-lg hover:bg-gray-700 transitions-colors mb-2">
                  <item.icon
                    size={20}
                    style={{ color: item.color, minWidth: "20px" }}
                  />
                  <AnimatePresence>
                    {isSidebarOpen && (
                      <motion.span
                        className="ml-4 whitespace-nowrap"
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.2, delay: 0.3 }}
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            )
          )}
        </nav>
      </div>
    </motion.div>
  );
};

export default Sidebar;
