'use client';

import { useTranslations } from 'next-intl';
import { useCertificates } from '@/features/use-certificates';
import { Card, CardContent, PageSpinner, EmptyState, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Badge, Avatar } from '@/components/ui';
import { Award } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function AdminCertificatesPage() {
  const t = useTranslations();
  const { data, isLoading } = useCertificates();

  if (isLoading) return <PageSpinner />;

  const certificates = data?.data || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">수료증 관리</h1>
        <p className="mt-1 text-muted-foreground">발급된 수료증을 확인하세요</p>
      </div>

      {certificates.length > 0 ? (
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>수강생</TableHead>
                  <TableHead>강좌</TableHead>
                  <TableHead>수료번호</TableHead>
                  <TableHead>발급일</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {certificates.map((cert) => (
                  <TableRow key={cert.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar name={cert.user?.name || '사용자'} size="sm" />
                        <span className="font-medium">{cert.user?.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{cert.course?.title}</TableCell>
                    <TableCell><code className="text-xs">{cert.certificateNumber}</code></TableCell>
                    <TableCell className="text-sm text-muted-foreground">{formatDate(cert.issueDate)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : (
        <EmptyState icon={<Award className="h-12 w-12" />} title="발급된 수료증이 없습니다" />
      )}
    </div>
  );
}
