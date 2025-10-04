import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentActivity = ({ activities = [] }) => {
  const getActivityIcon = (type) => {
    const iconMap = {
      evaluation: 'ClipboardCheck',
      message: 'MessageSquare',
      class_created: 'Plus',
      student_joined: 'UserPlus',
      assignment: 'FileText',
      grade: 'Award',
      system: 'Settings'
    };
    return iconMap?.[type] || 'Activity';
  };

  const getActivityColor = (type) => {
    const colorMap = {
      evaluation: 'text-success',
      message: 'text-primary',
      class_created: 'text-accent',
      student_joined: 'text-warning',
      assignment: 'text-secondary',
      grade: 'text-success',
      system: 'text-muted-foreground'
    };
    return colorMap?.[type] || 'text-muted-foreground';
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - activityTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return activityTime?.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border academic-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Latest updates from your classes and evaluations
            </p>
          </div>
          
          <Button variant="ghost" size="sm" iconName="RefreshCw">
            Refresh
          </Button>
        </div>
      </div>
      <div className="p-6">
        {activities?.length > 0 ? (
          <div className="space-y-4">
            {activities?.map((activity) => (
              <div key={activity?.id} className="flex items-start space-x-4 p-4 rounded-lg hover:bg-muted/30 academic-transition">
                <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0`}>
                  <Icon 
                    name={getActivityIcon(activity?.type)} 
                    size={18} 
                    className={getActivityColor(activity?.type)} 
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground leading-relaxed">
                        {activity?.title}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {activity?.description}
                      </p>
                      {activity?.metadata && (
                        <div className="flex items-center space-x-4 mt-2">
                          {activity?.metadata?.className && (
                            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                              {activity?.metadata?.className}
                            </span>
                          )}
                          {activity?.metadata?.studentName && (
                            <span className="text-xs text-muted-foreground">
                              Student: {activity?.metadata?.studentName}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    
                    <div className="text-right flex-shrink-0 ml-4">
                      <p className="text-xs text-muted-foreground">
                        {formatTimeAgo(activity?.timestamp)}
                      </p>
                      {activity?.priority === 'high' && (
                        <div className="w-2 h-2 bg-error rounded-full mt-1 ml-auto"></div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Activity" size={32} className="text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">No Recent Activity</h3>
            <p className="text-muted-foreground">
              Your recent class activities and evaluations will appear here.
            </p>
          </div>
        )}

        {activities?.length > 0 && (
          <div className="mt-6 pt-4 border-t border-border">
            <Button variant="ghost" size="sm" className="w-full">
              View All Activity
              <Icon name="ArrowRight" size={16} className="ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentActivity;