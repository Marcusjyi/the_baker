import { Clock, Paintbrush, Gift, MessageCircle, Smartphone, Briefcase } from 'lucide-react'
import { images } from '../constants/images'

const cards = [
  {
    icon: Clock,
    image: images.clock,
    title: '작업 시간?',
    content: '평균 4~5시간',
    desc: '하루 안에 집중 시공으로 빠르고 효과적으로 완료합니다.',
    bg: 'bg-white',
  },
  {
    icon: null,
    image: images.heater,
    title: '2일이 꼭 필요할까요?',
    content: null,
    desc: '더베이커는 4~5시간 집중 시공으로 2일 시공과 동일 이상의 효과를 냅니다. 시간 낭비 없이 효율적으로!',
    bg: 'bg-white',
  },
  {
    icon: Paintbrush,
    image: images.remodeling,
    title: '리모델링이면 필수!',
    content: null,
    desc: '페인트 · 실리콘 · 바닥재 시공 시 반드시 새집증후군 시공이 필요합니다.',
    bg: 'bg-white',
    tags: ['페인트', '실리콘', '바닥재'],
  },
  {
    icon: Gift,
    image: images.gift,
    title: '무료 디퓨저 이벤트',
    content: '선착순 10분',
    desc: '리뷰 작성 고객님께 디퓨저 마무리 시공을 무료로 제공합니다.',
    bg: 'bg-baker-green text-white',
    highlight: true,
  },
  {
    icon: MessageCircle,
    image: images.consultation,
    title: '시공이 궁금하신가요?',
    content: null,
    desc: '전문 상담사가 고객님의 상황에 맞는 최적의 시공 방법을 안내해 드립니다.',
    bg: 'bg-white',
  },
  {
    icon: Smartphone,
    image: images.smartphone,
    title: '전 과정을 공개합니다!',
    content: null,
    desc: '카카오톡으로 시공 과정 사진을 실시간 공유해 드립니다. 투명한 시공, 믿을 수 있는 더베이커.',
    bg: 'bg-white',
  },
  {
    icon: Briefcase,
    image: images.franchise,
    title: '창업도 가능합니다!',
    content: null,
    desc: '더베이커와 함께 새집증후군 시공 사업을 시작하세요. 체계적인 교육과 지원을 제공합니다.',
    bg: 'bg-white',
  },
]

export default function InfoGridSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="section-container">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className={`flex flex-col overflow-hidden rounded-xl border border-gray-100 shadow-sm transition hover:shadow-md ${
                card.highlight ? 'bg-baker-green text-white' : 'bg-white'
              } ${card.title.includes('창업') ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="h-32 overflow-hidden">
                <img
                  src={card.image}
                  alt=""
                  className={`h-full w-full object-cover ${card.highlight ? 'opacity-80' : ''}`}
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                {card.icon && (
                  <card.icon
                    className={`mb-3 h-8 w-8 ${
                      card.highlight ? 'text-baker-yellow' : 'text-baker-green'
                    }`}
                  />
                )}
                <h3
                  className={`font-bold ${
                    card.highlight ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {card.title}
                </h3>
                {card.content && (
                  <p
                    className={`mt-1 text-xl font-extrabold ${
                      card.highlight ? 'text-baker-yellow' : 'text-baker-green'
                    }`}
                  >
                    {card.content}
                  </p>
                )}
                <p
                  className={`mt-2 flex-1 text-sm leading-relaxed ${
                    card.highlight ? 'text-green-100' : 'text-gray-600'
                  }`}
                >
                  {card.desc}
                </p>
                {card.tags && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-baker-green/10 px-3 py-1 text-xs font-medium text-baker-green"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
