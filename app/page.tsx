const services = [
  {
    icon: "洗",
    title: "基础洗护",
    text: "清洁、吹干、梳毛、耳眼护理、指甲修剪，适合日常到店保养。",
  },
  {
    icon: "剪",
    title: "精修造型",
    text: "按品种毛量、脸型和生活习惯设计造型，兼顾好看与好打理。",
  },
  {
    icon: "护",
    title: "皮毛护理",
    text: "针对干燥、打结、换毛期和敏感皮肤，提供保湿、柔顺和深层梳理。",
  },
  {
    icon: "接",
    title: "接送到家",
    text: "3 公里内可预约接送，洗护完成后发送照片和护理记录。",
  },
];

const prices = [
  {
    title: "小型犬基础洗护",
    text: "约 60-90 分钟，含基础清洁与足底护理",
    price: "¥88 起",
  },
  {
    title: "中大型犬深层洗护",
    text: "约 90-150 分钟，含去浮毛与皮毛柔顺",
    price: "¥168 起",
  },
  {
    title: "猫咪静音洗护",
    text: "独立猫区，低噪吹干，按情绪分段护理",
    price: "¥198 起",
  },
  {
    title: "全身精修造型",
    text: "含洗护、修剪、局部造型和护理建议",
    price: "¥238 起",
  },
];

const steps = [
  {
    title: "入店评估",
    text: "记录品种、体重、皮肤状态、毛结位置和过往洗护反应。",
  },
  {
    title: "温和清洁",
    text: "使用低刺激浴液，按毛发状态选择护毛和去浮毛方案。",
  },
  {
    title: "低噪吹干",
    text: "分段吹干并观察情绪，猫咪和敏感犬可使用独立安静空间。",
  },
  {
    title: "护理交付",
    text: "确认造型细节，发送照片、皮毛建议和下次护理提醒。",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#top" aria-label="晴岚宠物洗护首页">
            <span className="brand-mark">宠</span>
            <span>晴岚宠物洗护</span>
          </a>
          <div className="nav-links">
            <a href="#services">洗护服务</a>
            <a href="#pricing">套餐价格</a>
            <a href="#process">护理流程</a>
            <a href="#booking">门店预约</a>
          </div>
          <a className="nav-cta" href="#booking">
            立即预约
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div>
              <p className="eyebrow">猫狗洗护 · 精修造型 · 皮毛养护</p>
              <h1 id="hero-title">晴岚宠物洗护</h1>
              <p className="hero-copy">
                给毛孩子一次温柔、干净、可追踪的洗护体验。独立烘干区、低刺激浴液、透明报价，洗完香香软软回家。
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#booking">
                  预约洗护
                </a>
                <a className="button secondary" href="#pricing">
                  查看价格
                </a>
              </div>
            </div>
            <aside className="hero-panel" aria-label="门店亮点">
              <strong>今日可约时段</strong>
              <ul className="quick-facts">
                <li>10:30 小型犬基础洗护</li>
                <li>14:00 猫咪静音洗护</li>
                <li>17:30 全身精修造型</li>
              </ul>
            </aside>
          </div>
        </section>

        <section id="services">
          <div className="container">
            <div className="section-head">
              <h2>从基础清洁到造型养护，一次安排妥当</h2>
              <p>
                服务前会做皮肤、耳道、毛结和情绪评估，护理过程按宠物状态调整节奏。
              </p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="card" key={service.title}>
                  <div className="icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="pricing">
          <div className="container">
            <div className="section-head">
              <h2>常用套餐价格</h2>
              <p>
                最终价格会根据体型、毛量、毛结程度和宠物配合度确认，到店前可先在线估价。
              </p>
            </div>
            <div className="pricing-layout">
              <div className="photo-tile">
                <div className="carousel-track" aria-hidden="true">
                  <div className="carousel-slide">
                    <img src="/assets/store-reception.svg" alt="" />
                  </div>
                  <div className="carousel-slide">
                    <img src="/assets/grooming-suite.svg" alt="" />
                  </div>
                  <div className="carousel-slide">
                    <img src="/assets/spa-drying-room.svg" alt="" />
                  </div>
                </div>
                <p>
                  一宠一巾一消毒，用品分区收纳，洗护台和烘干箱每次服务后清洁。
                </p>
                <div className="carousel-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="price-list" aria-label="套餐价格表">
                {prices.map((item) => (
                  <div className="price-row" key={item.title}>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                    <div className="price">{item.price}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="process">
          <div className="container">
            <div className="section-head">
              <h2>护理流程清清楚楚</h2>
              <p>
                从入店评估到回访提醒，减少宠物紧张，也让主人知道每一步发生了什么。
              </p>
            </div>
            <div className="steps">
              {steps.map((step) => (
                <article className="step" key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="booking">
          <div className="container booking">
            <div className="store-info">
              <h2>预约晴岚门店</h2>
              <dl>
                <div>
                  <dt>营业时间</dt>
                  <dd>周一至周日 10:00-20:00</dd>
                </div>
                <div>
                  <dt>门店地址</dt>
                  <dd>阳光路 188 号宠物生活街区 1F</dd>
                </div>
                <div>
                  <dt>预约电话</dt>
                  <dd>021-8888-6620</dd>
                </div>
                <div>
                  <dt>接送范围</dt>
                  <dd>门店周边 3 公里内可约</dd>
                </div>
              </dl>
            </div>

            <form className="booking-form" action="#" method="post">
              <div className="field">
                <label htmlFor="name">联系人</label>
                <input id="name" name="name" type="text" placeholder="请输入姓名" />
              </div>
              <div className="field">
                <label htmlFor="phone">手机号</label>
                <input id="phone" name="phone" type="tel" placeholder="请输入手机号" />
              </div>
              <div className="field">
                <label htmlFor="pet">宠物类型</label>
                <select id="pet" name="pet" defaultValue="小型犬">
                  <option>小型犬</option>
                  <option>中大型犬</option>
                  <option>猫咪</option>
                  <option>其他宠物</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="service">预约服务</label>
                <select id="service" name="service" defaultValue="基础洗护">
                  <option>基础洗护</option>
                  <option>精修造型</option>
                  <option>皮毛护理</option>
                  <option>接送到家</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="time">期望时间</label>
                <input id="time" name="time" type="text" placeholder="例如：周六下午 2 点" />
              </div>
              <div className="field full">
                <label htmlFor="note">宠物情况</label>
                <textarea
                  id="note"
                  name="note"
                  placeholder="可填写体重、毛结、敏感情况或特殊需求"
                />
              </div>
              <button className="button primary" type="submit">
                提交预约
              </button>
              <p className="form-note">
                提交后门店会电话确认具体时段；本站静态页面仅作展示，不会上传信息。
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <span>© 2026 晴岚宠物洗护</span>
          <span>专业洗护 · 透明报价 · 温柔护理</span>
        </div>
      </footer>
    </>
  );
}
