import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ClassCard = ({ 
  classData, 
  onViewMessages, 
  onViewEvaluations,
  onViewMembers 
}) => {
  const {
    id,
    name,
    teacher,
    subject,
    groupMembers,
    unreadMessages,
    activeEvaluations,
    pendingSubmissions,
    lastActivity,
    status
  } = classData;

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-success/10 text-success border-success/20';
      case 'evaluation': return 'bg-warning/10 text-warning border-warning/20';
      case 'completed': return 'bg-muted text-muted-foreground border-border';
      default: return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active': return 'Active';
      case 'evaluation': return 'Evaluation Period';
      case 'completed': return 'Completed';
      default: return 'Enrolled';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg academic-shadow hover:academic-shadow-lg academic-transition">
      {/* Card Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-1">{name}</h3>
            <p className="text-sm text-muted-foreground">{subject}</p>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(status)}`}>
            {getStatusLabel(status)}
          </div>
        </div>

        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Icon name="User" size={16} />
            <span>{teacher}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={16} />
            <span>{groupMembers} members</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} />
            <span>{lastActivity}</span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6">
        {/* Activity Indicators */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-2">
              <Icon name="MessageSquare" size={20} className="text-primary" />
            </div>
            <p className="text-2xl font-semibold text-foreground">{unreadMessages}</p>
            <p className="text-xs text-muted-foreground">Unread Messages</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-warning/10 rounded-lg mx-auto mb-2">
              <Icon name="ClipboardCheck" size={20} className="text-warning" />
            </div>
            <p className="text-2xl font-semibold text-foreground">{activeEvaluations}</p>
            <p className="text-xs text-muted-foreground">Active Evaluations</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-accent/10 rounded-lg mx-auto mb-2">
              <Icon name="FileText" size={20} className="text-accent" />
            </div>
            <p className="text-2xl font-semibold text-foreground">{pendingSubmissions}</p>
            <p className="text-xs text-muted-foreground">Pending Tasks</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Button
            variant="default"
            size="sm"
            onClick={() => onViewMessages(id)}
            className="w-full"
          >
            <Icon name="MessageCircle" size={16} className="mr-2" />
            Messages
            {unreadMessages > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-error text-error-foreground text-xs rounded-full">
                {unreadMessages}
              </span>
            )}
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewEvaluations(id)}
            className="w-full"
          >
            <Icon name="ClipboardList" size={16} className="mr-2" />
            Evaluations
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewMembers(id)}
            className="w-full"
          >
            <Icon name="Users" size={16} className="mr-2" />
            Members
          </Button>
        </div>
      </div>

      {/* Urgent Notifications */}
      {(activeEvaluations > 0 || unreadMessages > 0) && (
        <div className="px-6 pb-4">
          <div className="bg-warning/5 border border-warning/20 rounded-md p-3">
            <div className="flex items-center space-x-2">
              <Icon name="AlertCircle" size={16} className="text-warning" />
              <p className="text-sm text-warning font-medium">
                {activeEvaluations > 0 && unreadMessages > 0
                  ? `${activeEvaluations} evaluation(s) due and ${unreadMessages} unread message(s)`
                  : activeEvaluations > 0
                  ? `${activeEvaluations} evaluation(s) require your attention`
                  : `${unreadMessages} unread message(s) from teacher`
                }
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClassCard;