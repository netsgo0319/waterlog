'use client';

import { useState, useEffect } from 'react';
import { format, addDays, subDays } from 'date-fns';
import { TimelineView } from './timeline-view';
import { CalendarView } from './calendar-view';
import { getHistoryLogs, DailyIntakeLog } from '@/lib/data/history';

export function HistoryContainer() {
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [viewMode, setViewMode] = useState<'timeline' | 'calendar'>('timeline');
    const [logs, setLogs] = useState<DailyIntakeLog[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function loadLogs() {
            setLoading(true);
            try {
                const data = await getHistoryLogs(selectedDate);
                setLogs(data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        }
        loadLogs();
    }, [selectedDate]);

    return (
        <div className="w-full flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold dark:text-white">History</h2>
                <div className="flex gap-2">
                    <button
                        onClick={() => setViewMode('timeline')}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${viewMode === 'timeline' ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}
                    >
                        Day
                    </button>
                    <button
                        onClick={() => setViewMode('calendar')}
                        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${viewMode === 'calendar' ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'}`}
                    >
                        Month
                    </button>
                </div>
            </div>

            <div className="flex items-center justify-center gap-4 py-2 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                <button
                    onClick={() => setSelectedDate(d => subDays(d, 1))}
                    className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full"
                >
                    ←
                </button>
                <span className="text-lg font-medium min-w-[140px] text-center dark:text-zinc-200">
                    {format(selectedDate, 'MMM d, yyyy')}
                </span>
                <button
                    onClick={() => setSelectedDate(d => addDays(d, 1))}
                    className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full"
                >
                    →
                </button>
            </div>

            <div className="min-h-[400px]">
                {loading ? (
                    <div className="flex justify-center items-center h-40 text-zinc-400">Loading...</div>
                ) : (
                    <>
                        {viewMode === 'timeline' && <TimelineView logs={logs} />}
                        {viewMode === 'calendar' && (
                            <CalendarView
                                currentDate={selectedDate}
                                onDateSelect={(date) => {
                                    setSelectedDate(date);
                                    setViewMode('timeline'); // Switch to day view on select
                                }}
                            />
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
