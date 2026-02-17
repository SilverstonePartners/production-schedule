import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { SchedulePage } from '@/components/schedule/SchedulePage';
import { ScenariosPage } from '@/components/scenarios/ScenariosPage';

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center h-full">
      <h2 className="text-2xl font-semibold text-slate-400">{title}</h2>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<SchedulePage />} />
          <Route path="/productions" element={<PlaceholderPage title="Productions" />} />
          <Route path="/dashboard" element={<PlaceholderPage title="Dashboard" />} />
          <Route path="/scenarios" element={<ScenariosPage />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}
