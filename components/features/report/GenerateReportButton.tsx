'use client';

import { useTransition } from 'react';
import { generateReport } from '@/actions/report';
import { Sparkles, Loader2 } from 'lucide-react';

export default function GenerateReportButton() {
    const [isPending, startTransition] = useTransition();

    const handleGenerate = () => {
        startTransition(async () => {
            try {
                await generateReport();
            } catch (error) {
                alert('리포트 생성에 실패했습니다. 잠시 후 다시 시도해주세요.');
                console.error(error);
            }
        });
    };

    return (
        <button
            onClick={handleGenerate}
            disabled={isPending}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {isPending ? (
                <>
                    <Loader2 size={16} className="animate-spin" />
                    생성 중...
                </>
            ) : (
                <>
                    <Sparkles size={16} />
                    리포트 생성
                </>
            )}
        </button>
    );
}
