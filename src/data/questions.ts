import { RAW_TEXT } from './raw-text';

export type Question = {
  id: number;
  text: string;
  type: 'mcq' | 'tf';
  options: string[];
  correctAnswerIndex: number;
};

function parseQuestions(): Question[] {
  const lines = RAW_TEXT.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
  
  const answerKeyIndex = lines.findIndex((l) => l.includes('Answer Key'));
  
  const questionLines = lines.slice(0, answerKeyIndex);
  const answerLines = lines.slice(answerKeyIndex + 1);
  
  const answerMap = new Map<number, number>();
  for (const line of answerLines) {
    const match = line.match(/^(\d+)\.\s+(.*)$/);
    if (match) {
      const qId = parseInt(match[1]);
      const ansStr = match[2].toUpperCase().trim();
      if (ansStr === 'A') answerMap.set(qId, 0);
      else if (ansStr === 'B') answerMap.set(qId, 1);
      else if (ansStr === 'C') answerMap.set(qId, 2);
      else if (ansStr === 'D') answerMap.set(qId, 3);
      else if (ansStr === 'TRUE') answerMap.set(qId, 0);
      else if (ansStr === 'FALSE') answerMap.set(qId, 1);
    }
  }

  const parsedQuestions: Question[] = [];
  let currentQ: Question | null = null;
  
  for (const line of questionLines) {
    if (line.startsWith('Part A') || line.startsWith('Part B') || line.startsWith('---')) continue;
    
    // Match question line like "1. A health..."
    const qMatch = line.match(/^(\d+)\.\s+(.*)$/);
    if (qMatch) {
      if (currentQ) parsedQuestions.push(currentQ);
      const qId = parseInt(qMatch[1]);
      const type = qId <= 50 ? 'mcq' : 'tf';
      currentQ = {
        id: qId,
        text: qMatch[2],
        type,
        options: type === 'tf' ? ['True', 'False'] : [],
        correctAnswerIndex: answerMap.get(qId) ?? 0,
      };
    } else if (currentQ && currentQ.type === 'mcq') {
      // Match option line like "A. Producing..."
      const optMatch = line.match(/^[A-Z]\.\s+(.*)$/i);
      if (optMatch) {
        currentQ.options.push(optMatch[1]);
      }
    }
  }
  if (currentQ) parsedQuestions.push(currentQ);
  
  return parsedQuestions;
}

export const questions = parseQuestions();
