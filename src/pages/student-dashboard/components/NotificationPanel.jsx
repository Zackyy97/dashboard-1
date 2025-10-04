import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationPanel = ({ 
  notifications, 
  onMarkAsRead, 
  onMarkAllAsRead,
  onViewNotification 
}) => {
  const unreadCount = notifications?.filter(n => !n?.isRead)?.length;

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'evaluation': return 'ClipboardCheck';
      case 'message': return 'MessageSquare';
      case 'deadline': return 'Clock';
      case 'announcement': return 'Megaphone';
      case 'grade': return 'Award';
      default: return 'Bell';
    }
  };

  const getNotificationColor = (type, priority) => {
    if (priority === 'high') return 'text-error';
    switch (type) {
      case 'evaluation': return 'text-warning';
      case 'message': return 'text-primary';
      case 'deadline': return 'text-error';
      case 'announcement': return 'text-accent';
      case 'grade': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const formatNotificationTime = (timestamp) => {
    const now = new Date();
    const notificationTime = new Date(timestamp);
    const diffInHours = Math.abs(now - notificationTime) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInHours * 60);
      return `${diffInMinutes} minutes ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)} hours ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg academic-shadow">
      {/* Panel Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="Bell" size={20} className="text-foreground" />
            <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
            {unreadCount > 0 && (
              <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                {unreadCount}
              </span>
            )}
          </div>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onMarkAllAsRead}
            >
              <Icon name="CheckCheck" size={16} className="mr-2" />
              Mark all read
            </Button>
          )}
        </div>
      </div>
      {/* Notifications List */}
      <div className="max-h-96 overflow-y-auto">
        {notifications?.length === 0 ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Bell" size={24} className="text-muted-foreground" />
            </div>
            <h4 className="text-lg font-medium text-foreground mb-2">No notifications</h4>
            <p className="text-sm text-muted-foreground">
              You're all caught up! New notifications will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {notifications?.map((notification) => (
              <div
                key={notification?.id}
                className={`
                  p-4 cursor-pointer academic-transition hover:bg-muted/30
                  ${!notification?.isRead ? 'bg-primary/5 border-l-4 border-l-primary' : ''}
                `}
                onClick={() => onViewNotification(notification?.id)}
              >
                <div className="flex items-start space-x-3">
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                    ${!notification?.isRead ? 'bg-primary/10' : 'bg-muted'}
                  `}>
                    <Icon 
                      name={getNotificationIcon(notification?.type)} 
                      size={16} 
                      className={getNotificationColor(notification?.type, notification?.priority)}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className={`
                        text-sm leading-relaxed
                        ${!notification?.isRead ? 'font-semibold text-foreground' : 'font-medium text-muted-foreground'}
                      `}>
                        {notification?.title}
                      </h4>
                      <div className="flex items-center space-x-2 ml-2">
                        {notification?.priority === 'high' && (
                          <Icon name="AlertTriangle" size={12} className="text-error" />
                        )}
                        {!notification?.isRead && (
                          <button
                            onClick={(e) => {
                              e?.stopPropagation();
                              onMarkAsRead(notification?.id);
                            }}
                            className="text-primary hover:text-primary/80 academic-transition"
                          >
                            <Icon name="Check" size={12} />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-2 leading-relaxed">
                      {notification?.message}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <span>{notification?.className}</span>
                        <span>•</span>
                        <span>{formatNotificationTime(notification?.timestamp)}</span>
                      </div>

                      {notification?.actionRequired && (
                        <div className="flex items-center space-x-1">
                          <Icon name="ArrowRight" size={12} className="text-primary" />
                          <span className="text-xs text-primary font-medium">Action needed</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Panel Footer */}
      {notifications?.length > 0 && (
        <div className="p-4 border-t border-border text-center">
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
          >
            <Icon name="Archive" size={16} className="mr-2" />
            View all notifications
          </Button>
        </div>
      )}
    </div>
  );
};

export default NotificationPanel;