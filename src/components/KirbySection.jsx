import { Wind, Construction, Droplets } from 'lucide-react'
import { images } from '../constants/images'

const features = [
  {
    icon: Wind,
    title: '미세먼지 제거',
    desc: '벽지 표면 및 틈새의 미세먼지를 강력 흡입',
  },
  {
    icon: Construction,
    title: '공사 먼지 제거',
    desc: '시공 후 남은 건축 먼지와 이물질 완벽 제거',
  },
  {
    icon: Droplets,
    title: '벽지 표면 오염 제거',
    desc: '벽지 표면에 남은 오일·화학물질 잔여물 제거',
  },
]

export default function KirbySection() {
  return (
    <section className="bg-gray-50 py-16 lg:py-20">
      <div className="section-container">
        <h2 className="text-center text-2xl font-extrabold text-gray-900 sm:text-3xl">
          왜 <span className="text-baker-green">컬비청소</span>가 중요할까요?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600">
          열풍(베이크아웃) 시공은 화학물질을 방출시키지만, 먼지와 이물질은 그대로 남습니다.
          <br className="hidden sm:block" />
          더베이커의 컬비청소가 진정한 새집증후군 시공의 핵심입니다.
        </p>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          {/* Technician image */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <img
                src={images.technician}
                alt="더베이커 전문가가 벽면을 컬비청소하는 모습"
                className="h-72 w-full object-cover sm:h-96"
              />
            </div>
            <div className="absolute left-4 top-4 rounded-lg bg-gray-900 px-4 py-2 text-sm font-bold text-white shadow-lg">
              THE BAKER
            </div>
          </div>

          {/* Comparison & features */}
          <div className="space-y-6">
            <div className="rounded-xl border border-red-100 bg-red-50 p-5">
              <h3 className="font-bold text-red-700">일반 시공 (열풍만)</h3>
              <p className="mt-2 text-sm text-red-600">
                화학물질은 방출되지만, 벽지 속 먼지·오일·이물질은
                <strong> 그대로 남아</strong> 재오염의 원인이 됩니다.
              </p>
            </div>
            <div className="rounded-xl border border-green-200 bg-green-50 p-5">
              <h3 className="font-bold text-baker-green">더베이커 시공 (열풍 + 컬비청소)</h3>
              <p className="mt-2 text-sm text-green-800">
                열풍으로 화학물질을 방출한 후, 컬비청소로
                <strong> 벽지 속까지 완벽하게 제거</strong>합니다.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {features.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-xl border border-gray-200 bg-white p-4 text-center shadow-sm"
                >
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-baker-green/10">
                    <Icon className="h-6 w-6 text-baker-green" />
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">{title}</h4>
                  <p className="mt-1 text-xs text-gray-500">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
