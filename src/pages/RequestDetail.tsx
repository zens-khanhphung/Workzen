import { useParams, Link } from 'react-router-dom';

import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/common/select';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MessageSquare, 
  Paperclip, 
  Send,
  Building2
} from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { useState } from 'react';
import type { RequestStatus } from '../types/request';
import { Button } from '../components/common/button';
import { mockRequests, users } from '../data/mockData';
import { Textarea } from '../components/common/textarea';
import { PriorityBadge } from '../components/requests/PriorityBadge';
import { MainLayout } from '../components/layout/MainLayout';
import { StatusBadge } from '../components/requests/StatusBadge';
import { TypeBadge } from '../components/requests/TypeBadge';

const RequestDetail = () => {
  const { id } = useParams();
  const request = mockRequests.find(r => r.id === id);
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState<RequestStatus>(request?.status || 'received');

  if (!request) {
    return (
      <MainLayout title="Không tìm thấy" subtitle="">
        <div className="flex flex-col items-center justify-center py-16">
          <h2 className="text-xl font-semibold text-foreground mb-2">Yêu cầu không tồn tại</h2>
          <p className="text-muted-foreground mb-4">Yêu cầu này có thể đã bị xóa hoặc không tồn tại</p>
          <Button asChild>
            <Link to="/requests">Quay lại danh sách</Link>
          </Button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout 
      title={request.id} 
      subtitle={request.title}
    >
      <div className="space-y-6">
        {/* Back button & Actions */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" asChild className="gap-2">
            <Link to="/requests">
              <ArrowLeft className="h-4 w-4" />
              Quay lại
            </Link>
          </Button>

          <div className="flex items-center gap-3">
            <Select value={status} onValueChange={(v) => setStatus(v as RequestStatus)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="received">Đã tiếp nhận</SelectItem>
                <SelectItem value="in-progress">Đang xử lý</SelectItem>
                <SelectItem value="waiting">Chờ phản hồi</SelectItem>
                <SelectItem value="completed">Hoàn thành</SelectItem>
              </SelectContent>
            </Select>
            <Button>Cập nhật</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Request Info */}
            <div className="rounded-xl border border-border bg-card p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <TypeBadge type={request.type} />
                <PriorityBadge priority={request.priority} />
                <StatusBadge status={status} />
              </div>

              <h1 className="text-2xl font-bold text-foreground">
                {request.title}
              </h1>

              <p className="text-muted-foreground leading-relaxed">
                {request.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-border text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>Tạo {format(request.createdAt, 'dd/MM/yyyy HH:mm', { locale: vi })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>Cập nhật {formatDistanceToNow(request.updatedAt, { addSuffix: true, locale: vi })}</span>
                </div>
              </div>
            </div>

            {/* Comments */}
            <div className="rounded-xl border border-border bg-card">
              <div className="p-5 border-b border-border">
                <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Trao đổi ({request.comments.length})
                </h3>
              </div>

              <div className="divide-y divide-border">
                {request.comments.length > 0 ? (
                  request.comments.map((comment) => (
                    <div key={comment.id} className="p-5">
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary shrink-0">
                          {comment.author.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-foreground">{comment.author.name}</span>
                            <span className="text-xs text-muted-foreground">
                              {formatDistanceToNow(comment.createdAt, { addSuffix: true, locale: vi })}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {comment.content}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-muted-foreground">
                    Chưa có trao đổi nào
                  </div>
                )}
              </div>

              {/* Add comment */}
              <div className="p-5 border-t border-border">
                <div className="flex gap-3">
                  <Textarea
                    placeholder="Viết bình luận..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="resize-none min-h-[80px]"
                  />
                </div>
                <div className="flex items-center justify-between mt-3">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <Paperclip className="h-4 w-4" />
                    Đính kèm
                  </Button>
                  <Button size="sm" className="gap-2">
                    <Send className="h-4 w-4" />
                    Gửi
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Assignee */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Thông tin xử lý</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Người phụ trách</p>
                  {request.assignee ? (
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                        {request.assignee.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{request.assignee.name}</p>
                        <p className="text-xs text-muted-foreground">{request.assignee.department.name}</p>
                      </div>
                    </div>
                  ) : (
                    <Select>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Chọn người phụ trách" />
                      </SelectTrigger>
                      <SelectContent>
                        {users.map((user) => (
                          <SelectItem key={user.id} value={user.id}>
                            {user.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>

                <div>
                  <p className="text-xs text-muted-foreground mb-2">Phòng ban xử lý</p>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      {request.assignedDepartment.name}
                    </span>
                  </div>
                </div>

                {request.dueDate && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-2">Hạn hoàn thành</p>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium text-foreground">
                        {format(request.dueDate, 'dd/MM/yyyy HH:mm', { locale: vi })}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Requester */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Người tạo yêu cầu</h3>
              
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-sm font-medium text-foreground">
                  {request.requester.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <p className="font-medium text-foreground">{request.requester.name}</p>
                  <p className="text-sm text-muted-foreground">{request.requester.department.name}</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground mb-1">Email</p>
                <p className="text-sm text-foreground">{request.requester.email}</p>
              </div>
            </div>

            {/* Activity */}
            <div className="rounded-xl border border-border bg-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-4">Lịch sử hoạt động</h3>
              
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-status-received mt-1.5" />
                  <div>
                    <p className="text-sm text-foreground">Yêu cầu được tạo</p>
                    <p className="text-xs text-muted-foreground">
                      {format(request.createdAt, 'dd/MM/yyyy HH:mm')}
                    </p>
                  </div>
                </div>
                {request.assignee && (
                  <div className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-status-in-progress mt-1.5" />
                    <div>
                      <p className="text-sm text-foreground">Được gán cho {request.assignee.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {format(request.updatedAt, 'dd/MM/yyyy HH:mm')}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default RequestDetail;
