import { Header } from "../components/header";
import { ContactForm } from "../components/contact-form";
import { Map } from "../components/map";
import { Photo } from "../components/photo";
import { SectionHeading } from "../components/section-heading";
import { brand, features, menu } from "../data/brand";

const formatPrice = new Intl.NumberFormat("ko-KR", { style: "currency", currency: "KRW" });
const mobilePhotoSize = "(width < 48rem) calc(100vw - 2rem)";
const featureIcons = { bean: "M5 19C-1 11 12-1 19 5s-4 20-14 14ZM5 19c9-4 3-10 14-14", sun: "M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z", seat: "M4 20v-8h16v8M4 16h16M7 12V5h10v7" };

export default function Home() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">본문 바로가기</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <Photo photo={brand.hero} sizes="100vw" eager />
          <div className="shell hero-content">
            <p className="eyebrow" lang="en">Specialty Coffee &amp; Slow Moments</p>
            <h1 id="hero-title" lang="en">{brand.name}</h1>
            <p className="hero-copy">좋은 커피가 있는, 느긋한 하루.</p>
            <div className="flex flex-wrap gap-3">
              <a className="button button-light" href="#menu">메뉴 보기 <span aria-hidden="true">↗</span></a>
              <a className="button button-outline" href="#location">위치 보기 <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>

        <section className="shell section story" aria-labelledby="about-title">
          <Photo photo={brand.story} sizes={`${mobilePhotoSize}, calc(min(50vw - 1.5rem, 580px) - clamp(1rem, 3.5vw, 3.5rem))`} />
          <div className="story-copy">
            <SectionHeading id="about" label="Our Story" title="커피 한 잔의 여유" />
            <p>모로우 커피는 하루에 잠깐 숨을 고를 자리를 만들고 싶다는 생각에서 시작했습니다. 아침 햇살이 드는 창가와 손에 꼭 맞는 잔, 그리고 천천히 식어갈수록 또 다른 향을 내는 커피를 준비합니다.</p>
            <p>산지와 계절의 개성이 살아 있는 원두를 골라 소량씩 볶습니다. 볶는 날마다 직접 맛을 보고, 원두의 향이 잘 드러나는 방식으로 한 잔씩 내립니다.</p>
            <a className="text-link" href="#space">공간 둘러보기 <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="section menu-section" aria-labelledby="menu-title">
          <div className="shell">
            <SectionHeading id="menu" label="Signature Menu" title="모로우의 대표 메뉴" />
            <ul className="menu-grid">
              {menu.map((item) => <li key={item.name}>
                <div><h3>{item.name}</h3><p className="menu-english" lang="en">{item.english}</p><p>{item.description}</p></div>
                <span className="price">{formatPrice.format(item.price)}</span>
              </li>)}
            </ul>
          </div>
        </section>

        <section className="section shell" aria-labelledby="space-title">
          <SectionHeading id="space" label="The Space" title="잠시 머물고 싶은 곳" />
          <div className="gallery">
            {brand.gallery.map((photo, index) => (
              <figure key={photo.caption}>
                <Photo photo={photo} sizes={`${mobilePhotoSize}, ${index === 0 ? "min(calc(41.667vw - 1.667rem), 477px)" : "min(calc(58.333vw - 2.333rem), 667px)"}`} />
                <figcaption lang="en">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="features" aria-labelledby="features-title">
          <div className="shell">
            <h2 id="features-title" className="sr-only">모로우의 커피와 공간</h2>
            <ul className="grid gap-10 md:grid-cols-3">
              {features.map((feature) => <li key={feature.title}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true"><path d={featureIcons[feature.symbol]} /></svg>
                <h3 lang="en">{feature.title}</h3><p>{feature.description}</p>
              </li>)}
            </ul>
          </div>
        </section>

        <section className="section shell location" aria-labelledby="location-title">
          <div>
            <SectionHeading id="location" label="Visit Us" title="오시는 길" />
            <dl className="details">
              <div><dt>주소</dt><dd>{brand.address}</dd></div>
              <div><dt>영업시간</dt><dd>{brand.hours}<br />{brand.lastOrder}</dd></div>
              <div><dt>전화번호</dt><dd>{brand.phone}</dd></div>
            </dl>
            {brand.mapUrl && <a className="text-link" href={brand.mapUrl}>지도에서 보기 ↗</a>}
          </div>
          <Map />
        </section>

        <section className="section contact" aria-labelledby="contact-title">
          <div className="shell contact-grid">
            <div>
              <SectionHeading id="contact" label="Contact" title="문의하기" />
              <p id="demo-note">포트폴리오용 데모 폼입니다. 입력 내용은 저장하거나 전송하지 않습니다.</p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-inner">
          <a className="wordmark" href="#top">{brand.name}<span aria-hidden="true">.</span></a>
          <p>포트폴리오용 가상 브랜드</p>
          <a href="#top">맨 위로 <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </div>
  );
}

