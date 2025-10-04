import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChatPanel = ({ recentChats = [], onStartChat }) => {
  const [selectedChat, setSelectedChat] = useState(null);

  const formatMessageTime = (timestamp) => {
    const messageTime = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now - messageTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Now';
    if (diffInMinutes < 60) return `${diffInMinutes}m`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h`;
    
    return messageTime?.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit'
    });
  };

  const getStatusIndicator = (status) => {
    const statusConfig = {
      online: 'bg-success',
      away: 'bg-warning',
      offline: 'bg-muted-foreground'
    };
    return statusConfig?.[status] || 'bg-muted-foreground';
  };

  return (
    <div className="bg-card rounded-lg border border-border academic-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Recent Chats</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Messages with group leaders
            </p>
          </div>
          
          <Button variant="ghost" size="sm" iconName="MessageCircle">
            New Chat
          </Button>
        </div>
      </div>
      <div className="p-6">
        {recentChats?.length > 0 ? (
          <div className="space-y-3">
            {recentChats?.map((chat) => (
              <div
                key={chat?.id}
                onClick={() => setSelectedChat(chat?.id)}
                className={`p-4 rounded-lg cursor-pointer academic-transition ${
                  selectedChat === chat?.id 
                    ? 'bg-primary/10 border border-primary/20' :'hover:bg-muted/30 border border-transparent'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className="relative flex-shrink-0">
                    <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                      <Icon name="User" size={18} color="white" />
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-card ${getStatusIndicator(chat?.status)}`}></div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-sm font-medium text-foreground truncate">
                        {chat?.leaderName}
                      </h3>
                      <span className="text-xs text-muted-foreground flex-shrink-0">
                        {formatMessageTime(chat?.lastMessageTime)}
                      </span>
                    </div>
                    
                    <p className="text-xs text-muted-foreground mb-1">
                      {chat?.className} • Group Leader
                    </p>
                    
                    <p className="text-sm text-muted-foreground truncate">
                      {chat?.lastMessage}
                    </p>
                    
                    {chat?.unreadCount > 0 && (
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                          {chat?.unreadCount} new
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="MessageSquare" size={32} className="text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No Recent Chats</h3>
            <p className="text-muted-foreground mb-4">
              Start communicating with your group leaders to see conversations here.
            </p>
            <Button variant="outline" size="sm" onClick={onStartChat}>
              Start New Chat
            </Button>
          </div>
        )}

        {recentChats?.length > 0 && (
          <div className="mt-6 pt-4 border-t border-border">
            <Button variant="ghost" size="sm" className="w-full">
              View All Chats
              <Icon name="ArrowRight" size={16} className="ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPanel;