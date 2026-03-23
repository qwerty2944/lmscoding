import { NextResponse, type NextRequest } from 'next/server';
import { db } from '@/mocks/db';
import type { PlatformAnalytics, CourseAnalytics } from '@/types';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const type = searchParams.get('type') || 'platform';
  const courseId = searchParams.get('courseId');

  if (type === 'course' && courseId) {
    const courseEnrollments = db.enrollments.filter((e) => e.courseId === courseId);
    const completed = courseEnrollments.filter((e) => e.progress.completedAt);

    const analytics: CourseAnalytics = {
      courseId,
      totalEnrollments: courseEnrollments.length,
      activeStudents: courseEnrollments.filter(
        (e) => !e.progress.completedAt && e.progress.progressPercent > 0
      ).length,
      completionRate: courseEnrollments.length > 0
        ? Math.round((completed.length / courseEnrollments.length) * 100)
        : 0,
      averageRating: db.courses.find((c) => c.id === courseId)?.rating || 0,
      averageProgress: courseEnrollments.length > 0
        ? Math.round(
            courseEnrollments.reduce((sum, e) => sum + e.progress.progressPercent, 0) /
              courseEnrollments.length
          )
        : 0,
      revenueTotal: courseEnrollments.length * (db.courses.find((c) => c.id === courseId)?.price || 0),
      enrollmentTrend: generateTrend(30),
      completionTrend: generateTrend(30, 5),
    };

    return NextResponse.json({ data: analytics });
  }

  // Platform analytics
  const platformAnalytics: PlatformAnalytics = {
    totalUsers: db.users.length,
    totalCourses: db.courses.filter((c) => c.status === 'published').length,
    totalEnrollments: db.enrollments.length,
    totalCertificates: db.certificates.length,
    activeUsers: db.users.filter((u) => u.role === 'student').length,
    revenue: db.enrollments.reduce((sum, e) => {
      const course = db.courses.find((c) => c.id === e.courseId);
      return sum + (course?.price || 0);
    }, 0),
    userGrowth: generateTrend(30, 3),
    courseDistribution: getCourseDistribution(),
    recentEnrollments: db.enrollments.slice(-5).map((e) => ({
      ...e,
      course: db.courses.find((c) => c.id === e.courseId),
    })),
  };

  return NextResponse.json({ data: platformAnalytics });
}

function generateTrend(days: number, baseCount = 2) {
  const trend = [];
  const now = new Date();
  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    trend.push({
      date: date.toISOString().split('T')[0],
      count: Math.floor(Math.random() * 10) + baseCount,
    });
  }
  return trend;
}

function getCourseDistribution() {
  const cats: Record<string, number> = {};
  db.courses
    .filter((c) => c.status === 'published')
    .forEach((c) => {
      cats[c.category] = (cats[c.category] || 0) + 1;
    });
  return Object.entries(cats).map(([category, count]) => ({ category, count }));
}
