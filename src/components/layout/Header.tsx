import { Bell, Search, CheckCircle, AlertCircle, Info, Menu } from 'lucide-react';

import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { Link } from 'react-router-dom';
import { Button } from '../common/button';
import { Input } from '../common/input';
import { Popover, PopoverContent, PopoverTrigger } from '../common/popover';
import { cn } from '../../lib/utils';
import { useRequestContext } from '../../context/RequestContext';
import { useTranslation } from 'react-i18next';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onMenuClick: () => void;
}

export function Header({ title, subtitle, onMenuClick }: HeaderProps) {
  const { notifications, markNotificationAsRead, unreadNotificationsCount } = useRequestContext();
  const recentNotifications = notifications.slice(0, 5);
  const { t } = useTranslation();

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-status-completed" />;
      case 'warning':
        return <AlertCircle className="h-4 w-4 text-status-waiting" />;
      default:
        return <Info className="h-4 w-4 text-primary" />;
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-6">
      <div className="flex items-center gap-3">
        {/* Hamburger menu - only visible on mobile */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        <div>
          <h1 className="text-lg md:text-xl font-semibold text-foreground truncate">{title}</h1>
          {subtitle && (
            <p className="text-xs md:text-sm text-muted-foreground hidden sm:block">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Search - hidden on mobile */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder={t("sidebar.search")}
            className="w-48 lg:w-64 pl-9 bg-secondary border-0"
          />
        </div>

        {/* Notifications */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground">
                  {unreadNotificationsCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="end">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold">{t("sidebar.navigation.notifications")}</h3>
              <p className="text-sm text-muted-foreground">
                {unreadNotificationsCount > 0
                  ? `${t("sidebar.notifications")} ${unreadNotificationsCount} ${t("sidebar.viewAll")}`
                  : `${t("sidebar.notifications")} ${t("sidebar.viewAll")}`
                }
              </p>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {recentNotifications.length > 0 ? (
                recentNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={cn(
                      "p-3 border-b border-border last:border-0 hover:bg-accent cursor-pointer transition-colors",
                      !notification.isRead && "bg-primary/5"
                    )}
                    onClick={() => markNotificationAsRead(notification.id)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">{getIcon(notification.type)}</div>
                      <div className="flex-1 min-w-0">
                        <p className={cn(
                          "text-sm truncate",
                          !notification.isRead ? "font-medium" : "text-muted-foreground"
                        )}>
                          {notification.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                          {notification.message}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {format(notification.createdAt, 'dd/MM HH:mm', { locale: vi })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-muted-foreground">
                  <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">{t("sidebar.notifications")}</p>
                </div>
              )}
            </div>
            <div className="p-3 border-t border-border">
              <Button asChild variant="ghost" className="w-full">
                <Link to="/notifications">{t("sidebar.viewAll")}</Link>
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
