import { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { Button } from '../components/common/button';
import { Input } from '../components/common/input';
import { Label } from '../components/common/label';
import { Card, CardHeader, CardTitle } from '../components/common/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '../components/common/dialog';
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogCancel, AlertDialogAction } from '../components/common/alert-dialog';
import { useRequestContext } from '../context/RequestContext';
import { useToast } from '../hooks/use-toast';
import { PlusCircle, Trash2, Building2 } from 'lucide-react';
import { PaginationControl } from '../components/common/pagination-control';
import { useTranslation } from 'react-i18next';

const ITEMS_PER_PAGE = 6;

const Departments = () => {
  const { departments, addDepartment, deleteDepartment } = useRequestContext();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', code: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const { t } = useTranslation();

  const totalPages = Math.ceil(departments.length / ITEMS_PER_PAGE);
  const paginatedDepartments = departments.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.code) {
      toast({
        title: 'Vui lòng điền đầy đủ thông tin',
        variant: 'destructive',
      });
      return;
    }

    const newDepartment = {
      id: `dept-${Date.now()}`,
      name: formData.name,
      code: formData.code.toUpperCase(),
    };

    addDepartment(newDepartment);

    toast({
      title: 'Tạo phòng ban thành công!',
      description: `Phòng ban ${formData.name} đã được thêm`,
    });

    setFormData({ name: '', code: '' });
    setIsDialogOpen(false);
  };

  const handleDelete = (id: string, name: string) => {
    deleteDepartment(id);
    toast({
      title: 'Đã xóa phòng ban',
      description: `Phòng ban ${name} đã được xóa`,
    });

    if (paginatedDepartments.length === 1 && currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <MainLayout
      title="Quản lý phòng ban"
      subtitle={`${departments.length} phòng ban`}
    >
      <div className="space-y-6">
        <div className="flex justify-end">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <PlusCircle className="h-4 w-4" />
                {t("sidebar.createDepartment")}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("sidebar.createDepartment")}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{t("sidebar.departmentName")} *</Label>
                  <Input
                    id="name"
                    placeholder="Ví dụ: Công nghệ thông tin"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="code">{t("sidebar.departmentCode")} *</Label>
                  <Input
                    id="code"
                    placeholder="Ví dụ: IT"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    className="uppercase"
                    maxLength={10}
                  />
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    {t("sidebar.cancel")}
                  </Button>
                  <Button type="submit">{t("sidebar.createDepartment")}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {paginatedDepartments.map((dept) => (
            <Card key={dept.id} className="group hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{dept.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{dept.code}</p>
                  </div>
                </div>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>{t("sidebar.deleteDepartment")}</AlertDialogTitle>
                      <AlertDialogDescription>
                        {t("sidebar.deleteDepartmentDescription")}
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>{t("sidebar.cancel")}</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleDelete(dept.id, dept.name)}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      >
                        {t("sidebar.delete")}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardHeader>
            </Card>
          ))}
        </div>

        {departments.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-muted p-4 mb-4">
              <Building2 className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-1">
              {t("sidebar.noDepartments")}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              {t("sidebar.noDepartmentsDescription")}
            </p>
          </div>
        )}

        <PaginationControl
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={ITEMS_PER_PAGE}
          totalItems={departments.length}
        />
      </div>
    </MainLayout>
  );
};

export default Departments;
