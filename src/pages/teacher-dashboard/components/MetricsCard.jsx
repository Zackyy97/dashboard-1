import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsCard = ({ 
  title, 
  value, 
  icon, 
  trend = null, 
  color = 'primary',
  description = null 
}) => {
  const colorClasses = {
    primary: 'bg-primary/5 border-primary/20 text-primary',
    accent: 'bg-accent/5 border-accent/20 text-accent',
    warning: 'bg-warning/5 border-warning/20 text-warning',
    success: 'bg-success/5 border-success/20 text-success',
    error: 'bg-error/5 border-error/20 text-error'
  };

  return (
    <div className={`p-6 rounded-lg border academic-shadow academic-transition hover:shadow-lg ${colorClasses?.[color]}`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses?.[color]?.replace('/5', '/10')}`}>
          <Icon name={icon} size={24} className={colorClasses?.[color]?.split(' ')?.[2]} />
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 text-sm ${trend?.type === 'up' ? 'text-success' : 'text-error'}`}>
            <Icon name={trend?.type === 'up' ? 'TrendingUp' : 'TrendingDown'} size={16} />
            <span>{trend?.value}</span>
          </div>
        )}
      </div>
      <div>
        <h3 className="text-3xl font-bold text-foreground mb-1">{value}</h3>
        <p className="text-sm font-medium text-foreground mb-1">{title}</p>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  );
};

export default MetricsCard;