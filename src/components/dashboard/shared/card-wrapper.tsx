import { cn } from '@/lib/utils'

interface CardWrapperProps {
  children: React.ReactNode
  className?: string
}

export function CardWrapper({ children, className }: CardWrapperProps) {
  return (
    <div
      className={cn(
        'bg-dash-surface border border-black/[0.08] rounded-[12px] shadow-dash overflow-hidden',
        className
      )}
    >
      {children}
    </div>
  )
}

interface CardHeaderProps {
  icon: React.ReactNode
  iconBg: string
  title: string
  badge?: React.ReactNode
}

export function CardHeader({ icon, iconBg, title, badge }: CardHeaderProps) {
  return (
    <div className="flex items-center gap-2.5 px-[18px] py-[13px] pb-[11px] border-b border-black/[0.08]">
      <div
        className="w-7 h-7 rounded-[7px] flex items-center justify-center text-[14px] flex-shrink-0"
        style={{ background: iconBg }}
      >
        {icon}
      </div>
      <h2 className="text-[13px] font-semibold text-dash-text">{title}</h2>
      {badge}
    </div>
  )
}

export function CardBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('p-[14px_18px]', className)}>{children}</div>
}

export function BadgeCount({ children }: { children: React.ReactNode }) {
  return (
    <span className="ml-auto text-[11px] text-dash-text2 bg-dash-surface2 px-2 py-[2px] rounded-full">
      {children}
    </span>
  )
}
