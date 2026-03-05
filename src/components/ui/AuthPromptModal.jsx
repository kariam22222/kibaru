import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from './../AppIcon';
import Button from './Button';

const AuthPromptModal = ({ onClose, message = "Please log in or register to continue." }) => {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-card border border-border rounded-2xl w-full max-w-md shadow-2xl overflow-hidden transform animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-border">
          <h3 className="font-heading font-bold text-xl text-foreground flex items-center gap-2">
            <Icon name="Lock" className="text-primary" />
            Authentication Required
          </h3>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted text-muted-foreground transition-colors"
          >
            <Icon name="X" size={20} />
          </button>
        </div>
        
        <div className="p-6 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
            <Icon name="UserPlus" size={32} />
          </div>
          <p className="text-muted-foreground mb-8 text-lg">
            {message}
          </p>
          
          <div className="flex flex-col gap-3">
            <Button variant="default" size="lg" fullWidth onClick={() => navigate('/login')}>
              Log In
            </Button>
            <Button variant="outline" size="lg" fullWidth onClick={() => navigate('/registration')}>
              Create an Account
            </Button>
          </div>
        </div>
        
        <div className="bg-muted p-4 text-center border-t border-border">
          <p className="text-xs text-muted-foreground">
            Registering takes less than 2 minutes and gives you full access to all features.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPromptModal;
