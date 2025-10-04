import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = ({ 
  onStartEvaluation, 
  onViewMessages, 
  onCheckProgress,
  onViewSchedule,
  pendingEvaluations = 0,
  unreadMessages = 0
}) => {
  const actions = [
    {
      id: 'evaluations',
      title: 'Pending Evaluations',
      description: 'Complete your group evaluations',
      icon: 'ClipboardCheck',
      color: 'warning',
      count: pendingEvaluations,
      action: onStartEvaluation,
      urgent: pendingEvaluations > 0
    },
    {
      id: 'messages',
      title: 'Teacher Messages',
      description: 'View conversations with teachers',
      icon: 'MessageSquare',
      color: 'primary',
      count: unreadMessages,
      action: onViewMessages,
      urgent: unreadMessages > 0
    },
    {
      id: 'progress',
      title: 'My Progress',
      description: 'Track your academic performance',
      icon: 'TrendingUp',
      color: 'success',
      count: null,
      action: onCheckProgress,
      urgent: false
    },
    {
      id: 'schedule',
      title: 'Class Schedule',
      description: 'View upcoming classes and deadlines',
      icon: 'Calendar',
      color: 'accent',
      count: null,
      action: onViewSchedule,
      urgent: false
    }
  ];

  const getColorClasses = (color, urgent = false) => {
    const baseClasses = {
      primary: urgent ? 'bg-primary/10 border-primary/20 hover:bg-primary/20' : 'bg-primary/5 border-primary/10 hover:bg-primary/10',
      warning: urgent ? 'bg-warning/10 border-warning/20 hover:bg-warning/20' : 'bg-warning/5 border-warning/10 hover:bg-warning/10',
      success: 'bg-success/5 border-success/10 hover:bg-success/10',
      accent: 'bg-accent/5 border-accent/10 hover:bg-accent/10'
    };
    return baseClasses?.[color] || baseClasses?.primary;
  };

  const getIconColor = (color) => {
    const colors = {
      primary: 'text-primary',
      warning: 'text-warning',
      success: 'text-success',
      accent: 'text-accent'
    };
    return colors?.[color] || colors?.primary;
  };

  return (
    <div className="bg-card border border-border rounded-lg academic-shadow">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Zap" size={20} className="text-foreground" />
          <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Access your most important tasks and updates
        </p>
      </div>
      {/* Actions Grid */}
      <div className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {actions?.map((action) => (
            <div
              key={action?.id}
              className={`
                relative p-4 border rounded-lg cursor-pointer academic-transition
                ${getColorClasses(action?.color, action?.urgent)}
              `}
              onClick={action?.action}
            >
              {/* Urgent Indicator */}
              {action?.urgent && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full animate-pulse"></div>
              )}

              <div className="flex items-start space-x-3">
                <div className={`
                  w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
                  ${action?.color === 'primary' ? 'bg-primary/10' : 
                    action?.color === 'warning' ? 'bg-warning/10' :
                    action?.color === 'success' ? 'bg-success/10' : 'bg-accent/10'}
                `}>
                  <Icon 
                    name={action?.icon} 
                    size={20} 
                    className={getIconColor(action?.color)}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-foreground">
                      {action?.title}
                    </h4>
                    {action?.count !== null && action?.count > 0 && (
                      <span className={`
                        px-2 py-1 text-xs font-medium rounded-full
                        ${action?.color === 'primary' ? 'bg-primary text-primary-foreground' :
                          action?.color === 'warning' ? 'bg-warning text-warning-foreground' :
                          action?.color === 'success' ? 'bg-success text-success-foreground' :
                          'bg-accent text-accent-foreground'}
                      `}>
                        {action?.count}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {action?.description}
                  </p>
                </div>
              </div>

              {/* Action Arrow */}
              <div className="flex justify-end mt-3">
                <Icon 
                  name="ArrowRight" 
                  size={16} 
                  className={`${getIconColor(action?.color)} opacity-60`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Additional Actions */}
      <div className="p-4 border-t border-border">
        <div className="flex flex-wrap gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
          >
            <Icon name="Settings" size={16} className="mr-2" />
            Settings
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
          >
            <Icon name="HelpCircle" size={16} className="mr-2" />
            Help
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
          >
            <Icon name="Download" size={16} className="mr-2" />
            Reports
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;