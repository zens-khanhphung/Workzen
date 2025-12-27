import { useState } from 'react';
import { Bell, CheckCircle, AlertCircle, Info, CheckCheck } from 'lucide-react';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { Link } from 'react-router-dom';
import { PaginationControl } from '../components/common/pagination-control';
import { MainLayout } from '../components/layout/MainLayout';
import { Button } from '../components/common/button';
import { cn } from '../lib/utils';
import { Card, CardContent } from '../components/common/card';
import { useRequestContext } from '../context/RequestContext';

const ITEMS_PER_PAGE = 10;

const Notifications = () => {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead, unreadNotificationsCount } = useRequestContext();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(notifications.length / ITEMS_PER_PAGE);
  const paginatedNotifications = notifications.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-status-completed" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-status-waiting" />;
      default:
        return <Info className="h-5 w-5 text-primary" />;
    }
  };

  return (
    <MainLayout 
      title="Thông báo" 
      subtitle={`${unreadNotificationsCount} thông báo chưa đọc`}
    >
      <div className="space-y-6">
        {unreadNotificationsCount > 0 && (
          <div className="flex justify-end">
            <Button 
              variant="outline" 
              onClick={markAllNotificationsAsRead}
              className="gap-2"
            >
              <CheckCheck className="h-4 w-4" />
              Đánh dấu tất cả đã đọc
            </Button>
          </div>
        )}

        <div className="space-y-3">
          {paginatedNotifications.map((notification) => (
            <Card 
              key={notification.id}
              className={cn(
                "transition-all hover:shadow-md cursor-pointer",
                !notification.isRead && "border-l-4 border-l-primary bg-primary/5"
              )}
              onClick={() => markNotificationAsRead(notification.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-0.5">
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className={cn(
                        "text-sm",
                        !notification.isRead ? "font-semibold" : "font-medium text-muted-foreground"
                      )}>
                        {notification.title}
                      </h3>
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {format(notification.createdAt, 'dd/MM/yyyy HH:mm', { locale: vi })}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {notification.message}
                    </p>
                    {notification.requestId && (
                      <Link 
                        to={`/requests/${notification.requestId}`}
                        className="text-sm text-primary hover:underline mt-2 inline-block"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Xem chi tiết →
                      </Link>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {notifications.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-muted p-4 mb-4">
              <Bell className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-1">
              Không có thông báo
            </h3>
            <p className="text-sm text-muted-foreground">
              Bạn sẽ nhận được thông báo khi có cập nhật mới
            </p>
          </div>
        )}

        <PaginationControl
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={ITEMS_PER_PAGE}
          totalItems={notifications.length}
        />
      </div>
    </MainLayout>
  );
};

export default Notifications;
