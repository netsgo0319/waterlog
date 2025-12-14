'use server';

import { createClient } from '@/utils/supabase/server';
import { startOfDay, endOfDay } from 'date-fns';

export interface DailyIntakeLog {
    id: number;
    user_id: string;
    amount_level: 'FULL' | 'HALF' | 'SIP';
    created_at: string;
}

export async function getHistoryLogs(date: Date): Promise<DailyIntakeLog[]> {
    const supabase = await createClient();
    const start = startOfDay(date).toISOString();
    const end = endOfDay(date).toISOString();

    const { data, error } = await supabase
        .from('intake_logs')
        .select('*')
        .gte('created_at', start)
        .lte('created_at', end)
        .order('created_at', { ascending: true });

    if (error) {
        console.error('Error fetching history logs:', error);
        return [];
    }

    return data as DailyIntakeLog[];
}

export async function getMonthlyIntakeStats(startDate: Date, endDate: Date) {
    const supabase = await createClient();
    const start = startOfDay(startDate).toISOString();
    const end = endOfDay(endDate).toISOString();

    const { data, error } = await supabase
        .from('intake_logs')
        .select('created_at, amount_level')
        .gte('created_at', start)
        .lte('created_at', end);

    if (error) {
        console.error('Error fetching monthly stats:', error);
        return [];
    }

    return data;
}
