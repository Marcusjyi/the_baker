import { useState } from 'react'
import { images } from '../constants/images'

const steps = [
  {
    num: 1,
    title: '공기질 측정',
    desc: '시공 전 실내 공기질을 정밀 측정합니다',
    image: images.airQuality,
  },
  {
    num: 2,
    title: '열풍 베이크아웃',
    desc: '산업용 히터로 유해물질을 방출시킵니다',
    image: images.heater,
  },
  {
    num: 3,
    title: '환기',
    desc: '방출된 유해물질을 실외로 배출합니다',
    image: images.ventilation,
  },
  {
    num: 4,
    title: '컬비청소',
    desc: '벽지 속 먼지·이물질을 완벽 제거합니다',
    image: images.cleaning,
    badge: '가장 중요한 단계',
  },
  {
    num: 5,
    title: '디퓨저 마무리',
    desc: '천연 오일 디퓨저로 공기를 정화합니다',
    image: images.diffuser,
  },
  {
    num: 6,
    title: '공기질 재측정',
    desc: '시공 완료 후 공기질을 재확인합니다',
    image: images.airQualityAlt,
  },
]

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(4)

  return (
    <section className="bg-gray-50 py-16 lg:py-20">
      <div className="section-container">
        <h2 className="text-center text-2xl font-extrabold text-gray-900 sm:text-3xl">
          더베이커 <span className="text-baker-green">6단계</span> 시공 과정
        </h2>
        <p className="mt-3 text-center text-gray-600">
          체계적인 6단계 프로세스로 안전하고 깨끗한 실내 환경을 만들어 드립니다
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {steps.map((step) => {
            const isActive = activeStep === step.num

            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveStep(step.num)}
                className={`relative flex flex-col overflow-hidden rounded-xl text-left shadow-md transition-all duration-200 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-baker-green focus-visible:ring-offset-2 ${
                  isActive
                    ? 'bg-baker-green text-white ring-4 ring-baker-yellow'
                    : 'bg-white hover:ring-2 hover:ring-baker-green/30'
                }`}
              >
                {step.badge && isActive && (
                  <div className="absolute right-2 top-2 z-10 rounded-full bg-baker-yellow px-2 py-0.5 text-[10px] font-bold text-gray-900">
                    {step.badge}
                  </div>
                )}
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className={`absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                      isActive
                        ? 'bg-baker-yellow text-gray-900'
                        : 'bg-baker-green text-white'
                    }`}
                  >
                    {step.num}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3
                    className={`font-bold ${isActive ? 'text-white' : 'text-gray-900'}`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-1 flex-1 text-xs leading-relaxed ${
                      isActive ? 'text-green-100' : 'text-gray-500'
                    }`}
                  >
                    {step.desc}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
