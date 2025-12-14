'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Calendar, ChevronDown, ChevronUp, Bot } from 'lucide-react';

interface Report {
    id: number;
    content: string;
    start_date: string;
    end_date: string;
    created_at: string;
}

export default function ReportList({ reports }: { reports: Report[] }) {
    const [expandedId, setExpandedId] = useState<number | null>(null);

    const toggleExpand = (id: number) => {
        setExpandedId(expandedId === id ? null : id);
    };

    if (reports.length === 0) {
        return (
            <div className="text-center py-10 text-gray-500">
                <Bot className="w-12 h-12 mx-auto mb-3 opacity-20" />
                <p>아직 생성된 리포트가 없어요.</p>
                <p className="text-sm mt-1">물을 꾸준히 기록하고 리포트를 받아보세요!</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {reports.map((report) => (
                <div
                    key={report.id}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 transition-all hover:shadow-md"
                >
                    <div
                        className="flex justify-between items-center cursor-pointer"
                        onClick={() => toggleExpand(report.id)}
                    >
                        <div className="flex items-center gap-3">
                            <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                                <Bot size={20} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800">주간 수분 섭취 리포트</h3>
                                <div className="flex items-center text-xs text-gray-400 mt-0.5">
                                    <Calendar size={12} className="mr-1" />
                                    {report.start_date} ~ {report.end_date}
                                </div>
                            </div>
                        </div>
                        <button className="text-gray-400">
                            {expandedId === report.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </button>
                    </div>

                    {expandedId === report.id && (
                        <div className="mt-4 pt-4 border-t border-gray-50 text-gray-700 text-sm leading-relaxed prose prose-sm prose-blue max-w-none">
                            <ReactMarkdown>{report.content}</ReactMarkdown>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
