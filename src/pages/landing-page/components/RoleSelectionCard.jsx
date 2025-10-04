import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RoleSelectionCard = ({ 
  role, 
  title, 
  description, 
  features, 
  icon, 
  buttonText, 
  navigateTo,
  isPrimary = false 
}) => {
  const navigate = useNavigate();

  const handleRoleSelection = () => {
    navigate(navigateTo);
  };

  return (
    <div className={`
      relative bg-card rounded-2xl border-2 p-8 academic-shadow-lg academic-transition
      hover:academic-shadow-xl hover:-translate-y-1 cursor-pointer group
      ${isPrimary 
        ? 'border-primary bg-gradient-to-br from-primary/5 to-primary/10' :'border-border hover:border-primary/30'
      }
    `}>
      {/* Role Badge */}
      <div className="absolute -top-3 left-6">
        <span className={`
          px-3 py-1 text-xs font-medium rounded-full
          ${isPrimary 
            ? 'bg-primary text-primary-foreground' 
            : 'bg-secondary text-secondary-foreground'
          }
        `}>
          {role}
        </span>
      </div>
      {/* Icon Section */}
      <div className="text-center mb-6">
        <div className={`
          w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-4
          ${isPrimary 
            ? 'bg-primary text-primary-foreground' 
            : 'bg-secondary text-secondary-foreground'
          }
          group-hover:scale-110 academic-transition
        `}>
          <Icon name={icon} size={36} />
        </div>
        <h3 className="text-2xl font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
      {/* Features List */}
      <div className="space-y-3 mb-8">
        {features?.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className={`
              w-5 h-5 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0
              ${isPrimary ? 'bg-primary/20' : 'bg-accent/20'}
            `}>
              <Icon 
                name="Check" 
                size={12} 
                className={isPrimary ? 'text-primary' : 'text-accent'} 
              />
            </div>
            <p className="text-sm text-foreground leading-relaxed">{feature}</p>
          </div>
        ))}
      </div>
      {/* Action Button */}
      <Button
        variant={isPrimary ? "default" : "outline"}
        size="lg"
        onClick={handleRoleSelection}
        className="w-full group-hover:scale-105 academic-transition"
      >
        <Icon name="ArrowRight" size={18} className="mr-2" />
        {buttonText}
      </Button>
      {/* Decorative Elements */}
      <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 academic-transition">
        <Icon name={icon} size={24} />
      </div>
    </div>
  );
};

export default RoleSelectionCard;