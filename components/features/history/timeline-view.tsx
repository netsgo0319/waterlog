import { DailyIntakeLog } from '@/lib/data/history';
import { getHours, getMinutes } from 'date-fns';

interface TimelineViewProps {
    logs: DailyIntakeLog[];
}

export function TimelineView({ logs }: TimelineViewProps) {
    // 0 to 23 hours
    const hours = Array.from({ length: 24 }, (_, i) => i);

    return (
        <div className="w-full relative border-l-2 border-zinc-200 dark:border-zinc-800 ml-4 my-4 space-y-6">
            {hours.map((hour) => {
                const logsInHour = logs.filter((log) => {
                    const logDate = new Date(log.created_at);
                    return getHours(logDate) === hour;
                });

                return (
                    <div key={hour} className="relative pl-6">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-zinc-100 border-2 border-zinc-300 dark:bg-zinc-900 dark:border-zinc-700" />
                        <span className="text-xs text-zinc-400 font-mono absolute -left-16 top-0 w-10 text-right">
                            {hour.toString().padStart(2, '0')}:00
                        </span>

                        <div className="min-h-[20px]">
                            {logsInHour.map((log) => (
                                <div key={log.id} className="flex items-center gap-2 mb-2 animate-in fade-in slide-in-from-left-2">
                                    <div className={`
                    w-3 h-3 rounded-full 
                    ${log.amount_level === 'FULL' ? 'bg-blue-500' :
                                            log.amount_level === 'HALF' ? 'bg-blue-400' : 'bg-blue-300'}
                  `} />
                                    <span className="text-sm text-zinc-700 dark:text-zinc-300">
                                        {formatTime(log.created_at)} - {log.amount_level}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

function formatTime(isoString: string) {
    const date = new Date(isoString);
    return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
}
