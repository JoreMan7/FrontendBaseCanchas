import React from 'react';
import { ChevronLeft, Settings, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { theme } from '../../theme';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  showMenu?: boolean;
  onMenuClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  title, 
  showBack = false, 
  showMenu = false,
  onMenuClick
}) => {
  const navigate = useNavigate();

  return (
    <header 
      className="flex items-center justify-between px-4 py-4 sticky top-0 z-40"
      style={{ backgroundColor: theme.background }}
    >
      {showBack && (
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg hover:opacity-80 transition-opacity"
        >
          <ChevronLeft size={24} style={{ color: theme.neon }} />
        </button>
      )}
      
      <h1 
        className="flex-1 text-xl font-bold text-center"
        style={{ color: theme.textPrimary }}
      >
        {title}
      </h1>
      
      {showMenu && (
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg hover:opacity-80 transition-opacity"
        >
          <Settings size={24} style={{ color: theme.textSecondary }} />
        </button>
      )}
      
      {!showMenu && !showBack && (
        <button className="p-2 rounded-lg hover:opacity-80 transition-opacity">
          <User size={24} style={{ color: theme.textSecondary }} />
        </button>
      )}
    </header>
  );
};
