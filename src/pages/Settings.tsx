import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/common/card';
import { useToast } from '../hooks/use-toast';
import { User, Bell, Shield } from 'lucide-react';
import { MainLayout } from '../components/layout/MainLayout';
import { Button } from '../components/common/button';
import { Input } from '../components/common/input';
import { Label } from '../components/common/label';
import { Switch } from '../components/common/switch';
import { Separator } from '../components/common/separator';

const Settings = () => {
  const { toast } = useToast();
  const [profile, setProfile] = useState({
    name: 'Nguyễn Văn An',
    email: 'an.nguyen@company.com',
    phone: '0912345678',
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    requestUpdates: true,
    newComments: true,
    dueDateReminders: true,
  });

  const handleSaveProfile = () => {
    toast({
      title: 'Đã lưu thông tin',
      description: 'Thông tin cá nhân đã được cập nhật',
    });
  };

  const handleSaveNotifications = () => {
    toast({
      title: 'Đã lưu cài đặt',
      description: 'Cài đặt thông báo đã được cập nhật',
    });
  };

  return (
    <MainLayout 
      title="Cài đặt" 
      subtitle="Quản lý tài khoản và tùy chỉnh hệ thống"
    >
      <div className="max-w-3xl space-y-6">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle>Thông tin cá nhân</CardTitle>
                <CardDescription>Cập nhật thông tin tài khoản của bạn</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Họ và tên</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Số điện thoại</Label>
              <Input
                id="phone"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="max-w-xs"
              />
            </div>
            <div className="pt-4">
              <Button onClick={handleSaveProfile}>Lưu thông tin</Button>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Bell className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle>Thông báo</CardTitle>
                <CardDescription>Quản lý cách bạn nhận thông báo</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Thông báo qua email</Label>
                  <p className="text-sm text-muted-foreground">Nhận email khi có cập nhật quan trọng</p>
                </div>
                <Switch
                  checked={notifications.emailNotifications}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, emailNotifications: checked })}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <Label>Thông báo đẩy</Label>
                  <p className="text-sm text-muted-foreground">Nhận thông báo trên trình duyệt</p>
                </div>
                <Switch
                  checked={notifications.pushNotifications}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, pushNotifications: checked })}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <Label>Cập nhật yêu cầu</Label>
                  <p className="text-sm text-muted-foreground">Thông báo khi yêu cầu thay đổi trạng thái</p>
                </div>
                <Switch
                  checked={notifications.requestUpdates}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, requestUpdates: checked })}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <Label>Comment mới</Label>
                  <p className="text-sm text-muted-foreground">Thông báo khi có comment mới</p>
                </div>
                <Switch
                  checked={notifications.newComments}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, newComments: checked })}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <Label>Nhắc nhở deadline</Label>
                  <p className="text-sm text-muted-foreground">Nhắc nhở khi sắp đến hạn xử lý</p>
                </div>
                <Switch
                  checked={notifications.dueDateReminders}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, dueDateReminders: checked })}
                />
              </div>
            </div>
            <div className="pt-4">
              <Button onClick={handleSaveNotifications}>Lưu cài đặt</Button>
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle>Bảo mật</CardTitle>
                <CardDescription>Quản lý mật khẩu và bảo mật tài khoản</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="current-password">Mật khẩu hiện tại</Label>
              <Input id="current-password" type="password" className="max-w-sm" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">Mật khẩu mới</Label>
              <Input id="new-password" type="password" className="max-w-sm" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Xác nhận mật khẩu mới</Label>
              <Input id="confirm-password" type="password" className="max-w-sm" />
            </div>
            <div className="pt-4">
              <Button>Đổi mật khẩu</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default Settings;
