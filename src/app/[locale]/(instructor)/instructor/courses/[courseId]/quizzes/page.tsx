'use client';

import { use, useState } from 'react';
import { useCourseQuizzes, useCreateQuiz } from '@/features/use-courses';
import {
  Card, CardHeader, CardTitle, CardContent, Button, Input, Textarea, Select,
  PageSpinner, Dialog, DialogHeader, DialogTitle, DialogFooter, Badge, EmptyState,
} from '@/components/ui';
import { Plus, FileQuestion, Clock, Award, Trash2 } from 'lucide-react';
import type { QuizOption } from '@/types';

interface QuestionForm {
  text: string;
  type: 'multiple-choice' | 'true-false';
  explanation: string;
  options: { text: string; isCorrect: boolean }[];
  points: number;
}

export default function QuizzesPage({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = use(params);
  const { data, isLoading } = useCourseQuizzes(courseId);
  const createQuiz = useCreateQuiz(courseId);
  const [showDialog, setShowDialog] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [timeLimit, setTimeLimit] = useState('15');
  const [passingScore, setPassingScore] = useState('70');
  const [questions, setQuestions] = useState<QuestionForm[]>([]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      { text: '', type: 'multiple-choice', explanation: '', options: [
        { text: '', isCorrect: false },
        { text: '', isCorrect: false },
        { text: '', isCorrect: false },
        { text: '', isCorrect: false },
      ], points: 10 },
    ]);
  };

  const updateQuestion = (idx: number, updates: Partial<QuestionForm>) => {
    setQuestions(questions.map((q, i) => i === idx ? { ...q, ...updates } : q));
  };

  const updateOption = (qIdx: number, oIdx: number, updates: Partial<{ text: string; isCorrect: boolean }>) => {
    setQuestions(questions.map((q, qi) => {
      if (qi !== qIdx) return q;
      return {
        ...q,
        options: q.options.map((o, oi) => oi === oIdx ? { ...o, ...updates } : q.type === 'multiple-choice' && updates.isCorrect ? { ...o, isCorrect: false } : o),
      };
    }));
  };

  const handleCreate = () => {
    createQuiz.mutate(
      { title, description, timeLimit: parseInt(timeLimit), passingScore: parseInt(passingScore), questions: questions as [] },
      { onSuccess: () => { setShowDialog(false); setTitle(''); setDescription(''); setQuestions([]); } }
    );
  };

  if (isLoading) return <PageSpinner />;

  const quizzes = data?.data || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">퀴즈 관리</h1>
        <Button onClick={() => { setShowDialog(true); addQuestion(); }}>
          <Plus className="h-4 w-4" /> 퀴즈 만들기
        </Button>
      </div>

      {quizzes.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {quizzes.map((quiz) => (
            <Card key={quiz.id}>
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FileQuestion className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{quiz.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{quiz.description}</p>
                    <div className="mt-3 flex gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><FileQuestion className="h-3 w-3" /> {quiz.questions.length}문제</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {quiz.timeLimit > 0 ? `${quiz.timeLimit}분` : '무제한'}</span>
                      <span className="flex items-center gap-1"><Award className="h-3 w-3" /> {quiz.passingScore}% 합격</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<FileQuestion className="h-12 w-12" />}
          title="아직 퀴즈가 없습니다"
          action={<Button onClick={() => { setShowDialog(true); addQuestion(); }}>퀴즈 만들기</Button>}
        />
      )}

      {/* Create Quiz Dialog */}
      <Dialog open={showDialog} onClose={() => setShowDialog(false)} className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>새 퀴즈 만들기</DialogTitle>
        </DialogHeader>
        <div className="max-h-[60vh] space-y-4 overflow-y-auto">
          <Input label="퀴즈 제목" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="예: JavaScript 기초 테스트" />
          <Textarea label="설명" value={description} onChange={(e) => setDescription(e.target.value)} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="제한 시간 (분)" type="number" value={timeLimit} onChange={(e) => setTimeLimit(e.target.value)} />
            <Input label="합격 기준 (%)" type="number" value={passingScore} onChange={(e) => setPassingScore(e.target.value)} />
          </div>

          <div className="border-t border-border pt-4">
            <h4 className="mb-3 font-semibold">문제 목록</h4>
            {questions.map((q, qIdx) => (
              <div key={qIdx} className="mb-4 rounded-lg border border-border p-4">
                <div className="flex items-center justify-between">
                  <Badge>문제 {qIdx + 1}</Badge>
                  <Button variant="ghost" size="sm" onClick={() => setQuestions(questions.filter((_, i) => i !== qIdx))}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <Input className="mt-2" placeholder="문제를 입력하세요" value={q.text} onChange={(e) => updateQuestion(qIdx, { text: e.target.value })} />
                <div className="mt-2 space-y-1">
                  {q.options.map((o, oIdx) => (
                    <div key={oIdx} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name={`q-${qIdx}-correct`}
                        checked={o.isCorrect}
                        onChange={() => updateOption(qIdx, oIdx, { isCorrect: true })}
                      />
                      <Input
                        className="flex-1"
                        placeholder={`선택지 ${oIdx + 1}`}
                        value={o.text}
                        onChange={(e) => updateOption(qIdx, oIdx, { text: e.target.value })}
                      />
                    </div>
                  ))}
                </div>
                <Input className="mt-2" placeholder="해설" value={q.explanation} onChange={(e) => updateQuestion(qIdx, { explanation: e.target.value })} />
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={addQuestion}><Plus className="h-4 w-4" /> 문제 추가</Button>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setShowDialog(false)}>취소</Button>
          <Button onClick={handleCreate} isLoading={createQuiz.isPending} disabled={!title || questions.length === 0}>만들기</Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
