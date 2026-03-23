'use client';

import { useTranslations } from 'next-intl';
import { useEditorStore } from '@/stores/editor-store';
import { Select } from '@/components/ui';
import dynamic from 'next/dynamic';

const CodeEditor = dynamic(
  () => import('@/components/code-editor/code-editor').then(m => ({ default: m.CodeEditor })),
  { ssr: false }
);

const defaultCodes: Record<string, string> = {
  javascript: `// JavaScript 코드를 작성하세요
function greet(name) {
  return \`안녕하세요, \${name}님!\`;
}

console.log(greet("코드런"));

// 배열 메서드 예제
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log("원본:", numbers);
console.log("두 배:", doubled);
`,
  typescript: `// TypeScript 코드를 작성하세요
interface User {
  name: string;
  age: number;
}

function greetUser(user: User): string {
  return \`\${user.name}님 (\${user.age}세), 환영합니다!\`;
}

const user: User = { name: "홍길동", age: 25 };
console.log(greetUser(user));
`,
  python: `# Python 코드를 작성하세요
# (참고: 브라우저에서는 JS로 실행됩니다)

def greet(name):
    return f"안녕하세요, {name}님!"

print(greet("코드런"))
`,
};

export default function PlaygroundPage() {
  const t = useTranslations();
  const { language, setLanguage } = useEditorStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t('nav.playground')}</h1>
          <p className="mt-1 text-muted-foreground">자유롭게 코드를 작성하고 실행해보세요</p>
        </div>
        <Select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          options={[
            { value: 'javascript', label: 'JavaScript' },
            { value: 'typescript', label: 'TypeScript' },
            { value: 'python', label: 'Python' },
          ]}
          className="w-40"
        />
      </div>

      <CodeEditor
        defaultCode={defaultCodes[language] || defaultCodes.javascript}
        language={language}
        height="500px"
      />
    </div>
  );
}
