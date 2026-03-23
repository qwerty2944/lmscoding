'use client';

import { useTranslations } from 'next-intl';
import { useCertificates } from '@/features/use-certificates';
import { Card, CardContent, Badge, PageSpinner, EmptyState } from '@/components/ui';
import { Award, Download, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { Button } from '@/components/ui';

export default function CertificatesPage() {
  const t = useTranslations();
  const { data, isLoading } = useCertificates();

  if (isLoading) return <PageSpinner />;

  const certificates = data?.data || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t('certificate.title')}</h1>
        <p className="mt-1 text-muted-foreground">취득한 수료증을 확인하세요</p>
      </div>

      {certificates.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert) => (
            <Card key={cert.id} className="overflow-hidden">
              <div className="bg-gradient-to-r from-primary to-primary/80 p-6 text-white">
                <Award className="h-10 w-10 opacity-80" />
                <h3 className="mt-3 text-lg font-bold">{cert.course?.title}</h3>
              </div>
              <CardContent className="p-4">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">{t('certificate.number')}</span>
                    <span className="font-mono text-xs">{cert.certificateNumber}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">{t('certificate.issued')}</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(cert.issueDate)}
                    </span>
                  </div>
                </div>
                <Button variant="outline" className="mt-4 w-full" size="sm">
                  <Download className="h-4 w-4" /> {t('certificate.download')}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Award className="h-12 w-12" />}
          title={t('certificate.noCertificates')}
          description="강좌를 완료하면 수료증이 발급됩니다"
        />
      )}
    </div>
  );
}
