'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Card, CardHeader, CardTitle, CardContent, Input, Switch, Button } from '@/components/ui';
import { useToast } from '@/components/ui/toast';

export default function AdminSettingsPage() {
  const t = useTranslations();
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    platformName: 'CodeLearn',
    allowRegistration: true,
    maintenanceMode: false,
    maxUploadSize: '50',
    defaultLanguage: 'ko',
  });

  const handleSave = () => {
    toast('설정이 저장되었습니다', 'success');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t('admin.systemSettings')}</h1>
        <p className="mt-1 text-muted-foreground">시스템 설정을 관리하세요</p>
      </div>

      <div className="mx-auto max-w-2xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>일반 설정</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label={t('admin.platformName')}
              value={settings.platformName}
              onChange={(e) => setSettings({ ...settings, platformName: e.target.value })}
            />
            <Input
              label="최대 업로드 크기 (MB)"
              type="number"
              value={settings.maxUploadSize}
              onChange={(e) => setSettings({ ...settings, maxUploadSize: e.target.value })}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>기능 설정</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Switch
              checked={settings.allowRegistration}
              onCheckedChange={(checked) => setSettings({ ...settings, allowRegistration: checked })}
              label={t('admin.allowRegistration')}
            />
            <Switch
              checked={settings.maintenanceMode}
              onCheckedChange={(checked) => setSettings({ ...settings, maintenanceMode: checked })}
              label={t('admin.maintenanceMode')}
            />
          </CardContent>
        </Card>

        <Button onClick={handleSave} className="w-full">{t('common.save')}</Button>
      </div>
    </div>
  );
}
