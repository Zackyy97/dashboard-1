import React from 'react';
import Icon from '../../../components/AppIcon';

const MessagePreview = ({ 
  conversation, 
  onOpenChat 
}) => {
  const {
    id,
    teacherName,
    teacherAvatar,
    className,
    lastMessage,
    timestamp,
    unreadCount,
    isOnline,
    priority
  } = conversation;

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const messageTime = new Date(timestamp);
    const diffInHours = Math.abs(now - messageTime) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInHours * 60);
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else {
      return messageTime?.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-l-error';
      case 'medium': return 'border-l-warning';
      default: return 'border-l-primary';
    }
  };

  return (
    <div 
      onClick={() => onOpenChat(id)}
      className={`
        p-4 border-l-4 bg-card border border-border rounded-lg cursor-pointer
        academic-transition hover:academic-shadow hover:bg-muted/30
        ${getPriorityColor(priority)}
        ${unreadCount > 0 ? 'bg-primary/5' : ''}
      `}
    >
      <div className="flex items-start space-x-3">
        {/* Teacher Avatar */}
        <div className="relative flex-shrink-0">
          <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
            {teacherAvatar ? (
              <img 
                src={teacherAvatar} 
                alt={teacherName}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <Icon name="User" size={20} color="white" />
            )}
          </div>
          {isOnline && (
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-success border-2 border-background rounded-full"></div>
          )}
        </div>

        {/* Message Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center space-x-2">
              <h4 className="text-sm font-semibold text-foreground truncate">
                {teacherName}
              </h4>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground">{className}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-muted-foreground">
                {formatTimestamp(timestamp)}
              </span>
              {unreadCount > 0 && (
                <div className="w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </div>
              )}
            </div>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {lastMessage}
          </p>

          {/* Message Indicators */}
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center space-x-2">
              {priority === 'high' && (
                <div className="flex items-center space-x-1">
                  <Icon name="AlertTriangle" size={12} className="text-error" />
                  <span className="text-xs text-error font-medium">Urgent</span>
                </div>
              )}
              {priority === 'medium' && (
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={12} className="text-warning" />
                  <span className="text-xs text-warning font-medium">Important</span>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-1">
              <Icon name="MessageSquare" size={12} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Chat</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagePreview;