'use server';

import { createClient } from '@/utils/supabase/server';
import { generateAIReportRaw, REPORT_SYSTEM_PROMPT } from '@/utils/ai/gemini';
import { revalidatePath } from 'next/cache';

export async function generateReport() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('Not authenticated');
    }

    // Define date range: Last 7 days
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 7);

    const startDateStr = startDate.toISOString().split('T')[0];
    const endDateStr = endDate.toISOString().split('T')[0];

    // 1. Fetch data
    const { data: intakeLogs, error: intakeError } = await supabase
        .from('intake_logs')
        .select('created_at, amount_level')
        .eq('user_id', user.id)
        .gte('created_at', startDate.toISOString())
        .lte('created_at', endDate.toISOString())
        .order('created_at', { ascending: true });

    if (intakeError) throw new Error(`Failed to fetch intake logs: ${intakeError.message}`);

    const { data: conditionLogs, error: conditionError } = await supabase
        .from('condition_logs')
        .select('created_at, content')
        .eq('user_id', user.id)
        .gte('created_at', startDate.toISOString())
        .lte('created_at', endDate.toISOString())
        .order('created_at', { ascending: true });

    if (conditionError) throw new Error(`Failed to fetch condition logs: ${conditionError.message}`);

    // 2. Format data for AI
    const intakeSummary = intakeLogs?.map(log =>
        `- ${new Date(log.created_at).toLocaleString('ko-KR')}: ${log.amount_level}`
    ).join('\n') || "기록 없음";

    const conditionSummary = conditionLogs?.map(log =>
        `- ${new Date(log.created_at).toLocaleString('ko-KR')}: ${log.content}`
    ).join('\n') || "기록 없음";

    const prompt = `
${REPORT_SYSTEM_PROMPT}

**입력 데이터:**
- 분석 기간: ${startDateStr} ~ ${endDateStr}
- 물 섭취 기록 (Intake Logs):
${intakeSummary}

- 컨디션 메모 (Condition Logs):
${conditionSummary}
`;

    // 3. Call Gemini
    const reportContent = await generateAIReportRaw(prompt);

    // 4. Save report
    const { error: saveError } = await supabase
        .from('ai_reports')
        .insert({
            user_id: user.id,
            content: reportContent,
            start_date: startDateStr,
            end_date: endDateStr
        });

    if (saveError) throw new Error(`Failed to save report: ${saveError.message}`);

    revalidatePath('/reports');
    return { success: true };
}

export async function getReports() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('Not authenticated');
    }

    const { data, error } = await supabase
        .from('ai_reports')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

    if (error) {
        throw new Error(`Failed to fetch reports: ${error.message}`);
    }

    return data;
}

export async function logCondition(content: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('Not authenticated');
    }

    const { error } = await supabase
        .from('condition_logs')
        .insert({
            user_id: user.id,
            content,
        });

    if (error) {
        throw new Error(`Failed to log condition: ${error.message}`);
    }

    return { success: true };
}

