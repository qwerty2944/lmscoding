import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('올바른 이메일 주소를 입력하세요'),
  password: z.string().min(1, '비밀번호를 입력하세요'),
});

export const registerSchema = z.object({
  name: z.string().min(2, '이름은 2자 이상이어야 합니다'),
  email: z.string().email('올바른 이메일 주소를 입력하세요'),
  password: z.string().min(6, '비밀번호는 6자 이상이어야 합니다'),
  confirmPassword: z.string(),
  role: z.enum(['student', 'instructor', 'admin']),
}).refine((data) => data.password === data.confirmPassword, {
  message: '비밀번호가 일치하지 않습니다',
  path: ['confirmPassword'],
});

export const courseSchema = z.object({
  title: z.string().min(2, '강좌명은 2자 이상이어야 합니다'),
  description: z.string().min(10, '설명은 10자 이상이어야 합니다'),
  shortDescription: z.string().min(5, '짧은 설명은 5자 이상이어야 합니다'),
  category: z.string().min(1, '카테고리를 선택하세요'),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  price: z.number().min(0, '가격은 0 이상이어야 합니다'),
  tags: z.string().optional(),
});

export const announcementSchema = z.object({
  title: z.string().min(2, '제목은 2자 이상이어야 합니다'),
  content: z.string().min(5, '내용은 5자 이상이어야 합니다'),
  priority: z.enum(['low', 'normal', 'high', 'urgent']),
  courseId: z.string().optional(),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type CourseFormData = z.infer<typeof courseSchema>;
export type AnnouncementFormData = z.infer<typeof announcementSchema>;
