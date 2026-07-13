function KakaoIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 3C6.48 3 2 6.58 2 11c0 2.84 1.87 5.35 4.68 6.86-.15.53-.97 3.42-1.01 3.58 0 .06.02.12.06.16.04.04.1.06.16.06.07 0 .13-.03.18-.08.24-.22 2.82-1.81 3.96-2.54 1.01.15 2.05.23 3.17.23 5.52 0 10-3.58 10-8S17.52 3 12 3z" />
    </svg>
  )
}

export default function StickyFooter() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-baker-footer shadow-2xl">
      <div className="mx-auto flex max-w-6xl">
        <a
          id="consult"
          href="tel:010-0000-0000"
          className="flex flex-1 items-center justify-center gap-1 bg-baker-green py-4 text-sm font-bold text-white transition hover:bg-baker-green-dark sm:text-base"
        >
          시공 견적 확인
        </a>
        <a
          id="kakao"
          href="#"
          className="flex flex-1 items-center justify-center gap-2 bg-baker-yellow py-4 text-sm font-bold text-gray-900 transition hover:bg-baker-yellow-dark sm:text-base"
        >
          <KakaoIcon />
          카카오톡 상담
        </a>
        <a
          href="tel:010-0000-0000"
          className="flex flex-1 items-center justify-center bg-[#2c5282] py-4 text-sm font-bold text-white transition hover:bg-[#1a365d] sm:text-base"
        >
          전화 문의
        </a>
      </div>
    </div>
  )
}
