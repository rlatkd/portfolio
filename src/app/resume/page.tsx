import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { baseUrl } from '@/shared/config/site';
import { shareCard } from '@/shared/lib/seo';
import ResumeDocument from './resume-document';
import styles from './resume-theme.module.css';

export const metadata: Metadata = {
  title: { absolute: 'resume' },
  // 이력서 1쪽 소개(resume-data.ts introduction)와 같은 표현을 쓴다.
  other: { description: '김상훈 이력서 - 결제·정산이 고객에게 닿는 채널계를 담당하는 소프트웨어 엔지니어의 경력, 주요 과제, 프로젝트, 기술 스택' },
  alternates: { canonical: '/resume' },
  robots: { index: false, follow: true },
  ...shareCard(`${baseUrl}/resume`),
};

export default function ResumePage() {
  // Vercel 배포(운영 · 미리보기)에는 이력서를 두지 않는다. VERCEL_ENV가 없는 로컬 · CI 빌드에서만 열린다.
  if (process.env.VERCEL_ENV) notFound();
  return <div className={styles.classic}><ResumeDocument /></div>;
}
