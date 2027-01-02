import { PaneTabs } from '@/shared/ui/pane-tabs';
import { company, companyRoles } from '@/shared/data/career-data';
import { education } from '@/shared/data/resume-data';
import { training, awards } from '@/shared/data/profile-data';
import { majorSkills } from '@/shared/data/site-data';

// 회사 정보는 이력서 1쪽 경력 칸과 같은 데이터·구성(회사·기간·직함·역할 3줄)으로 보여 준다.
// 프로젝트와 주요 과제는 아래 tasks 영역(widgets/tasks)에 있다.
// tasks처럼 머리를 `경력 / 학력 / 교육 / 수상 / 기술` 탭으로 나눈다. 학력은 이력서와 같은 데이터(resume-data.ts education), 교육 · 수상은 profile-data.ts training · awards를 쓴다.
const career = (
  <>
    <p className='flex flex-wrap items-baseline justify-between gap-x-3'>
      <span className='text-lg font-semibold text-fg-strong'>{company.name}</span>
      <span className='font-code text-[13px] tabular-nums text-muted'>{company.period} – 현재 (재직중)</span>
    </p>
    <p className='mt-2'>{company.position}</p>
    {/* 세 줄이 한 격자를 공유해 날짜 · 역할명 · 설명의 시작 위치를 맞춘다. */}
    <dl className='mt-4 grid gap-y-3 sm:grid-cols-[auto_auto_1fr] sm:gap-x-4'>
      {companyRoles.map((r) => (
        <div key={r.date} className='grid sm:contents'>
          <dt className='font-code text-[13px] tabular-nums text-muted'>{r.date} – 현재</dt>
          <dd className='font-semibold text-fg-strong'>{r.title}</dd>
          <dd>{r.text}</dd>
        </div>
      ))}
    </dl>
  </>
);

// 학력은 교육 탭과 같은 배치다. 기간 끝의 상태((재학중) · (졸업))는 학교 이름 오른쪽에 기간과 같은 글꼴로 둔다.
const school = (
  <dl className='grid gap-y-3 sm:grid-cols-[auto_1fr] sm:gap-x-4'>
    {education.map((e) => {
      const [, period, status] = e.period.match(/^(.*?)\s*(\(.+\))?$/) ?? [];
      return (
        <div key={e.title} className='grid sm:contents'>
          <dt className='font-code text-[13px] tabular-nums text-muted'>{period.replaceAll(' — ', ' – ')}</dt>
          <dd>
            <span className='block'>
              <span className='font-semibold text-fg-strong'>{e.title}</span>
              {status && <span className='ml-2 font-code text-[13px] tabular-nums text-muted'>{status}</span>}
            </span>
            <span className='block text-muted'>{e.sub}</span>
          </dd>
        </div>
      );
    })}
  </dl>
);

// 교육 기간은 학력과 같게 연 · 월까지만 보여 준다. 과정 이름이 길어 기관 · 시간은 아랫줄에 둔다.
const course = (
  <dl className='grid gap-y-3 sm:grid-cols-[auto_1fr] sm:gap-x-4'>
    {training.map((t) => (
      <div key={t.id} className='grid sm:contents'>
        <dt className='font-code text-[13px] tabular-nums text-muted'>{t.period.replace(/(\d{4}\.\d{2})\.\d{2}/g, '$1').replaceAll(' — ', ' – ')}</dt>
        <dd>
          <span className='block font-semibold text-fg-strong'>{t.title}</span>
          <span className='block text-muted'>{t.org} · {t.hours}</span>
        </dd>
      </div>
    ))}
  </dl>
);

// 수상은 교육 탭과 같은 배치(날짜 칸 · 상 이름 · 아랫줄 기관)다.
const award = (
  <dl className='grid gap-y-3 sm:grid-cols-[auto_1fr] sm:gap-x-4'>
    {awards.map((a) => (
      <div key={a.id} className='grid sm:contents'>
        <dt className='font-code text-[13px] tabular-nums text-muted'>{a.date}</dt>
        <dd>
          <span className='block font-semibold text-fg-strong'>{a.title}</span>
          <span className='block text-muted'>{a.org}</span>
        </dd>
      </div>
    ))}
  </dl>
);

// 기술 탭은 분야 이름 + 칩(사이드 프로젝트 기술 칩과 같은 모양)
const tech = (
  <dl className='grid gap-y-3 sm:grid-cols-[auto_1fr] sm:gap-x-6'>
    {majorSkills.map((group) => (
      <div key={group.label} className='grid gap-y-1.5 sm:contents'>
        <dt className='pt-0.5 font-code text-[13px] text-muted'>{group.label}</dt>
        <dd className='flex flex-wrap gap-2'>
          {group.items.map((item) => (
            <span key={item} className='rounded-md border border-line px-2 py-0.5 font-code text-[12px] text-chip'>{item}</span>
          ))}
        </dd>
      </div>
    ))}
  </dl>
);

export default function Experience() {
  return (
    <PaneTabs
      id='experience'
      name='experience'
      ariaLabel='경력 · 학력 · 교육 · 수상 · 기술'
      tabs={[
        { key: 'career', label: '경력', content: career },
        { key: 'education', label: '학력', content: school },
        { key: 'training', label: '교육', content: course },
        { key: 'award', label: '수상', content: award },
        { key: 'tech', label: '기술', content: tech },
      ]}
    />
  );
}
