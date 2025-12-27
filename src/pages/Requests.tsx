import { useState, useMemo } from 'react';
import { useRequestContext } from '../context/RequestContext';
import { Link } from 'react-router-dom';
import { PlusCircle } from 'lucide-react';
import { MainLayout } from '../components/layout/MainLayout';
import { Button } from '../components/common/button';
import { PaginationControl } from '../components/common/pagination-control';
import type { Priority, RequestStatus, RequestType } from '../types/request';
import { RequestFilters } from '../components/requests/RequestFilters';
import { RequestCard } from '../components/requests/RequestCard';
import { useTranslation } from 'react-i18next';

const ITEMS_PER_PAGE = 5;

const Requests = () => {
  const { requests } = useRequestContext();
  const [status, setStatus] = useState<RequestStatus | 'all'>('all');
  const [type, setType] = useState<RequestType | 'all'>('all');
  const [priority, setPriority] = useState<Priority | 'all'>('all');
  const [department, setDepartment] = useState<string | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const { t } = useTranslation();

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      if (status !== 'all' && request.status !== status) return false;
      if (type !== 'all' && request.type !== type) return false;
      if (priority !== 'all' && request.priority !== priority) return false;
      if (department !== 'all' && request.assignedDepartment.id !== department) return false;
      return true;
    });
  }, [requests, status, type, priority, department]);

  const totalPages = Math.ceil(filteredRequests.length / ITEMS_PER_PAGE);
  const paginatedRequests = filteredRequests.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const clearFilters = () => {
    setStatus('all');
    setType('all');
    setPriority('all');
    setDepartment('all');
    setCurrentPage(1);
  };

  // Reset to page 1 when filters change
  const handleFilterChange = (setter: (value: any) => void) => (value: any) => {
    setter(value);
    setCurrentPage(1);
  };

  return (
    <MainLayout
      title={t("sidebar.allRequests")}
      subtitle={`${filteredRequests.length} ${t("sidebar.allRequests")}`}
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <RequestFilters
            status={status}
            type={type}
            priority={priority}
            department={department}
            onStatusChange={handleFilterChange(setStatus)}
            onTypeChange={handleFilterChange(setType)}
            onPriorityChange={handleFilterChange(setPriority)}
            onDepartmentChange={handleFilterChange(setDepartment)}
            onClearFilters={clearFilters}
          />

          <Button asChild>
            <Link to="/requests/new" className="gap-2">
              <PlusCircle className="h-4 w-4" />
              {t("sidebar.createRequest")}
            </Link>
          </Button>
        </div>

        <div className="grid gap-4">
          {paginatedRequests.length > 0 ? (
            paginatedRequests.map((request, index) => (
              <div key={request.id} style={{ animationDelay: `${index * 50}ms` }}>
                <RequestCard request={request} />
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-muted p-4 mb-4">
                <PlusCircle className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">
                {t("sidebar.noRequests")}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {t("sidebar.tryAgain")}
              </p>
              <Button asChild>
                <Link to="/requests/new">{t("sidebar.createRequest")}</Link>
              </Button>
            </div>
          )}
        </div>

        <PaginationControl
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          itemsPerPage={ITEMS_PER_PAGE}
          totalItems={filteredRequests.length}
        />
      </div>
    </MainLayout>
  );
};

export default Requests;
