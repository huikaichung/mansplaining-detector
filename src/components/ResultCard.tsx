'use client';

import styles from './ResultCard.module.css';

interface AnalysisResult {
  original_text: string;
  translation: string;
  types: Array<{
    type: string;
    score: number;
    emoji: string;
  }>;
  zhiman_score: number;
  advice: string;
  comeback?: string;
}

interface Props {
  result: AnalysisResult;
  onReset: () => void;
}

const TYPE_LABELS: Record<string, string> = {
  escape: '逃避型',
  numb: '無感型',
  lecture: '說教型',
  tough: '硬撐型',
  direct: '直球型',
  robot: '機器型',
};

export function ResultCard({ result, onReset }: Props) {
  const mainType = result.types[0];
  
  return (
    <div className={styles.container}>
      {/* 直男指數 */}
      <div className={`card ${styles.scoreCard}`}>
        <div className={styles.scoreHeader}>
          <span className={styles.scoreEmoji}>🚹</span>
          <span className={styles.scoreLabel}>直男指數</span>
        </div>
        <div className={styles.scoreValue}>
          {Math.round(result.zhiman_score * 100)}
          <span className={styles.scoreUnit}>%</span>
        </div>
        <div className={styles.scoreMeter}>
          <div 
            className={styles.scoreFill} 
            style={{ width: `${result.zhiman_score * 100}%` }}
          />
        </div>
      </div>

      {/* 原文 & 翻譯 */}
      <div className={`card ${styles.translationCard}`}>
        <div className={styles.original}>
          <span className={styles.label}>他說：</span>
          <p>「{result.original_text}」</p>
        </div>
        
        <div className={styles.arrow}>↓</div>
        
        <div className={styles.translation}>
          <span className={styles.label}>翻譯成人話：</span>
          <p>「{result.translation}」</p>
        </div>
      </div>

      {/* 行為類型 */}
      <div className={`card ${styles.typeCard}`}>
        <h3>行為類型分析</h3>
        <div className={styles.types}>
          {result.types
            .filter(t => t.score > 0.3)
            .map((type) => (
              <div key={type.type} className={styles.typeItem}>
                <span className={styles.typeEmoji}>{type.emoji}</span>
                <span className={`tag tag-${type.type}`}>
                  {TYPE_LABELS[type.type] || type.type}
                </span>
                <span className={styles.typeScore}>
                  {Math.round(type.score * 100)}%
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* 建議 */}
      <div className={`card ${styles.adviceCard}`}>
        <h3>💡 溝通建議</h3>
        <p>{result.advice}</p>
        
        {result.comeback && (
          <div className={styles.comeback}>
            <span className={styles.comebackLabel}>🎯 神回覆建議：</span>
            <p>「{result.comeback}」</p>
          </div>
        )}
      </div>

      {/* 重新分析 */}
      <button className={`btn ${styles.resetBtn}`} onClick={onReset}>
        🔄 再分析一句
      </button>
    </div>
  );
}
