'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useUsers, useDeleteUser, useUpdateUser } from '@/features/use-users';
import {
  Card, CardContent, Button, SearchInput, Select, Avatar, Badge, PageSpinner,
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
  Pagination, ConfirmDialog,
  Dropdown, DropdownItem, DropdownSeparator,
} from '@/components/ui';
import { MoreHorizontal, Trash2, Shield, UserCheck } from 'lucide-react';
import { formatDate } from '@/lib/utils';

const roleColors = { student: 'default' as const, instructor: 'warning' as const, admin: 'danger' as const };
const roleLabels = { student: '학생', instructor: '강사', admin: '관리자' };

export default function AdminUsersPage() {
  const t = useTranslations();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const { data, isLoading } = useUsers({ search: search || undefined, role: roleFilter !== 'all' ? roleFilter : undefined, page, pageSize: 10 });
  const deleteUser = useDeleteUser();
  const updateUser = useUpdateUser();

  const handleDelete = () => {
    if (deleteTarget) {
      deleteUser.mutate(deleteTarget, { onSuccess: () => setDeleteTarget(null) });
    }
  };

  if (isLoading) return <PageSpinner />;

  const users = data?.data || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t('admin.userManagement')}</h1>
        <p className="mt-1 text-muted-foreground">사용자를 조회하고 관리하세요</p>
      </div>

      <div className="flex gap-3">
        <SearchInput
          className="flex-1"
          placeholder="이름 또는 이메일 검색..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          onClear={() => setSearch('')}
        />
        <Select
          value={roleFilter}
          onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
          options={[
            { value: 'all', label: '전체 역할' },
            { value: 'student', label: '학생' },
            { value: 'instructor', label: '강사' },
            { value: 'admin', label: '관리자' },
          ]}
          className="w-36"
        />
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>사용자</TableHead>
                <TableHead>역할</TableHead>
                <TableHead>가입일</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} size="sm" />
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={roleColors[user.role]}>{roleLabels[user.role]}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{formatDate(user.createdAt)}</TableCell>
                  <TableCell>
                    <Dropdown
                      trigger={
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      }
                    >
                      <DropdownItem onClick={() => updateUser.mutate({ id: user.id, role: 'instructor' })}>
                        <Shield className="h-4 w-4" /> 강사로 변경
                      </DropdownItem>
                      <DropdownItem onClick={() => updateUser.mutate({ id: user.id, role: 'student' })}>
                        <UserCheck className="h-4 w-4" /> 학생으로 변경
                      </DropdownItem>
                      <DropdownSeparator />
                      <DropdownItem destructive onClick={() => setDeleteTarget(user.id)}>
                        <Trash2 className="h-4 w-4" /> 삭제
                      </DropdownItem>
                    </Dropdown>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {data && data.totalPages > 1 && (
        <div className="flex justify-center">
          <Pagination page={page} totalPages={data.totalPages} onPageChange={setPage} />
        </div>
      )}

      <ConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="사용자 삭제"
        description="이 사용자를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다."
        variant="danger"
        confirmText="삭제"
        isLoading={deleteUser.isPending}
      />
    </div>
  );
}
