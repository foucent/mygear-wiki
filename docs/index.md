---
title: "Table Tennis Gear — Blades, Rubbers, Accessories & Cases | MyGear.Top"
icon: material/table-tennis
description: "Table tennis gear in USD — blades, rubbers, pre-owned rackets and the accessories that go with them: glue, boosters, balls, cases and care kits. Build a cart, then confirm on WhatsApp; worldwide shipping."
hide:
  - toc
---

<!-- The site's home since 2026-11-09 (user: 「将ETC改为Home,并移到最前面」).

     It was /etc/ before that, rebuilt on acebase.cc's homepage layout the same
     day (user: 「将 http://127.0.0.1:8001/etc/ 模仿
     http://127.0.0.1:8003/页面进行更新，将现有ETC商品移至Popular gear中」), and
     the old home page — the players' setups — took over /setups/. The page was
     four bands: a gradient hero with the link box, the three-step journey card
     lifted over its foot, four catalogue banners, and the grey "Popular
     add-ons" band that holds the fourteen accessories behind category pills —
     (2026-11-13: the hero and the journey card became the racket advisor,
     which now opens the page; see below) —
     add-ons, not the catalogue: the blades and rubbers have pages of their own
     (user: 「这里要表达的是热门加购的一些附件，因为常见的底板和胶皮已经在…页面
     展示了」), and the lead says only that these are what players most often
     add to an order (user: 「要表达是大家在订单中经常添加的」; the sentence
     about blades/rubbers having their own pages was cut the same turn). The
     banners are what makes this a front door rather than a category page: the
     blades, rubbers, pre-owned stock and the players' setups all sit one click
     away (the fourth banner was Guides until 2026-11-09, user: 「中的 Reading
     Guides 换成 /setups/ 页面」).

     2026-11-12 (user: 「将Popular add-ons的商品以 add-ons类目放置在 Pre-owned
     之后，将setups的内容移至原来的 Popular add-ons，并更名为 热门配置（英文）」):
     the accessories left the page. They are a catalogue of their own now, on
     /add-ons/ behind the fifth banner, which sits after Pre-owned — five
     banners in all. The grey band at the foot of the page keeps its slot and
     its id (`gear`, which the first chip and the search box scroll to) and
     holds the players' setups instead, renamed "Popular setups": the same
     fourteen cards /setups/ carries, copied whole, so a change to one of them
     has to be made in both files. The band's category pills and the shelf
     search went with the accessories — the link box still hands a link to
     WhatsApp, but a plain word now only scrolls the page down.

     The same day, a second turn: the twelve /gear/ reviews left /setups/ for
     a band of their own under the setups, "Popular gear" (user: 「原来的
     setups页的其它内容可以移到首页的Popular setups下面再建立一个 热门装备
     （英文）」).

     A third turn took that band off the page: the user had it all moved to
     /guide/ (「将Popular gear的内容都移到 http://127.0.0.1:8001/guide/」),
     heading, lead, cards and feed together. The page ends on one shelf again —
     grey "Popular setups" — and /setups/, at that point, still its fourteen
     player cards alone (the next paragraph takes even that away).

     And a fourth, the same day: the page itself went (「删除
     http://127.0.0.1:8001/setups/」) — nav entry, fifth banner and the three
     redirect stubs that pointed at it too, so /setups/ and the older names
     that led there are 404 now, as this site leaves every retired address.
     The grey band below is the only place the fourteen player cards live; the
     sentence above about changing a card in both files is history.

     The hero art is /images/home-hero/hero-dalu.webp, cut by
     _tmp_ocr/hero_art_prep.py (which records every source and its crop box)
     from the phone still the user supplied that day (user: 「换成这张试试」):
     the unassembled racket on its cutting mat — blade, rubber, glue, sponge,
     cutter — cropped to the art slot's 1.30 ratio. It replaced hero.webp, the
     Gemini banner crop from earlier the same day (user: 「页面中的背景图需要
     换成这一张」), which is still in the folder if this one is rejected.

     The hero's meta line names the three things the shop does. It read
     "Send a product link · I quote it in USD · I buy and assemble it for you"
     until 2026-11-12, when the user rewrote it (「发送一个产品链接或名称，我为你
     以美元报价，并提供组装和全球配送服务」): a link *or a name* can start the
     chat, and the promise is assembly plus worldwide shipping rather than
     buying. Assembling — gluing the rubbers onto the blade — is promised up
     front, not only in the ordering page, and the
     hero speaks as one person: this is a one-man shop, so it is "I", not
     "we", here and in the journey card under it (user: 「不要说我们，说我就
     行了」). Shipping moved to step 3, which now says "I buy the piece,
     assemble it and ship it to your door". Step 1 sends a link to something
     the shop does not stock (user: 「粘贴你想要买且我的店铺中没有的装备
     链接」), not "any product link, or pick a piece from the shelf" — the
     shelf underneath already sells what it has.

     The layout came from acebase.cc, but the hero's job did not stay there:
     this shop is a China proxy-buying service too (user: 「应该表达的是为用户
     提供从中国代购服务，而输入框应该是用户输入商品链接后，点击获取价格后，
     打开whatsapp聊天」), so a pasted product link + Get price opens WhatsApp
     with the link already in the message, and a plain word narrows the shelf
     below instead. The cards keep the shop's price and cart button, and the
     order itself still goes through WhatsApp. See
     docs/stylesheets/home-superbuy.css for the measured geometry and
     docs/javascripts/home-sb.js for the box and the pills.

     2026-11-13: the three-step sourcing card under the hero became the racket
     advisor (user: 「部分改成咨询窗口，大意就是用户输入乒乓球龄，是习惯近台
     还是中远台，正手体系还是反手体系，或正反手均衡等信息，我为客户提供球拍
     选购建议」). It took the journey card's slot — a white panel with a
     five-question form on the right and the intro on the left; the answer
     appears under the form with three priced rows and a WhatsApp hand-off
     carrying the answers. The sourcing steps moved off the card (they still
     live on /order/, linked in the aside).
     docs/javascripts/racket-advisor.js is the questions, the rules and the
     prices; its numbers mirror docs/catalog.md and must move when they do.

     The same day, second turn (user: 「将这部分去掉，将下面这部分替代它的
     位置」): the hero itself went — headline, meta line, the link box, Get
     price and the three chips — and the advisor band took its place at the
     top of the page. The advisor's title is now the page's only h1.
     home-sb.js (the link box's hand-off) is no longer loaded; the sourcing
     promise still lives on /order/, linked from the advisor's aside.

     Third turn, same day (「排版需要你重新优化，比如保留之前的背景图」, then
     「我想要整块背景+卡片浮在上面那种」): the hero photo is back as the
     band's full-bleed background — hero-dalu.webp with the 105deg gradient
     washed over it — and the 1040px white card floats on top. The questions
     sit in two columns inside the card and the result fills the card below
     them; no side media column.

     Fourth turn (2026-11-14, 「这个提交信息应该是一个多个步骤完成的，这样
     可以让这段内容变的更简洁」): the questions became a step-by-step flow.
     The fifth pass settled its shape (「将问题放在输入框内，让用户一步步做做
     选择就好了」): the current question sits inside a long input-style box,
     picking an option advances to the next question on its own, and the last
     screen is the notes line — a long text input inside the same box.

     Sixth turn, same day (「Grip和Budget for blade and rubbers 不要，只保留
     其它三个，然后不需要你给用户推荐，用户提交时，直接将内容通过whatsapp
     发送给我」): grip and budget went; the three remaining questions are
     球龄 / 站位 / 主力手. Nothing is recommended on the page — Send on
     WhatsApp opens the chat with the answers, and the form is swapped for a
     confirmation with Open WhatsApp and Change answers.

     Seventh turn: each question is a native dropdown (「将每一个问题变成下拉
     单选」) styled as the same long bar; choosing from it still advances to
     the next question, and a question reached with Back shows Continue.

     Every data-name and data-price is the string it was on the old grid, so a
     cart saved before the rebuild still matches its lines. The Qilin shoe
     keeps the title and photos its last edit gave it on 2026-11-07; the five
     frames are still 02, 04, 05, 06 and 07, with 02 as the cover. -->

<div class="mg-sb" markdown="0">

  <!-- Setup finder (2026-12-20): replaces the former Racket Advice block — the
       three-question recommendation flow lives inside the same hero card.
       The blade comparison table, hardness notes and FAQ moved to
       /guide/blade-rubber-pairing/. -->
  <section class="mg-sb-advisor mg-setup-finder" id="how">
    <div class="mg-sb-inner">
      <div class="mg-sb-advisor__card">
        <div class="mg-sb-advisor__content">
          <div class="mg-sb-advisor__intro">
            <p class="mg-sb-advisor__eyebrow">Racket Advice (Beta)</p>
            <h1 class="mg-sb-advisor__title">Table Tennis Blade &amp; Rubber Setup Finder</h1>
            <p class="mg-sb-advisor__lead">
              There is no single "best" racket—only the combination that reinforces your strengths and covers your weak spots. Answer 3 quick questions to find your ideal setup type. <a href="/guide/blade-rubber-pairing/">Read the full pairing guide &rarr;</a>
            </p>
            <noscript>
              <p class="mg-sb-advisor__aside">The setup finder needs JavaScript — or message me on WhatsApp and I'll ask the same questions.</p>
            </noscript>
          </div>

          <!-- 1. Interactive Setup Finder -->
          <form class="mg-adv-form" id="sf-form" novalidate>
          <div class="mg-adv-progress">
            <span class="mg-adv-progress__track" aria-hidden="true"><i id="sf-progress-fill"></i></span>
            <span class="mg-adv-progress__text" id="sf-step-label" aria-live="polite">Question 1 of 3 · Your Skill Level</span>
          </div>

          <div class="mg-adv-box">
            <div class="mg-adv-screen" data-step="level">
              <fieldset class="mg-adv-q">
                <legend class="mg-adv-question">What is your skill level?</legend>
                <select class="mg-adv-select" name="level">
                  <option value="" disabled selected>Choose one…</option>
                  <option value="A">Beginner</option>
                  <option value="B">Developing</option>
                  <option value="C">Self-Taught</option>
                  <option value="D">Advanced</option>
                </select>
                <ul class="mg-sf-option-notes">
                  <li><strong>Beginner:</strong> No formal training, slower rallies, mostly pushing/driving close to the table.</li>
                  <li><strong>Developing:</strong> Some structured training, decent strokes and tactics, building consistency.</li>
                  <li><strong>Self-Taught:</strong> Unorthodox/club player, lots of match experience, wins with placement &amp; touch.</li>
                  <li><strong>Advanced:</strong> Solid fundamentals, low unforced errors, comfortable in fast mid-distance rallies.</li>
                </ul>
              </fieldset>
            </div>

            <div class="mg-adv-screen" data-step="style" hidden>
              <fieldset class="mg-adv-q">
                <legend class="mg-adv-question">What is your primary playing style?</legend>
                <select class="mg-adv-select" name="style">
                  <option value="" disabled selected>Choose one…</option>
                  <option value="loop">Loop + Attack</option>
                  <option value="attack">Attack + Loop</option>
                  <option value="hit">Pure Flat Hit / Block</option>
                  <option value="def">Defense / Chopper</option>
                </select>
                <ul class="mg-sf-option-notes">
                  <li><strong>Loop + Attack:</strong> Mainly topspin loops, heavy spin, active acceleration on incoming balls.</li>
                  <li><strong>Attack + Loop:</strong> Flat hits &amp; blocks first, fast pace close to the table, occasional loops.</li>
                  <li><strong>Pure Flat Hit / Block:</strong> Minimal brushing/looping; attacks high balls and blocks/pushes low balls.</li>
                  <li><strong>Defense / Chopper:</strong> Rarely attacks; relies on blocking, chopping, placement, and opponent's pace.</li>
                </ul>
              </fieldset>
            </div>

            <div class="mg-adv-screen" data-step="focus" hidden>
              <fieldset class="mg-adv-q">
                <legend class="mg-adv-question">What do you want to enhance?</legend>
                <select class="mg-adv-select" name="focus">
                  <option value="" disabled selected>Choose one…</option>
                  <option value="control">Control &amp; Consistency</option>
                  <option value="balance">All-Round Balance</option>
                  <option value="power">Speed &amp; Top-End Power</option>
                </select>
                <ul class="mg-sf-option-notes">
                  <li><strong>Control &amp; Consistency:</strong> Better short game, easier spin generation, higher landing percentage.</li>
                  <li><strong>All-Round Balance:</strong> Smooth transition between control, spin, and attacking speed.</li>
                  <li><strong>Speed &amp; Top-End Power:</strong> Heavier shots, faster mid-distance counters, stronger finishing power.</li>
                </ul>
              </fieldset>
            </div>

            <div class="mg-adv-box__foot">
              <button class="mg-adv-back" type="button" hidden>Back</button>
              <p class="mg-adv-form__note" id="sf-note" aria-live="polite" hidden></p>
              <button class="mg-adv-next" type="button" hidden>Continue</button>
              <button class="mg-adv-submit" type="submit" hidden>Show my recommendation</button>
            </div>
          </div>
        </form>

        <div class="result-box" id="resultBox">
          <span class="result-badge" id="resBadge">Recommended Setup Type</span>
          <h2 class="result-title" id="resTitle"></h2>
          <p class="result-reason" id="resReason"></p>
          <div class="rec-grid">
            <div class="rec-item">
              <div class="rec-item-label">Blade Type</div>
              <div class="rec-item-value" id="resBlade"></div>
              <div class="rec-item-note" id="resBladeNote"></div>
            </div>
            <div class="rec-item">
              <div class="rec-item-label">Forehand (FH) Rubber</div>
              <div class="rec-item-value" id="resFH"></div>
              <div class="rec-item-note" id="resFHNote"></div>
            </div>
            <div class="rec-item">
              <div class="rec-item-label">Backhand (BH) Rubber</div>
              <div class="rec-item-value" id="resBH"></div>
              <div class="rec-item-note" id="resBHNote"></div>
            </div>
          </div>
          <div class="actions">
            <a class="btn-primary" id="resLink" href="/catalog/" target="_blank" rel="noopener">Browse Matching Setups on MyGear →</a>
            <a class="btn-secondary" id="resAdviceLink" href="https://wa.me/8618627156285" target="_blank" rel="noopener">Recommend specific blades &amp; rubbers on WhatsApp →</a>
            <button class="btn-reset" type="button" id="resetBtn">Change answers</button>
          </div>
        </div>

        <p class="mg-sf-footnote">
          Need help picking specific equipment? Explore curated pro &amp; amateur configurations in <a href="#gear">Popular setups</a>.
        </p>
        </div>
      </div>
    </div>
  </section>

  <!-- 2026-12-09 (user: 「点击 blades 之后，自动跳转到
       http://192.168.31.188:8011/popular-gear/ 页面并筛选出 blades」): the
       Blades banner opens the Popular shelf with ?type=blade, and
       popular-gear.js starts on that Type. Production used to redirect
       /blades/ to /popular-gear/ without the filter; now the banner skips
       the draft page altogether. -->
  <!-- 2026-12-09 (user: 「将 https://mygear.top/add-ons/ 的商品移至
       https://mygear.top/catalog/，删除 add-ons目录」): /add-ons/ is gone,
       and its cards are add-on rows in the Catalog. The fifth banner keeps its
       label — the Catalog's Type filter still calls the category Add-ons — and
       opens /popular-gear/?type=add-on (2026-12-09 follow-up: 「rubbers 和
       add-ons 也同样处理」), the same filtered shelf the Blades banner uses.
       The five add-ons on that shelf are the marked ones; the full thirteen
       stay in the Catalog. -->
  <section class="mg-sb-features">
    <div class="mg-sb-inner">
      <div class="mg-sb-features__grid">
        <a class="mg-sb-feature mg-sb-feature--blades" href="/popular-gear/?type=blade">
          <span class="mg-sb-feature__text">
            <span class="mg-sb-feature__eyebrow">Catalogue</span>
            <span class="mg-sb-feature__title">Blades</span>
          </span>
          <span class="mg-sb-feature__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </a>
        <a class="mg-sb-feature mg-sb-feature--rubbers" href="/popular-gear/?type=rubber">
          <span class="mg-sb-feature__text">
            <span class="mg-sb-feature__eyebrow">Catalogue</span>
            <span class="mg-sb-feature__title">Rubbers</span>
          </span>
          <span class="mg-sb-feature__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </a>
        <a class="mg-sb-feature mg-sb-feature--preowned" href="/pre-owned/">
          <span class="mg-sb-feature__text">
            <span class="mg-sb-feature__eyebrow">Catalogue</span>
            <span class="mg-sb-feature__title">Pre-owned</span>
          </span>
          <span class="mg-sb-feature__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </a>
        <a class="mg-sb-feature mg-sb-feature--addons" href="/popular-gear/?type=add-on">
          <span class="mg-sb-feature__text">
            <span class="mg-sb-feature__eyebrow">Catalogue</span>
            <span class="mg-sb-feature__title">Add-ons</span>
          </span>
          <span class="mg-sb-feature__go" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        </a>
      </div>
    </div>
  </section>

  <section class="mg-sb-discovery" id="gear">
    <div class="mg-sb-inner">
      <header class="mg-sb-discovery__head">
        <h2 class="mg-sb-discovery__title">Popular setups</h2>
        <a class="mg-sb-chat" href="https://wa.me/8618627156285?text=Hello%2C%20I%27d%20like%20advice%20on%20a%20player%27s%20setup.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A">Open live chat</a>
      </header>

      <!-- The fourteen player cards (user, 2026-11-12: 「将setups的内容
           移至原来的 Popular add-ons，并更名 为 热门配置（英文）」). They were
           copies of /setups/ until the user deleted that page the same day
           (「删除 http://127.0.0.1:8001/setups/」) — these are the cards' only
           home now, so a new player setup is added here and nowhere else.
           What survives from the copy is the geometry: `sizes` names the
           band's 389px card (three a row, see home-superbuy.css) and the
           titles are h3s, because this band's own h2 covers them.

           The lead line under the title went the same day (user: 「The blades
           and rubbers today's top players actually use — every line priced,
           and one tap opens the chat with the whole setup in the message.」
           去掉): the title now goes straight to the cards. `.mg-sb-discovery__lead`
           stays in home-superbuy.css, unused. -->
      <div class="mg-card-grid" markdown="0">

  <article class="mg-card mg-card--player">
    <div class="mg-card__media">
      <img src="/images/sora-matsushima/cover.thumb.webp" data-full-src="/images/sora-matsushima/cover.webp" srcset="/images/sora-matsushima/cover.thumb-480.webp 480w, /images/sora-matsushima/cover.thumb.webp 720w, /images/sora-matsushima/cover.thumb-1000.webp 1000w, /images/sora-matsushima/cover.webp 1200w" sizes="(max-width: 767.98px) 88vw, (max-width: 1023.98px) 31vw, 389px" alt="Sora Matsushima mid-stroke in a pink shirt with both hands on his racket" loading="lazy" decoding="async" data-gallery="/images/butterfly-fan-zhendong-alc/03.jpg|Butterfly Fan Zhendong ALC blade face up on its box,/images/dignics-09c/01.jpg|Butterfly Dignics 09C rubber sheets in red and black,/images/zyre-03/01.jpg|Butterfly ZYRE-03 rubber sheets in red and black,/images/sora-matsushima/shoes.webp|Butterfly Lezoline Revalis table tennis shoe in red,/images/sora-matsushima/shirt.webp|Butterfly Elista 10 shirt in pink and black">
    </div>
    <div class="mg-card__copy">      <h3 class="mg-card__title">Sora Matsushima's setup</h3>
      <p class="mg-card__desc mg-card__desc--lines">
        <span class="mg-card__line">Butterfly Fan Zhendong ALC / <span class="mg-card__line-price">$159</span></span>
        <span class="mg-card__line">Butterfly Dignics 09C / <span class="mg-card__line-price">$73</span></span>
        <span class="mg-card__line">Butterfly ZYRE-03 / <span class="mg-card__line-price">$88</span></span>
      </p>
      <p class="mg-card__more mg-card__more--split">
        <a class="mg-card__ask" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Fan%20Zhendong%20ALC%20with%20Dignics%2009C%20and%20ZYRE-03.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">Ask about this setup</a>
      </p>
    </div>
  </article>

  <article class="mg-card mg-card--player">
    <div class="mg-card__media">
      <img src="/images/wang-chuqin/cover.thumb.webp" data-full-src="/images/wang-chuqin/cover.webp" srcset="/images/wang-chuqin/cover.thumb-480.webp 480w, /images/wang-chuqin/cover.thumb.webp 720w, /images/wang-chuqin/cover.thumb-1000.webp 1000w, /images/wang-chuqin/cover.webp 1200w" sizes="(max-width: 767.98px) 88vw, (max-width: 1023.98px) 31vw, 389px" alt="Wang Chuqin seen from behind, arms raised to the crowd, China shirt reading Wang C.Q." loading="lazy" decoding="async" data-gallery="/images/dhs-q968-hurricane-king-national/01.jpg|DHS Q968 blade face up with the Hurricane King badge on the handle,/images/wang-chuqin/forehand.webp|DHS Hurricane 3 National blue sponge rubber in its box,/images/wang-chuqin/backhand.webp|DHS Hurricane 8 rubber in its box">
    </div>
    <div class="mg-card__copy">      <h3 class="mg-card__title">Wang Chuqin's setup</h3>
      <p class="mg-card__desc mg-card__desc--lines">
        <span class="mg-card__line">DHS Q968 / <span class="mg-card__line-price">$320</span></span>
        <span class="mg-card__line">DHS Hurricane 3 National / <span class="mg-card__line-price">$50</span></span>
        <span class="mg-card__line">DHS Hurricane 8 / <span class="mg-card__line-price">$26</span></span>
      </p>
      <p class="mg-card__more mg-card__more--split">
        <a class="mg-card__ask" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20DHS%20Q968%20with%20Hurricane%203%20National%20blue%20sponge%20and%20Hurricane%208.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">Ask about this setup</a>
      </p>
    </div>
  </article>

  <article class="mg-card mg-card--player">
    <div class="mg-card__media">
      <img src="/images/tomokazu-harimoto/cover.thumb.webp" data-full-src="/images/tomokazu-harimoto/cover.webp" srcset="/images/tomokazu-harimoto/cover.thumb-240.webp 240w, /images/tomokazu-harimoto/cover.thumb-480.webp 480w, /images/tomokazu-harimoto/cover.thumb.webp 720w, /images/tomokazu-harimoto/cover.webp 762w" sizes="(max-width: 767.98px) 88vw, (max-width: 1023.98px) 31vw, 389px" alt="Tomokazu Harimoto shouting in a pink ANA Japan shirt" width="762" height="508" loading="lazy" decoding="async" data-gallery="/images/tomokazu-harimoto/blade.webp|Butterfly Harimoto Tomokazu Innerforce Super ALC blade face up with the blue handle,/images/zyre-03/01.jpg|Butterfly ZYRE-03 rubber sheets in red and black,/images/tomokazu-harimoto/shoes.webp|Butterfly Lezoline Rifones table tennis shoe in black red and yellow,/images/tomokazu-harimoto/shirt.webp|Butterfly Jemelio shirts in black red and blue">
    </div>
    <div class="mg-card__copy">      <h3 class="mg-card__title">Tomokazu Harimoto's setup</h3>
      <p class="mg-card__desc mg-card__desc--lines">
        <span class="mg-card__line">Butterfly Harimoto Innerforce Super ALC / <span class="mg-card__line-price">$168</span></span>
        <span class="mg-card__line">Butterfly ZYRE-03 · Both Sides / <span class="mg-card__line-price">$88</span></span>
      </p>
      <p class="mg-card__more mg-card__more--split">
        <a class="mg-card__ask" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Harimoto%20Innerforce%20Super%20ALC%20with%20ZYRE-03%20on%20both%20sides.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">Ask about this setup</a>
      </p>
    </div>
  </article>

  <article class="mg-card mg-card--player">
    <div class="mg-card__media">
      <img src="/images/dang-qiu/cover.thumb.webp" data-full-src="/images/dang-qiu/cover.webp" srcset="/images/dang-qiu/cover.thumb-240.webp 240w, /images/dang-qiu/cover.thumb-480.webp 480w, /images/dang-qiu/cover.thumb.webp 720w, /images/dang-qiu/cover.thumb-1000.webp 1000w, /images/dang-qiu/cover.webp 1080w" sizes="(max-width: 767.98px) 88vw, (max-width: 1023.98px) 31vw, 389px" alt="Dang Qiu mid-stroke in a red LIEBHERR shirt and a red headband, racket raised" width="1080" height="720" loading="lazy" decoding="async" data-gallery="/images/dang-qiu/rubber.webp|Butterfly Dignics 09C rubber box">
    </div>
    <div class="mg-card__copy">      <h3 class="mg-card__title">Dang Qiu's setup</h3>
      <p class="mg-card__desc mg-card__desc--lines">
        <span class="mg-card__line">Butterfly Timo Boll ALC / <span class="mg-card__line-price">$133</span></span>
        <span class="mg-card__line">Butterfly Dignics 09C · Both Sides / <span class="mg-card__line-price">$73</span></span>
      </p>
      <p class="mg-card__more mg-card__more--split">
        <a class="mg-card__ask" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Dignics%2009C%20on%20both%20sides%20of%20a%20penhold%20blade.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">Ask about this setup</a>
      </p>
    </div>
  </article>

  <article class="mg-card mg-card--player">
    <div class="mg-card__media">
      <img src="/images/patrick-franziska/cover.thumb.webp" data-full-src="/images/patrick-franziska/cover.webp" srcset="/images/patrick-franziska/cover.thumb-240.webp 240w, /images/patrick-franziska/cover.thumb-480.webp 480w, /images/patrick-franziska/cover.thumb.webp 720w, /images/patrick-franziska/cover.thumb-1000.webp 1000w, /images/patrick-franziska/cover.webp 1080w" sizes="(max-width: 767.98px) 88vw, (max-width: 1023.98px) 31vw, 389px" alt="Patrick Franziska from behind in a blue shirt with his name and the Butterfly mark, arms raised with his racket and a bundle of shirts" width="1080" height="720" loading="lazy" decoding="async" data-gallery="/images/patrick-franziska/blade.webp|Butterfly Franziska Innerforce ZLC blade face up with the dark handle,/images/zyre-03/01.jpg|Butterfly ZYRE-03 rubber sheets in red and black,/images/dignics-09c/01.jpg|Butterfly Dignics 09C rubber sheets in red and black">
    </div>
    <div class="mg-card__copy">      <h3 class="mg-card__title">Patrick Franziska's setup</h3>
      <p class="mg-card__desc mg-card__desc--lines">
        <span class="mg-card__line">Butterfly Franziska Innerforce ZLC / <span class="mg-card__line-price">$216</span></span>
        <span class="mg-card__line">Butterfly ZYRE-03 / <span class="mg-card__line-price">$88</span></span>
        <span class="mg-card__line">Butterfly Dignics 09C / <span class="mg-card__line-price">$73</span></span>
      </p>
      <p class="mg-card__more mg-card__more--split">
        <a class="mg-card__ask" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Franziska%20Innerforce%20ZLC%20with%20ZYRE-03%20on%20the%20forehand%20and%20Dignics%2009C%20on%20the%20backhand.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">Ask about this setup</a>
      </p>
    </div>
  </article>

  <article class="mg-card mg-card--player">
    <div class="mg-card__media">
      <img src="/images/felix-lebrun/cover.thumb.webp" data-full-src="/images/felix-lebrun/cover.webp" srcset="/images/felix-lebrun/cover.thumb-240.webp 240w, /images/felix-lebrun/cover.thumb-480.webp 480w, /images/felix-lebrun/cover.thumb.webp 720w, /images/felix-lebrun/cover.thumb-1000.webp 1000w, /images/felix-lebrun/cover.webp 1200w" sizes="(max-width: 767.98px) 88vw, (max-width: 1023.98px) 31vw, 389px" alt="Félix Lebrun shouting in glasses and a pink, yellow and blue Tibhar shirt, racket in hand" width="1200" height="800" loading="lazy" decoding="async" data-gallery="/images/felix-lebrun/blade.webp|Tibhar Felix Lebrun Hyper Carbon blade face up with the red and blue handle,/images/felix-lebrun/rubber.webp|Tibhar Hybrid K3 Pro rubber box">
    </div>
    <div class="mg-card__copy">      <h3 class="mg-card__title">Félix Lebrun's setup</h3>
      <p class="mg-card__desc mg-card__desc--lines">
        <span class="mg-card__line">Tibhar Félix Lebrun Hyper Carbon / <span class="mg-card__line-price">$139</span></span>
        <span class="mg-card__line">Tibhar Hybrid K3 Pro · Both Sides / <span class="mg-card__line-price">$59</span></span>
      </p>
      <p class="mg-card__more mg-card__more--split">
        <a class="mg-card__ask" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Felix%20Lebrun%20Hyper%20Carbon%20with%20Hybrid%20K3%20Pro%20on%20both%20sides.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">Ask about this setup</a>
      </p>
    </div>
  </article>

  <article class="mg-card mg-card--player">
    <div class="mg-card__media">
      <img src="/images/lin-yun-ju/cover.thumb.webp" data-full-src="/images/lin-yun-ju/cover.webp" srcset="/images/lin-yun-ju/cover.thumb-240.webp 240w, /images/lin-yun-ju/cover.thumb-480.webp 480w, /images/lin-yun-ju/cover.thumb.webp 720w, /images/lin-yun-ju/cover.thumb-1000.webp 1000w, /images/lin-yun-ju/cover.webp 1080w" sizes="(max-width: 767.98px) 88vw, (max-width: 1023.98px) 31vw, 389px" alt="Lin Yun-Ju reaching across the table in a green and yellow shirt, the ball in the air in front of him" width="1080" height="720" loading="lazy" decoding="async" data-gallery="/images/lin-yun-ju/blade.webp|Butterfly Viscaria Super ALC blade face up with the blue-handled flared grip,/images/zyre-03/01.jpg|Butterfly ZYRE-03 rubber sheets in red and black,/images/dignics-05/01.jpg|Butterfly Dignics 05 rubber sheets in red and black">
    </div>
    <div class="mg-card__copy">      <h3 class="mg-card__title">Lin Yun-Ju's setup</h3>
      <p class="mg-card__desc mg-card__desc--lines">
        <span class="mg-card__line">Butterfly Viscaria Super ALC / <span class="mg-card__line-price">$208</span></span>
        <span class="mg-card__line">Butterfly ZYRE-03 / <span class="mg-card__line-price">$88</span></span>
        <span class="mg-card__line">Butterfly Dignics 05 / <span class="mg-card__line-price">$68</span></span>
      </p>
      <p class="mg-card__more mg-card__more--split">
        <a class="mg-card__ask" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Viscaria%20Super%20ALC%20with%20ZYRE-03%20on%20the%20forehand%20and%20Dignics%2005%20on%20the%20backhand.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">Ask about this setup</a>
      </p>
    </div>
  </article>

  <article class="mg-card mg-card--player">
    <div class="mg-card__media">
      <img src="/images/truls-moregardh/cover.thumb.webp" data-full-src="/images/truls-moregardh/cover.webp" srcset="/images/truls-moregardh/cover.thumb-240.webp 240w, /images/truls-moregardh/cover.thumb-480.webp 480w, /images/truls-moregardh/cover.thumb.webp 720w, /images/truls-moregardh/cover.thumb-1000.webp 1000w, /images/truls-moregardh/cover.webp 1200w" sizes="(max-width: 767.98px) 88vw, (max-width: 1023.98px) 31vw, 389px" alt="Truls Moregardh in a blue Sweden shirt, fist raised and racket in his other hand" width="1200" height="800" loading="lazy" decoding="async" data-gallery="/images/price-list/blades/stiga-cybershape-carbon-cwt-truls.jpg|STIGA Cybershape Carbon blade in its Truls Moregardh Edition hexagonal face up,/images/truls-moregardh/rubber.webp|STIGA Helix Platinum XH rubber box">
    </div>
    <div class="mg-card__copy">      <h3 class="mg-card__title">Truls Möregårdh's setup</h3>
      <p class="mg-card__desc mg-card__desc--lines">
        <span class="mg-card__line">STIGA Cybershape Carbon / <span class="mg-card__line-price">$232</span></span>
        <span class="mg-card__line">STIGA Helix Platinum XH · Both Sides / <span class="mg-card__line-price">$65</span></span>
      </p>
      <p class="mg-card__more mg-card__more--split">
        <a class="mg-card__ask" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Cybershape%20Carbon%20with%20Helix%20Platinum%20XH%20on%20both%20sides.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">Ask about this setup</a>
      </p>
    </div>
  </article>

  <article class="mg-card mg-card--player">
    <div class="mg-card__media">
      <img src="/images/hugo-calderano/cover.thumb.webp" data-full-src="/images/hugo-calderano/cover.webp" srcset="/images/hugo-calderano/cover.thumb-240.webp 240w, /images/hugo-calderano/cover.thumb-480.webp 480w, /images/hugo-calderano/cover.thumb.webp 720w, /images/hugo-calderano/cover.thumb-1000.webp 1000w, /images/hugo-calderano/cover.webp 1200w" sizes="(max-width: 767.98px) 88vw, (max-width: 1023.98px) 31vw, 389px" alt="Hugo Calderano with his fist raised in a blue and green shirt, racket down at his side" width="1200" height="800" loading="lazy" decoding="async" data-gallery="/images/hugo-calderano/blade.webp|XIOM Hugo Hyper Axylium blade face up with the blue handle,/images/hugo-calderano/forehand.webp|Joola Trinity Charged rubber in its green box,/images/hugo-calderano/backhand.webp|Joola Trinity Dynamic rubber in its green box,/images/hugo-calderano/shirt.webp|Polo Tempo table tennis polo in navy and in black">
    </div>
    <div class="mg-card__copy">      <h3 class="mg-card__title">Hugo Calderano's setup</h3>
      <p class="mg-card__desc mg-card__desc--lines">
        <span class="mg-card__line">XIOM Hugo Hyper Axylium / <span class="mg-card__line-price mg-card__line-price--ask">Price on request</span></span>
        <span class="mg-card__line">Joola Trinity Charged / <span class="mg-card__line-price">$62</span></span>
        <span class="mg-card__line">Joola Trinity Dynamic / <span class="mg-card__line-price">$62</span></span>
      </p>
      <p class="mg-card__more mg-card__more--split">
        <a class="mg-card__ask" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Hyper%20Axylium%20with%20Trinity%20Charged%20on%20the%20forehand%20and%20Trinity%20Dynamic%20on%20the%20backhand.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">Ask about this setup</a>
      </p>
    </div>
  </article>

  <article class="mg-card mg-card--player">
    <div class="mg-card__media">
      <img src="/images/lin-shidong/cover.thumb.webp" data-full-src="/images/lin-shidong/cover.webp" srcset="/images/lin-shidong/cover.thumb-240.webp 240w, /images/lin-shidong/cover.thumb-480.webp 480w, /images/lin-shidong/cover.thumb.webp 720w, /images/lin-shidong/cover.thumb-1000.webp 1000w, /images/lin-shidong/cover.webp 1200w" sizes="(max-width: 767.98px) 88vw, (max-width: 1023.98px) 31vw, 389px" alt="Lin Shidong close up in China's blue shirt, reaching past the ball" width="1200" height="800" loading="lazy" decoding="async" data-gallery="/images/lin-shidong/forehand.webp|DHS Hurricane 3 Neo rubber box,/images/dignics-09c/01.jpg|Butterfly Dignics 09C rubber sheets in red and black">
    </div>
    <div class="mg-card__copy">      <h3 class="mg-card__title">Lin Shidong's setup</h3>
      <p class="mg-card__desc mg-card__desc--lines">
        <span class="mg-card__line">Butterfly Viscaria Golden / <span class="mg-card__line-price mg-card__line-price--ask">Price on request</span></span>
        <span class="mg-card__line">DHS Hurricane 3 Neo / <span class="mg-card__line-price">$21</span></span>
        <span class="mg-card__line">Butterfly Dignics 09C / <span class="mg-card__line-price">$73</span></span>
      </p>
      <p class="mg-card__more mg-card__more--split">
        <a class="mg-card__ask" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Viscaria%20with%20Hurricane%203%20Neo%20on%20the%20forehand%20and%20Dignics%2009C%20on%20the%20backhand.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">Ask about this setup</a>
      </p>
    </div>
  </article>

  <article class="mg-card mg-card--player">
    <div class="mg-card__media">
      <img src="/images/fan-zhendong/cover.thumb.webp" data-full-src="/images/fan-zhendong/cover.webp" srcset="/images/fan-zhendong/cover.thumb-240.webp 240w, /images/fan-zhendong/cover.thumb-480.webp 480w, /images/fan-zhendong/cover.thumb.webp 720w, /images/fan-zhendong/cover.thumb-1000.webp 1000w, /images/fan-zhendong/cover.webp 1200w" sizes="(max-width: 767.98px) 88vw, (max-width: 1023.98px) 31vw, 389px" alt="Fan Zhendong seen from behind on the Paris table, arms flung wide with his racket in one hand" width="1200" height="800" loading="lazy" decoding="async" data-gallery="/images/butterfly-fan-zhendong-alc/03.webp|Butterfly Fan Zhendong ALC blade face up on its box,/images/stock-rubbers/neo-h3-national-blue.jpg|DHS Hurricane 3 National blue sponge rubber in its sealed packet,/images/dignics-09c/01.jpg|Butterfly Dignics 09C rubber sheets in red and black">
    </div>
    <div class="mg-card__copy">      <h3 class="mg-card__title">Fan Zhendong's setup</h3>
      <p class="mg-card__desc mg-card__desc--lines">
        <span class="mg-card__line">Butterfly Fan Zhendong ALC / <span class="mg-card__line-price">$159</span></span>
        <span class="mg-card__line">DHS Hurricane 3 National / <span class="mg-card__line-price">$50</span></span>
        <span class="mg-card__line">Butterfly Dignics 09C / <span class="mg-card__line-price">$73</span></span>
      </p>
      <p class="mg-card__more mg-card__more--split">
        <a class="mg-card__ask" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Fan%20Zhendong%20ALC%20with%20Hurricane%203%20National%20on%20the%20forehand%20and%20Dignics%2009C%20on%20the%20backhand.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">Ask about this setup</a>
      </p>
    </div>
  </article>

  <article class="mg-card mg-card--player">
    <div class="mg-card__media">
      <img src="/images/zhou-qihao/cover.thumb.webp" data-full-src="/images/zhou-qihao/cover.webp" srcset="/images/zhou-qihao/cover.thumb-240.webp 240w, /images/zhou-qihao/cover.thumb-480.webp 480w, /images/zhou-qihao/cover.thumb.webp 720w, /images/zhou-qihao/cover.thumb-1000.webp 1000w, /images/zhou-qihao/cover.webp 1200w" sizes="(max-width: 767.98px) 88vw, (max-width: 1023.98px) 31vw, 389px" alt="Zhou Qihao serving with his racket raised above his head and the ball in front of his face" width="1200" height="800" loading="lazy" decoding="async" data-gallery="/images/double-fish-zhou-qihao-project-z/01.webp|Double Fish Zhou Qihao Project Z blade face with his name and signature,/images/stock-rubbers/neo-h3-national-blue.jpg|DHS Hurricane 3 National blue sponge rubber in its sealed packet,/images/dignics-09c/01.jpg|Butterfly Dignics 09C rubber sheets in red and black">
    </div>
    <div class="mg-card__copy">      <h3 class="mg-card__title">Zhou Qihao's setup</h3>
      <p class="mg-card__desc mg-card__desc--lines">
        <span class="mg-card__line">Double Fish Zhou Qihao Project Z / <span class="mg-card__line-price">$99</span></span>
        <span class="mg-card__line">DHS Neo Hurricane 3 National / <span class="mg-card__line-price">$50</span></span>
        <span class="mg-card__line">Butterfly Dignics 09C / <span class="mg-card__line-price">$73</span></span>
      </p>
      <p class="mg-card__more mg-card__more--split">
        <a class="mg-card__ask" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Zhou%20Qihao%20Project%20Z%20with%20Neo%20Hurricane%203%20National%20on%20the%20forehand%20and%20Dignics%2009C%20on%20the%20backhand.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">Ask about this setup</a>
      </p>
    </div>
  </article>

  <article class="mg-card mg-card--player">
    <div class="mg-card__media">
      <img src="/images/wen-ruibo/cover.thumb.webp" data-full-src="/images/wen-ruibo/cover.webp" srcset="/images/wen-ruibo/cover.thumb-240.webp 240w, /images/wen-ruibo/cover.thumb-480.webp 480w, /images/wen-ruibo/cover.thumb.webp 720w, /images/wen-ruibo/cover.thumb-1000.webp 1000w, /images/wen-ruibo/cover.webp 1068w" sizes="(max-width: 767.98px) 88vw, (max-width: 1023.98px) 31vw, 389px" alt="Wen Ruibo tossing the ball up to serve with his eyes on it and a dark purple hall behind him" width="1068" height="712" loading="lazy" decoding="async" data-gallery="/images/wen-ruibo/blade.webp|Stiga Luma Hybrid Carbon blade with the STIGA badge on the face,/images/stock-rubbers/neo-h3-national-blue.jpg|DHS Hurricane 3 National blue sponge rubber in its sealed packet,/images/wen-ruibo/backhand.webp|Stiga DNA Hybrid XH rubber in its box">
    </div>
    <div class="mg-card__copy">      <h3 class="mg-card__title">Wen Ruibo's setup</h3>
      <p class="mg-card__desc mg-card__desc--lines">
        <span class="mg-card__line">Stiga Luma Hybrid Carbon / <span class="mg-card__line-price">$150</span></span>
        <span class="mg-card__line">DHS Neo Hurricane 3 National / <span class="mg-card__line-price">$50</span></span>
        <span class="mg-card__line">Stiga DNA Hybrid XH / <span class="mg-card__line-price">$38</span></span>
      </p>
      <p class="mg-card__more mg-card__more--split">
        <a class="mg-card__ask" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20Stiga%20Luma%20Hybrid%20Carbon%20with%20Neo%20Hurricane%203%20National%20on%20the%20forehand%20and%20DNA%20Hybrid%20XH%20on%20the%20backhand.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">Ask about this setup</a>
      </p>
    </div>
  </article>

  <article class="mg-card mg-card--player">
    <div class="mg-card__media">
      <img src="/images/li-tianyang/cover.thumb.webp" data-full-src="/images/li-tianyang/cover.webp" srcset="/images/li-tianyang/cover.thumb-240.webp 240w, /images/li-tianyang/cover.thumb-480.webp 480w, /images/li-tianyang/cover.thumb.webp 720w, /images/li-tianyang/cover.thumb-1000.webp 1000w, /images/li-tianyang/cover.webp 1242w" sizes="(max-width: 767.98px) 88vw, (max-width: 1023.98px) 31vw, 389px" alt="Li Tianyang mid-stroke in a black and purple shirt with his racket low and his free arm stretched out" width="1242" height="828" loading="lazy" decoding="async" data-gallery="/images/price-list/blades/dhs-classic-08x.jpg|DHS Classic 08X blade with the 08 badge on the handle,/images/stock-rubbers/neo-h3-national-blue.jpg|DHS Hurricane 3 National blue sponge rubber in its sealed packet,/images/li-tianyang/backhand.webp|Friendship 729 802-40 short pimples rubber in its packet">
    </div>
    <div class="mg-card__copy">      <h3 class="mg-card__title">Li Tianyang's setup</h3>
      <p class="mg-card__desc mg-card__desc--lines">
        <span class="mg-card__line">DHS Classic 08X / <span class="mg-card__line-price">$50</span></span>
        <span class="mg-card__line">DHS Neo Hurricane 3 National / <span class="mg-card__line-price">$50</span></span>
        <span class="mg-card__line">Friendship 729 802-40 / <span class="mg-card__line-price">$19</span></span>
      </p>
      <p class="mg-card__more mg-card__more--split">
        <a class="mg-card__ask" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20DHS%20Classic%2008X%20with%20Neo%20Hurricane%203%20National%20on%20the%20forehand%20and%20Friendship%20729%20802-40%20on%20the%20backhand.%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">Ask about this setup</a>
      </p>
    </div>
  </article>

      </div>
    </div>
  </section>

</div>

<!-- Christmas – New Year gift popup (2026-12-24). Home page only; styled in
     stylesheets/holiday-popup.css and shown once per browser by
     javascripts/holiday-popup.js. -->
<div class="mg-holiday" id="mg-holiday" markdown="0" hidden>
  <div class="mg-holiday__backdrop" data-mg-holiday-close></div>
  <div class="mg-holiday__dialog" role="dialog" aria-modal="true" aria-labelledby="mg-holiday-title" aria-describedby="mg-holiday-copy">
    <button type="button" class="mg-holiday__close" data-mg-holiday-close aria-label="Close holiday offer">
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>
    </button>
    <div class="mg-holiday__media">
      <img src="/images/add-ons/dhs-3-star-balls.thumb.webp" width="720" height="720" alt="A box of DHS 3-star table tennis balls with six balls in front" loading="eager" decoding="async">
    </div>
    <div class="mg-holiday__copy">
      <p class="mg-holiday__eyebrow">Christmas – New Year Offer · Dec 25 – Jan 1</p>
      <h2 class="mg-holiday__title" id="mg-holiday-title">Free DHS 3-Star Balls with Every Order</h2>
      <p class="mg-holiday__text" id="mg-holiday-copy">Place any order of any amount between Christmas and New Year, and I will include a free box of DHS 3-star table tennis balls in your parcel.</p>
      <p class="mg-holiday__note">Any order value · No minimum spend</p>
      <div class="mg-holiday__actions">
        <a class="mg-holiday__cta" href="/catalog/">Browse the catalog <span aria-hidden="true">&rarr;</span></a>
        <a class="mg-holiday__link" href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20to%20order%20with%20the%20Christmas%20%E2%80%93%20New%20Year%20offer%20(free%20DHS%203-star%20balls).%0D%0A%0D%0AShip%20to%20(city%20%2F%20postal%20code)%3A%0D%0A%0D%0A" target="_blank" rel="noopener noreferrer">or ask on WhatsApp</a>
      </div>
    </div>
  </div>
</div>
