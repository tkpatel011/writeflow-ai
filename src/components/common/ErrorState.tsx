import { AlertTriangle } from 'lucide-react';
import Button from './Button';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
  className?: string;
}

export default function ErrorState({ message, onRetry, className = '' }: ErrorStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-8 bg-danger-light/30 border border-danger/30 rounded-2xl ${className}`}>
      <div className="bg-danger/10 p-3 rounded-full mb-3">
        <AlertTriangle className="w-8 h-8 text-danger" />
      </div>
      <h3 className="text-lg font-bold text-danger mb-2">Something went wrong</h3>
      <p className="text-danger/80 max-w-md mb-6">{message}</p>
      
      {onRetry && (
        <Button variant="danger" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  );
}
