'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui';
import { Code, BookOpen, Award, Users, ArrowRight, Play } from 'lucide-react';

export default function LandingPage() {
  const t = useTranslations();

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Code className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold text-foreground">{t('common.appName')}</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost">{t('auth.login')}</Button>
            </Link>
            <Link href="/register">
              <Button>{t('auth.register')}</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            코딩 교육의 새로운 기준 가나다라마바사 
            <span className="block text-primary">CodeLearn</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            실전 코딩 교육을 위한 올인원 학습 플랫폼. 동영상 강의, 코드 에디터, 퀴즈, 수료증까지 한 곳에서 경험하세요.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg" className="gap-2">
                무료로 시작하기 <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="gap-2">
                <Play className="h-4 w-4" /> 데모 체험
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold text-foreground">주요 기능</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            효과적인 코딩 교육을 위한 모든 도구를 제공합니다
          </p>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: BookOpen,
                title: '체계적 커리큘럼',
                desc: '모듈별 강의 구성과 단계별 학습 경로로 효율적인 학습',
              },
              {
                icon: Code,
                title: '실시간 코드 에디터',
                desc: 'Monaco 기반 브라우저 코드 에디터로 즉시 실습',
              },
              {
                icon: Award,
                title: '수료증 발급',
                desc: '과정 완료 시 공식 수료증 자동 발급',
              },
              {
                icon: Users,
                title: '학습 분석',
                desc: '진도율, 퀴즈 성적, 학습 패턴 분석 대시보드',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold text-white">지금 바로 시작하세요</h2>
          <p className="mt-4 text-lg text-white/80">
            3가지 역할(학생, 강사, 관리자)로 플랫폼의 모든 기능을 체험해보세요
          </p>
          <Link href="/register">
            <Button variant="secondary" size="lg" className="mt-8">
              무료 회원가입
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 CodeLearn. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
