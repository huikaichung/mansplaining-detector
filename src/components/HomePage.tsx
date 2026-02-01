'use client';

import { useState } from 'react';
import { analyzeText } from '@/lib/api';
import { ResultCard } from './ResultCard';
import styles from './HomePage.module.css';

const EXAMPLES = [
  '隨便，你決定就好',
  '你在氣什麼？我又沒說錯',
  '好啦好啦，是我的錯行了吧',
  '你不要想太多',
  '我這個人就是比較直',
];

export function HomePage() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const data = await analyzeText(input);
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '分析失敗');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExample = (text: string) => {
    setInput(text);
    setResult(null);
  };

  const handleReset = () => {
    setInput('');
    setResult(null);
    setError(null);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>🚹 直男行為研究</h1>
        <p>解讀直男語言，翻譯成人話</p>
      </header>

      <main className={styles.main}>
        {!result ? (
          <div className={`card ${styles.inputCard}`}>
            {error && (
              <div className={styles.error}>❌ {error}</div>
            )}

            <div className={styles.field}>
              <label>貼上他說的話</label>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="例如：隨便啊，你決定就好..."
                rows={4}
                disabled={isLoading}
              />
            </div>

            <div className={styles.examples}>
              <span>試試看：</span>
              {EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  className={styles.exampleBtn}
                  onClick={() => handleExample(ex)}
                  disabled={isLoading}
                >
                  {ex.slice(0, 10)}...
                </button>
              ))}
            </div>

            <button
              className={`btn btn-primary ${styles.analyzeBtn}`}
              onClick={handleAnalyze}
              disabled={!input.trim() || isLoading}
            >
              {isLoading ? '分析中...' : '🔍 開始解讀'}
            </button>
          </div>
        ) : (
          <ResultCard result={result} onReset={handleReset} />
        )}
      </main>

      <footer className={styles.footer}>
        <p>本分析僅供娛樂參考，請理性看待 😉</p>
        <p>
          <a href="https://selfkit.art">SelfKit</a> · 自我探索工具箱
        </p>
      </footer>
    </div>
  );
}
