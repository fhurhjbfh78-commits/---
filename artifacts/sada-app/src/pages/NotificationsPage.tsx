import { useAppStore } from '@/store/useAppStore';
import { DollarSign, Settings } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import BottomNav from '@/components/BottomNav';

const NotificationsPage = () => {
  const { notifications, t } = useAppStore();

  const allowedIcons = ['payment', 'settings'];

  const filteredNotifications = notifications.filter(n =>
    allowedIcons.includes(n.icon)
  );

  const getIcon = (icon: string) => {
    switch (icon) {
      case 'payment': return <DollarSign className="w-8 h-8 text-primary" />;
      default: return <Settings className="w-8 h-8 text-muted-foreground" />;
    }
  };

  return (
    <div className="flex flex-col h-[100dvh] gradient-bg">
      <PageHeader title={t.updatesNotifications} />

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {filteredNotifications.length === 0 && (
          <div className="text-center py-10">
            <p className="text-muted-foreground text-sm">لا توجد إشعارات حالياً</p>
          </div>
        )}

        {filteredNotifications.map((n) => (
          <div key={n.id} className="glass-card p-4 flex items-center gap-4 animate-fade-in active:scale-[0.98] transition-transform">
            <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center flex-shrink-0">
              {getIcon(n.icon)}
            </div>
            <div className="flex-1 text-right min-w-0">
              <h3 className="font-bold text-sm break-words">{n.title}</h3>
              <p className="text-xs text-muted-foreground break-words leading-relaxed mt-0.5">{n.description}</p>
            </div>
          </div>
        ))}

        <button className="glow-btn px-6 py-2 text-sm active:scale-95 transition-transform">{t.more}</button>
      </div>

      <BottomNav />
    </div>
  );
};

export default NotificationsPage;
