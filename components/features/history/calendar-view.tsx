import { startOfMonth, endOfMonth, eachDayOfInterval, format, isSameMonth, isSameDay } from 'date-fns';
import { getMonthlyIntakeStats } from '@/lib/data/history';
import { useEffect, useState } from 'react';

interface CalendarViewProps {
    currentDate: Date;
    onDateSelect: (date: Date) => void;
}

export function CalendarView({ currentDate, onDateSelect }: CalendarViewProps) {
    const [stats, setStats] = useState<any[]>([]);

    useEffect(() => {
        async function fetchStats() {
            const start = startOfMonth(currentDate);
            const end = endOfMonth(currentDate);
            const data = await getMonthlyIntakeStats(start, end);
            setStats(data || []);
        }
        fetchStats();
    }, [currentDate]);

    const days = eachDayOfInterval({
        start: startOfMonth(currentDate),
        end: endOfMonth(currentDate),
    });

    const getHeatmapColor = (day: Date) => {
        // Count logs for this day
        const count = stats.filter(s => isSameDay(new Date(s.created_at), day)).length;

        if (count === 0) return 'bg-zinc-100 dark:bg-zinc-900 text-zinc-400';
        if (count <= 2) return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300';
        if (count <= 5) return 'bg-blue-300 dark:bg-blue-800/50 text-blue-900 dark:text-blue-100';
        return 'bg-blue-500 text-white';
    };

    return (
        <div className="w-full max-w-sm mx-auto p-4 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-black shadow-sm">
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                    <div key={d} className="text-xs font-medium text-zinc-500">{d}</div>
                ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
                {/* Simple offset for first day of month (can be improved with getDay) */}
                {Array.from({ length: days[0].getDay() }).map((_, i) => (
                    <div key={`empty-${i}`} />
                ))}

                {days.map((day) => (
                    <button
                        key={day.toISOString()}
                        onClick={() => onDateSelect(day)}
                        className={`
              aspect-square rounded-md flex items-center justify-center text-sm
              ${getHeatmapColor(day)}
              ${isSameDay(day, currentDate) ? 'ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-black' : ''}
              hover:opacity-80 transition-opacity
            `}
                    >
                        {format(day, 'd')}
                    </button>
                ))}
            </div>
        </div>
    );
}
