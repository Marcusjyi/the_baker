import { Building2, Hammer, Baby, Heart } from 'lucide-react'
import { images } from '../constants/images'

const targets = [
  { icon: Building2, label: '신축 아파트' },
  { icon: Hammer, label: '리모델링 후' },
  { icon: Baby, label: '아기 있는 집' },
  { icon: Heart, label: '민감성 피부' },
]

function KakaoIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 3C6.48 3 2 6.58 2 11c0 2.84 1.87 5.35 4.68 6.86-.15.53-.97 3.42-1.01 3.58 0 .06.02.12.06.16.04.04.1.06.16.06.07 0 .13-.03.18-.08.24-.22 2.82-1.81 3.96-2.54 1.01.15 2.05.23 3.17.23 5.52 0 10-3.58 10-8S17.52 3 12 3z" />
    </svg>
  )
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="bg-baker-green py-2.5 text-center text-sm font-medium text-white sm:text-base">
        새집증후군 시공의 완성은{' '}
        <span className="font-bold underline decoration-baker-yellow decoration-2 underline-offset-2">
          컬비청소
        </span>
        입니다
      </div>

      <div className="section-container py-10 lg:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <h1 className="text-3xl font-extrabold leading-[1.6] text-gray-900 sm:text-4xl sm:leading-[1.65] lg:text-[2.75rem] lg:leading-[1.5]">
              새집증후군,
              <br />
              <span className="text-baker-green">열풍만으로</span> 끝내시겠습니까?
            </h1>
            <p className="mt-5 text-base leading-relaxed text-gray-600 sm:text-lg">
              더베이커는 벽지 속 유해물질과 미세먼지까지
              <br className="hidden sm:block" />
              <strong className="font-semibold text-gray-800">컬비청소</strong>로 완벽하게 제거합니다.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {targets.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center rounded-xl border border-gray-100 bg-gray-50 p-4 text-center shadow-sm"
                >
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-baker-green/10">
                    <Icon className="h-6 w-6 text-baker-green" />
                  </div>
                  <span className="text-xs font-medium text-gray-700 sm:text-sm">{label}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#consult"
                className="flex items-center justify-center rounded-full bg-baker-green px-8 py-4 text-base font-bold text-white shadow-lg transition hover:bg-baker-green-dark"
              >
                무료 상담 신청
              </a>
              <a
                href="#kakao"
                className="flex items-center justify-center gap-2 rounded-full bg-baker-yellow px-8 py-4 text-base font-bold text-gray-900 shadow-lg transition hover:bg-baker-yellow-dark"
              >
                <KakaoIcon />
                카카오톡 문의
              </a>
            </div>
          </div>

          <div className="relative order-1 lg:order-2">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={images.livingRoom}
                alt="밝고 깨끗한 거실"
                className="h-64 w-full object-cover sm:h-80 lg:h-[420px]"
              />
              <img
                src={images.vacuum}
                alt="컬비 청소기"
                className="absolute -bottom-4 -right-2 h-40 w-40 rounded-xl border-4 border-white object-cover shadow-xl sm:h-48 sm:w-48 lg:-right-6 lg:h-56 lg:w-56"
              />
            </div>

            <div className="mt-6 rounded-xl bg-baker-green p-5 text-white shadow-lg lg:absolute lg:-bottom-8 lg:-left-8 lg:mt-0 lg:max-w-xs">
              <p className="text-sm font-medium leading-relaxed sm:text-base">
                열풍(베이크아웃)은 모두 하지만,
                <br />
                <span className="font-bold text-baker-yellow">
                  벽지 속 먼지까지 제거하는 컬비청소
                </span>
                는
                <br />
                오직 더베이커만 합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
