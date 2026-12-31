import { LoaderCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type LoadingSpinnerProps = {
    label?: string;
    className?: string;
};

export const LoadingSpinner = ({ label = 'Loading', className }: LoadingSpinnerProps) => {
    return (
        <span role="status" className={cn('inline-flex items-center gap-2', className)}>
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            <span>{label}</span>
        </span>
    );
};
