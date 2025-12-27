import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { Button } from '../components/common/button';
import { Input } from '../components/common/input';
import { Textarea } from '../components/common/textarea';
import { Label } from '../components/common/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/common/select';
import { useRequestContext } from '../context/RequestContext';
import { useToast } from '../hooks/use-toast';
import { Bug, HelpCircle, Lightbulb, Rocket } from 'lucide-react';
import type { Priority, WorkRequest, RequestType } from '../types/request';

const typeOptions = [
  { value: 'bug', label: 'Bug / Lỗi', icon: Bug, description: 'Báo cáo lỗi hệ thống' },
  { value: 'support', label: 'Hỗ trợ', icon: HelpCircle, description: 'Yêu cầu hỗ trợ kỹ thuật' },
  { value: 'improvement', label: 'Cải tiến', icon: Lightbulb, description: 'Đề xuất cải tiến tính năng' },
  { value: 'deployment', label: 'Triển khai', icon: Rocket, description: 'Yêu cầu triển khai mới' },
];

const priorityOptions = [
  { value: 'low', label: 'Thấp', color: 'bg-muted' },
  { value: 'medium', label: 'Trung bình', color: 'bg-status-in-progress/20' },
  { value: 'high', label: 'Cao', color: 'bg-status-waiting/20' },
  { value: 'urgent', label: 'Khẩn cấp', color: 'bg-destructive/20' },
];

const NewRequest = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { departments, addRequest } = useRequestContext();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: '' as RequestType | '',
    priority: 'medium' as Priority,
    department: '',
    dueDate: '',
  });

  const selectedDepartment = useMemo(() => {
    return departments.find(d => d.id === formData.department);
  }, [formData.department, departments]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.type || !formData.department) {
      toast({
        title: 'Vui lòng điền đầy đủ thông tin',
        description: 'Tiêu đề, loại yêu cầu và phòng ban là bắt buộc',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    const newRequest: WorkRequest = {
      id: `REQ-${String(Date.now()).slice(-6)}`,
      title: formData.title,
      description: formData.description,
      type: formData.type as RequestType,
      status: 'received',
      priority: formData.priority,
      requester: {
        id: '1',
        name: 'Nguyễn Văn An',
        email: 'an.nguyen@company.com',
        department: departments[0],
      },
      assignedDepartment: selectedDepartment!,
      comments: [],
      attachments: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined,
    };

    addRequest(newRequest);

    toast({
      title: 'Tạo yêu cầu thành công!',
      description: 'Yêu cầu của bạn đã được gửi đến phòng ban xử lý',
    });

    navigate('/requests');
  };

  return (
    <MainLayout
      title="Tạo yêu cầu mới"
      subtitle="Điền thông tin yêu cầu của bạn"
    >
      <form onSubmit={handleSubmit} className="max-w-3xl space-y-8">
        {/* Request Type */}
        <div className="space-y-4">
          <Label className="text-base font-semibold">Loại yêu cầu *</Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {typeOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, type: option.value as RequestType })}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 ${formData.type === option.value
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50 hover:bg-accent'
                    }`}
                >
                  <Icon className={`h-6 w-6 ${formData.type === option.value ? 'text-primary' : 'text-muted-foreground'}`} />
                  <span className={`text-sm font-medium ${formData.type === option.value ? 'text-primary' : 'text-foreground'}`}>
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title" className="text-base font-semibold">Tiêu đề *</Label>
          <Input
            id="title"
            placeholder="Mô tả ngắn gọn vấn đề của bạn"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="h-12"
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description" className="text-base font-semibold">Mô tả chi tiết</Label>
          <Textarea
            id="description"
            placeholder="Mô tả chi tiết vấn đề, các bước tái hiện lỗi (nếu có), kết quả mong muốn..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="min-h-[150px] resize-none"
          />
        </div>

        {/* Department & Priority */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-base font-semibold">Phòng ban xử lý *</Label>
            <Select
              value={formData.department}
              onValueChange={(value) => setFormData({ ...formData, department: value })}
            >
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Chọn phòng ban" />
              </SelectTrigger>
              <SelectContent>
                {departments.map((dept) => (
                  <SelectItem key={dept.id} value={dept.id}>
                    {dept.name} ({dept.code})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-base font-semibold">Độ ưu tiên</Label>
            <Select
              value={formData.priority}
              onValueChange={(value) => setFormData({ ...formData, priority: value as Priority })}
            >
              <SelectTrigger className="h-12">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {priorityOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${option.color}`} />
                      {option.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Due Date */}
        <div className="space-y-2">
          <Label htmlFor="dueDate" className="text-base font-semibold">Ngày cần hoàn thành</Label>
          <Input
            id="dueDate"
            type="date"
            value={formData.dueDate}
            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
            className="h-12 w-full md:w-auto"
          />
        </div>

        {/* Attachments */}
        {/* <div className="space-y-2">
          <Label className="text-base font-semibold">Tệp đính kèm</Label>
          <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              Kéo thả file hoặc <span className="text-primary font-medium">click để chọn</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              PNG, JPG, PDF, DOC lên đến 10MB
            </p>
          </div>
        </div> */}

        {/* Actions */}
        <div className="flex items-center gap-4 pt-4 border-t border-border">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="min-w-[150px]"
          >
            {isSubmitting ? 'Đang gửi...' : 'Gửi yêu cầu'}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => navigate('/requests')}
          >
            Hủy
          </Button>
        </div>
      </form>
    </MainLayout>
  );
};

export default NewRequest;
