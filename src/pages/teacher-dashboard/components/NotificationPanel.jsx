import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationPanel = ({ notifications = [], onMarkAsRead, onMarkAllAsRead }) => {
  const [filter, setFilter] = useState('all');

  const getNotificationIcon = (type) => {
    const iconMap = {
      evaluation: 'ClipboardCheck',
      message: 'MessageSquare',
      system: 'Settings',
      assignment: 'FileText',
      grade: 'Award',
      reminder: 'Clock',
      alert: 'AlertTriangle'
    };
    return iconMap?.[type] || 'Bell';
  };

  const getNotificationColor = (type, priority) => {
    if (priority === 'high') return 'text-error';
    
    const colorMap = {
      evaluation: 'text-success',
      message: 'text-primary',
      system: 'text-muted-foreground',
      assignment: 'text-warning',
      grade: 'text-success',
      reminder: 'text-warning',
      alert: 'text-error'
    };
    return colorMap?.[type] || 'text-muted-foreground';
  };

  const formatNotificationTime = (timestamp) => {
    const notificationTime = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now - notificationTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} days ago`;
    
    return notificationTime?.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const filteredNotifications = notifications?.filter(notification => {
    if (filter === 'unread') return !notification?.read;
    if (filter === 'important') return notification?.priority === 'high';
    return true;
  });

  const unreadCount = notifications?.filter(n => !n?.read)?.length;

  return (
    <div className="bg-card rounded-lg border border-border academic-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
            {unreadCount > 0 && (
              <span className="bg-error text-error-foreground text-xs px-2 py-1 rounded-full">
                {unreadCount}
              </span>
            )}
          </div>
          
          {unreadCount > 0 && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onMarkAllAsRead}
              iconName="CheckCheck"
            >
              Mark All Read
            </Button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-1 bg-muted p-1 rounded-lg">
          {[
            { id: 'all', label: 'All', count: notifications?.length },
            { id: 'unread', label: 'Unread', count: unreadCount },
            { id: 'important', label: 'Important', count: notifications?.filter(n => n?.priority === 'high')?.length }
          ]?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setFilter(tab?.id)}
              className={`
                flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-md
                text-sm font-medium academic-transition
                ${filter === tab?.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
                }
              `}
            >
              <span>{tab?.label}</span>
              {tab?.count > 0 && (
                <span className="text-xs bg-muted-foreground/20 px-1.5 py-0.5 rounded-full">
                  {tab?.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        {filteredNotifications?.length > 0 ? (
          <div className="space-y-3">
            {filteredNotifications?.map((notification) => (
              <div
                key={notification?.id}
                className={`p-4 rounded-lg border academic-transition hover:shadow-sm ${
                  notification?.read 
                    ? 'bg-background border-border' :'bg-primary/5 border-primary/20'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0`}>
                    <Icon 
                      name={getNotificationIcon(notification?.type)} 
                      size={16} 
                      className={getNotificationColor(notification?.type, notification?.priority)} 
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className={`text-sm font-medium leading-relaxed ${
                          notification?.read ? 'text-muted-foreground' : 'text-foreground'
                        }`}>
                          {notification?.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {notification?.message}
                        </p>
                        
                        {notification?.actionRequired && (
                          <div className="mt-2">
                            <Button variant="outline" size="sm">
                              {notification?.actionText || 'Take Action'}
                            </Button>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-2 flex-shrink-0 ml-4">
                        <span className="text-xs text-muted-foreground">
                          {formatNotificationTime(notification?.timestamp)}
                        </span>
                        
                        {!notification?.read && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onMarkAsRead(notification?.id)}
                            iconName="Check"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Bell" size={32} className="text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              {filter === 'unread' ? 'No Unread Notifications' : 'No Notifications'}
            </h3>
            <p className="text-muted-foreground">
              {filter === 'unread' ?'All caught up! No new notifications to review.' :'Your notifications and system updates will appear here.'
              }
            </p>
          </div>
        )}

        {filteredNotifications?.length > 5 && (
          <div className="mt-6 pt-4 border-t border-border">
            <Button variant="ghost" size="sm" className="w-full">
              View All Notifications
              <Icon name="ArrowRight" size={16} className="ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;