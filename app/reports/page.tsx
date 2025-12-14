import { getReports } from '@/actions/report';
import ReportList from '@/components/features/report/ReportList';
import GenerateReportButton from '@/components/features/report/GenerateReportButton';
import ConditionForm from '@/components/features/report/ConditionForm';


export default async function ReportsPage() {
    const reports = await getReports();

    return (
        <div className="p-6 max-w-md mx-auto min-h-screen pb-24">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">AI 리포트</h1>
                    <p className="text-gray-500 text-sm">건강 비서의 해석을 확인해보세요</p>
                </div>
                <GenerateReportButton />
            </header>

            <section className="mb-8">
                <ConditionForm />
            </section>

            <section>
                <ReportList reports={reports || []} />
            </section>
        </div>
    );
}
