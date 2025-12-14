'use client';

import { useState, useTransition } from 'react';
import { logCondition } from '@/actions/report';
import { Send, Loader2 } from 'lucide-react';

export default function ConditionForm() {
    const [content, setContent] = useState('');
    const [isPending, startTransition] = useTransition();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!content.trim()) return;

        startTransition(async () => {
            try {
                await logCondition(content);
                setContent('');
                alert('오늘의 컨디션이 기록되었습니다.');
            } catch (error) {
                console.error(error);
                alert('기록 실패');
            }
        });
    };

    return (
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
            <h3 className="font-semibold text-gray-800 mb-3 text-sm">오늘의 컨디션은 어떤가요?</h3>
            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    type="text"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="예: 조금 피곤해요, 운동을 했어요..."
                    disabled={isPending}
                    className="flex-1 bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                />
                <button
                    type="submit"
                    disabled={isPending || !content.trim()}
                    className="bg-gray-900 text-white p-3 rounded-xl hover:bg-black transition-colors disabled:opacity-50"
                >
                    {isPending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                </button>
            </form>
        </div>
    );
}
