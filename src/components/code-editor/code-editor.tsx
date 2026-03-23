'use client';

import { useState, useCallback } from 'react';
import Editor from '@monaco-editor/react';
import { useEditorStore } from '@/stores/editor-store';
import { Button } from '@/components/ui';
import { Play, RotateCcw, Eye } from 'lucide-react';

interface CodeEditorProps {
  defaultCode?: string;
  language?: string;
  solution?: string;
  readOnly?: boolean;
  height?: string;
  onCodeChange?: (code: string) => void;
}

export function CodeEditor({
  defaultCode = '',
  language = 'javascript',
  solution,
  readOnly = false,
  height = '400px',
  onCodeChange,
}: CodeEditorProps) {
  const { theme, fontSize } = useEditorStore();
  const [code, setCode] = useState(defaultCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const handleChange = useCallback((value: string | undefined) => {
    const newCode = value || '';
    setCode(newCode);
    onCodeChange?.(newCode);
  }, [onCodeChange]);

  const handleRun = async () => {
    setIsRunning(true);
    setOutput('');

    try {
      // Mock execution - capture console.log output
      const logs: string[] = [];
      const mockConsole = {
        log: (...args: unknown[]) => logs.push(args.map(String).join(' ')),
        error: (...args: unknown[]) => logs.push(`Error: ${args.map(String).join(' ')}`),
      };

      // Simple eval with mock console (only for demo purposes)
      const fn = new Function('console', code);
      fn(mockConsole);
      setOutput(logs.join('\n') || '(출력 없음)');
    } catch (err) {
      setOutput(`오류: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setCode(defaultCode);
    setOutput('');
  };

  return (
    <div className="overflow-hidden rounded-lg border border-border">
      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-border bg-muted/50 px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground uppercase">{language}</span>
        </div>
        <div className="flex items-center gap-2">
          {solution && (
            <Button variant="ghost" size="sm" onClick={() => setShowSolution(!showSolution)}>
              <Eye className="h-4 w-4" />
              {showSolution ? '숨기기' : '정답 보기'}
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" /> 초기화
          </Button>
          <Button size="sm" onClick={handleRun} isLoading={isRunning}>
            <Play className="h-4 w-4" /> 실행
          </Button>
        </div>
      </div>

      {/* Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="border-r border-border">
          <Editor
            height={height}
            language={language}
            theme={theme}
            value={showSolution ? solution : code}
            onChange={showSolution ? undefined : handleChange}
            options={{
              readOnly: readOnly || showSolution,
              fontSize,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              padding: { top: 12 },
              lineNumbersMinChars: 3,
            }}
          />
        </div>

        {/* Output */}
        <div className="flex flex-col">
          <div className="border-b border-border bg-muted/50 px-3 py-1.5">
            <span className="text-xs font-medium text-muted-foreground">출력</span>
          </div>
          <pre className="flex-1 overflow-auto bg-[#1e1e1e] p-3 font-mono text-sm text-green-400" style={{ minHeight: height }}>
            {output || '실행 버튼을 눌러 결과를 확인하세요'}
          </pre>
        </div>
      </div>
    </div>
  );
}
