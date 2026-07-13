const audiences = [
  { emoji: '👶', label: '신생아 있는 집', color: 'bg-pink-100' },
  { emoji: '🧒', label: '어린이 있는 집', color: 'bg-blue-100' },
  { emoji: '🤧', label: '아토피 가족', color: 'bg-purple-100' },
  { emoji: '🧴', label: '민감성 피부', color: 'bg-rose-100' },
  { emoji: '🤧', label: '비염이 심한 분', color: 'bg-cyan-100' },
  { emoji: '🤰', label: '임산부', color: 'bg-orange-100' },
  { emoji: '🔨', label: '리모델링 후 입주', color: 'bg-amber-100' },
]

export default function TargetSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="section-container">
        <h2 className="text-center text-2xl font-extrabold text-gray-900 sm:text-3xl">
          이런 분들은 <span className="text-baker-green">꼭</span> 하셔야 합니다!
        </h2>

        <div className="mt-12 flex flex-col gap-10 xl:flex-row xl:items-start">
          {/* Audience icons */}
          <div className="grid flex-1 grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-4 xl:grid-cols-7 xl:gap-3">
            {audiences.map(({ emoji, label, color }) => (
              <div key={label} className="flex flex-col items-center">
                <div
                  className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-3xl shadow-md sm:h-24 sm:w-24 sm:text-4xl ${color}`}
                >
                  {emoji}
                </div>
                <span className="mt-3 whitespace-nowrap text-center text-xs font-medium text-gray-700 sm:text-sm">
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Emphasis box */}
          <div className="w-full shrink-0 rounded-2xl border-2 border-baker-green bg-baker-green/5 p-6 shadow-sm xl:w-72">
            <h3 className="text-lg font-bold text-baker-green">
              리모델링은 더욱 필수!
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-700">
              리모델링 시 사용되는 <strong>페인트, 실리콘, 접착제, 바닥재</strong> 등은
              신축보다 더 많은 유해물질을 방출합니다.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-baker-green" />
                페인트 VOC (휘발성 유기화합물)
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-baker-green" />
                실리콘·접착제 화학물질
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-baker-green" />
                바닥재·벽지 시공 먼지
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
