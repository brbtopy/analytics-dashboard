import React from 'react';

interface SidebarProps {
  isOpen?: boolean;
  onToggle?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen = true, onToggle }) => {
  const menuItems = [
    { name: 'Dashboard', icon: '📊', href: '/', active: true },
    { name: 'Analytics', icon: '📈', href: '/analytics', active: false },
    { name: 'Reports', icon: '📋', href: '/reports', active: false },
    { name: 'Users', icon: '👥', href: '/users', active: false },
    { name: 'Settings', icon: '⚙️', href: '/settings', active: false },
  ];

  return (
    <div className={`bg-gray-900 text-white transition-all duration-300 ${isOpen ? 'w-64' : 'w-16'}`}>
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center justify-center h-16 px-4 border-b border-gray-700">
          {isOpen ? (
            <h2 className="text-xl font-bold">Analytics</h2>
          ) : (
            <div className="text-2xl">📊</div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`flex items-center px-3 py-2 rounded-lg transition-colors ${
                item.active
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <span className="text-lg mr-3">{item.icon}</span>
              {isOpen && <span className="font-medium">{item.name}</span>}
            </a>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-gray-700">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium">JD</span>
            </div>
            {isOpen && (
              <div className="ml-3">
                <p className="text-sm font-medium">John Doe</p>
                <p className="text-xs text-gray-400">Admin</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};