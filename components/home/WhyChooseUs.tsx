import { CheckCircle } from 'lucide-react';
import { Container } from '@/components/layout/Container';

interface StatItem {
  value: string;
  label: string;
}

const stats: StatItem[] = [
  { value: '5+', label: '年行业经验' },
  { value: '200+', label: '服务客户' },
  { value: '500+', label: '成功项目' },
  { value: '98%', label: '客户满意度' },
];

interface AdvantageItem {
  title: string;
  description: string;
}

const advantages: AdvantageItem[] = [
  {
    title: 'AI技术深度融合',
    description: '将最新AI技术融入每一个服务环节',
  },
  {
    title: '数据驱动决策',
    description: '基于数据分析制定优化方案',
  },
  {
    title: '全链路服务',
    description: '从策划到实施到运维，一站式服务',
  },
  {
    title: '持续技术迭代',
    description: '紧跟技术前沿，持续优化服务',
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <Container>
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            为什么选择我们
          </h2>
          <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
            专业团队、丰富经验，值得信赖的技术合作伙伴
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border bg-background p-6 text-center shadow-sm"
              >
                <div className="text-3xl sm:text-4xl font-bold text-teal-700">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Advantages list */}
          <div className="space-y-6">
            {advantages.map((advantage) => (
              <div key={advantage.title} className="flex gap-4">
                <div className="mt-0.5 flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-teal-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    {advantage.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted leading-relaxed">
                    {advantage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
