import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentActivity = ({ activities, onViewActivity }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'evaluation_completed': return 'CheckCircle';
      case 'evaluation_assigned': return 'ClipboardCheck';
      case 'message_received': return 'MessageSquare';
      case 'grade_updated': return 'Award';
      case 'class_joined': return 'UserPlus';
      case 'assignment_submitted': return 'FileText';
      case 'deadline_reminder': return 'Clock';
      default: return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'evaluation_completed': return 'text-success';
      case 'evaluation_assigned': return 'text-warning';
      case 'message_received': return 'text-primary';
      case 'grade_updated': return 'text-accent';
      case 'class_joined': return 'text-success';
      case 'assignment_submitted': return 'text-primary';
      case 'deadline_reminder': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getActivityBgColor = (type) => {
    switch (type) {
      case 'evaluation_completed': return 'bg-success/10';
      case 'evaluation_assigned': return 'bg-warning/10';
      case 'message_received': return 'bg-primary/10';
      case 'grade_updated': return 'bg-accent/10';
      case 'class_joined': return 'bg-success/10';
      case 'assignment_submitted': return 'bg-primary/10';
      case 'deadline_reminder': return 'bg-error/10';
      default: return 'bg-muted';
    }
  };

  const formatActivityTime = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInHours = Math.abs(now - activityTime) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInHours * 60);
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  const getActivityTitle = (activity) => {
    switch (activity?.type) {
      case 'evaluation_completed':
        return `Completed evaluation for ${activity?.className}`;
      case 'evaluation_assigned':
        return `New evaluation assigned in ${activity?.className}`;
      case 'message_received':
        return `Message from ${activity?.teacherName}`;
      case 'grade_updated':
        return `Grade updated for ${activity?.assignmentName}`;
      case 'class_joined':
        return `Joined ${activity?.className}`;
      case 'assignment_submitted':
        return `Submitted ${activity?.assignmentName}`;
      case 'deadline_reminder':
        return `Deadline reminder: ${activity?.taskName}`;
      default:
        return activity?.title || 'Activity update';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg academic-shadow">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Activity" size={20} className="text-foreground" />
          <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Your latest academic activities and updates
        </p>
      </div>
      {/* Activities List */}
      <div className="max-h-80 overflow-y-auto">
        {activities?.length === 0 ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Activity" size={24} className="text-muted-foreground" />
            </div>
            <h4 className="text-lg font-medium text-foreground mb-2">No recent activity</h4>
            <p className="text-sm text-muted-foreground">
              Your academic activities will appear here as you participate in classes.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {activities?.map((activity) => (
              <div
                key={activity?.id}
                className="p-4 cursor-pointer academic-transition hover:bg-muted/30"
                onClick={() => onViewActivity && onViewActivity(activity?.id)}
              >
                <div className="flex items-start space-x-3">
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                    ${getActivityBgColor(activity?.type)}
                  `}>
                    <Icon 
                      name={getActivityIcon(activity?.type)} 
                      size={16} 
                      className={getActivityColor(activity?.type)}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="text-sm font-medium text-foreground leading-relaxed">
                        {getActivityTitle(activity)}
                      </h4>
                      <span className="text-xs text-muted-foreground ml-2 flex-shrink-0">
                        {formatActivityTime(activity?.timestamp)}
                      </span>
                    </div>

                    {activity?.description && (
                      <p className="text-sm text-muted-foreground mb-2 leading-relaxed">
                        {activity?.description}
                      </p>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        {activity?.className && (
                          <>
                            <Icon name="BookOpen" size={12} />
                            <span>{activity?.className}</span>
                          </>
                        )}
                        {activity?.teacherName && (
                          <>
                            <span>•</span>
                            <Icon name="User" size={12} />
                            <span>{activity?.teacherName}</span>
                          </>
                        )}
                      </div>

                      {activity?.actionRequired && (
                        <div className="flex items-center space-x-1">
                          <Icon name="ArrowRight" size={12} className="text-primary" />
                          <span className="text-xs text-primary font-medium">View</span>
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
      {/* Footer */}
      {activities?.length > 0 && (
        <div className="p-4 border-t border-border text-center">
          <button className="text-sm text-primary hover:text-primary/80 academic-transition font-medium">
            View all activity
          </button>
        </div>
      )}
    </div>
  );
};

export default RecentActivity;