import {
    LightBulbIcon,
    ShieldCheckIcon,
    UserGroupIcon,
    ChartBarIcon,
    RocketLaunchIcon,
    HandRaisedIcon,
    TrophyIcon,
    CpuChipIcon,
    PresentationChartLineIcon,
    ClockIcon,
    ArrowTrendingUpIcon,
    AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline';

const iconMap = {
    learning: LightBulbIcon,
    prevention: ShieldCheckIcon,
    user: UserGroupIcon,
    data: ChartBarIcon,
    solutions: RocketLaunchIcon,
    collaboration: HandRaisedIcon,
    milestone: TrophyIcon,
    ai: CpuChipIcon,
    dashboard: PresentationChartLineIcon,
    experience: ClockIcon,
    growth: ArrowTrendingUpIcon,
    focus: AdjustmentsHorizontalIcon,
};

export type IconType = keyof typeof iconMap;

interface GlassIconProps {
    name: IconType;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
}

const GlassIcon = ({
    name,
    size = 'md',
    className = ""
}: GlassIconProps) => {
    const Icon = iconMap[name] || LightBulbIcon;

    const sizeClasses = {
        sm: "w-8 h-8 p-1.5",
        md: "w-12 h-12 p-2.5",
        lg: "w-16 h-16 p-3.5",
        xl: "w-20 h-20 p-5"
    };

    const iconSizes = {
        sm: "w-4 h-4",
        md: "w-6 h-6",
        lg: "w-8 h-8",
        xl: "w-10 h-10"
    };

    return (
        <div aria-hidden="true" className={`relative group ${className}`}>
            {/* Glow Layer */}
            <div className={`absolute -inset-2 bg-secondary/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

            {/* Glass Carrier */}
            <div className="relative flex items-center justify-center bg-primary/40 backdrop-blur-xl rounded-xl border border-white/10 shadow-xl overflow-hidden">
                {/* Subtle Inner Highlight */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/[0.05] to-transparent"></div>

                {/* Icon Component */}
                <div className={`${sizeClasses[size]} relative z-10`}>
                    <Icon className={`${iconSizes[size]} text-secondary group-hover:scale-110 transition-transform duration-500`} />
                </div>

            </div>
        </div>
    );
};

export default GlassIcon;
