import { PaneTabs } from '@/shared/ui/pane-tabs';
import { company, work } from '@/shared/data/career-data';

// 회사에서 한 일을 프로젝트(신규 구축) · 회사(주요 과제) 두 탭으로 나눠 설명까지 모두 보여 준다.
// experience와 같은 PaneTabs를 쓴다. 선택하지 않은 탭의 과제도 HTML에 들어가 검색엔진이 읽는다.
const projectIds = ['tax-cms', 'branch-manager', 'e-contract'];
// 데이터만 보관하고 홈 · 이력서 어디에도 싣지 않는 과제
const homeHiddenIds = ['billing-persistence', 'eai-integration'];
type Item = (typeof work)[number];

// 프로젝트 탭은 회사 · 기간, 회사 탭은 플랫폼 · 기간. 640px 이상은 목록 전체가 한 격자를 나눠 써 이 줄의 왼쪽 시작점이 항목끼리 맞는다
function TaskList({ items, meta }: { items: Item[]; meta: (item: Item) => string }) {
  return (
    <ul className='sm:grid sm:grid-cols-[1fr_auto] sm:gap-x-3'>
      {items.map(item => (
        <li key={item.id} className='border-b border-line py-4 last:border-0 sm:col-span-2 sm:grid sm:grid-cols-subgrid'>
          <h3 className='font-semibold leading-snug text-fg-strong'>{item.main.title}</h3>
          <span className='font-code text-[12px] text-muted sm:self-baseline'>{meta(item)} · {item.period.replaceAll(' — ', ' – ')}</span>
          <ul className='mt-1.5 space-y-0.5 text-[14px] leading-7 sm:col-span-2'>{item.main.how.map(line => <li key={line}>· {line}</li>)}</ul>
          <p className='mt-2 inline-block rounded sm:justify-self-start bg-ok-bg px-2 py-0.5 text-[14px] font-medium text-ok sm:col-span-2'>✓ {item.main.kpi}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Tasks() {
  const projects = work.filter(item => projectIds.includes(item.id));
  const tasks = work.filter(item => !projectIds.includes(item.id) && !homeHiddenIds.includes(item.id));
  return (
    <PaneTabs
      id='tasks'
      name='tasks'
      ariaLabel='과제 분류'
      panelClassName='px-6 py-2'
      tabs={[
        { key: 'projects', label: '프로젝트', content: <TaskList items={projects} meta={() => company.name} /> },
        { key: 'company', label: company.name, content: <TaskList items={tasks} meta={item => item.platform} /> },
      ]}
    />
  );
}
