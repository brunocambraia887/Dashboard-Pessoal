import { cn } from '@/lib/utils'

interface CheckboxProps {
  checked: boolean
  onChange: () => void
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Checkbox({ checked, onChange, size = 'md', className }: CheckboxProps) {
  const sizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-8 h-8 rounded-lg',
  }

  return (
    <div
      role="checkbox"
      aria-checked={checked}
      tabIndex={0}
      onClick={onChange}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onChange()}
      className={cn(
        'flex-shrink-0 cursor-pointer flex items-center justify-center transition-all duration-150',
        size === 'lg' ? 'rounded-[8px] border-[1.5px]' : 'rounded-[4px] border-[1.5px] mt-0.5',
        sizes[size],
        checked
          ? 'bg-dash-accent2 border-dash-accent2'
          : 'bg-transparent border-black/[0.14]',
        className
      )}
    >
      {checked &&
        (size === 'lg' ? (
          <span className="text-white font-semibold text-[15px] leading-none">✓</span>
        ) : (
          <svg className="w-2.5 h-[7px]" viewBox="0 0 10 7" fill="none">
            <path
              d="M1 3.5L3.5 6L9 1"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ))}
    </div>
  )
}
