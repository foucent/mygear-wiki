---
icon: material/recycle-variant
source_url: https://mygear.top/product-category/pre-owned/
source_title: "Pre-owned"
imported: 2026-07-24
description: "Pre-owned table tennis blades with multi-angle photos, weights, and USD prices. Available stock on MyGear.Top."
hide:
  - toc
---

<!-- The hero band (photos, "MyGear.Top / Pre-owned" and the lead) was removed
     on 2026-11-28 (user: 「将 … 这一块整体去掉，将文字说明作为 tips 放在页面
     中」). Its one line of copy survives as the tip between the brand pills and
     the table; the pre-order form now opens the page. -->
<!-- Pre-order form (2026-11-28, user: 「将 /pre-owned/ 模仿 / 页面中的 Racket
     Advice 功能，为用户提供二手球拍的预定（型号、87/90/93 ±1 克重、备注或
     特殊要求）」). Like the home page's advisor it asks one question at a time
     — model, weight, notes — inside the same long box and hands the answers
     to WhatsApp; the reply and the stock search happen in the chat. FL is the
     only handle we take, so it is stated in the intro and no handle field is
     drawn. docs/javascripts/used-preorder.js holds the flow and the message. -->
<section class="mg-preorder" id="preorder" markdown="0">
  <div class="mg-preorder__card">
    <div class="mg-preorder__intro">
      <p class="mg-preorder__eyebrow">Pre-order a used blade</p>
      <h2 class="mg-preorder__title">Haven't found a used blade you like?</h2>
      <p class="mg-preorder__lead">Tell me the blade and the weight you play at; I'll look for one and reply on WhatsApp. For now, only <strong>popular models</strong> and <strong>FL</strong> handles are available.</p>
    </div>

    <form class="mg-adv-form mg-preorder__form" id="preorder-form" novalidate>
      <div class="mg-adv-progress">
        <span class="mg-adv-progress__track" aria-hidden="true"><i id="preorder-progress-fill"></i></span>
        <span class="mg-adv-progress__text" id="preorder-step-label" aria-live="polite">Question 1 of 2 · The blade</span>
      </div>

      <div class="mg-adv-box">
        <div class="mg-adv-screen" data-step="1">
          <label class="mg-adv-notes" for="preorder-model">
            <span class="mg-adv-question">Which model are you looking for?</span>
            <input type="text" id="preorder-model" name="model" list="preorder-models" maxlength="80" autocomplete="off" placeholder="e.g. DHS W968, Butterfly Viscaria, Fan ZD SALC" required>
          </label>
          <datalist id="preorder-models">
            <option value="DHS W968"></option>
            <option value="DHS Q968"></option>
            <option value="DHS S968"></option>
            <option value="DHS Hurricane King (Wang Chuqin)"></option>
            <option value="Butterfly Viscaria"></option>
            <option value="Butterfly Fan Zhendong ALC"></option>
            <option value="Butterfly Fan Zhendong SALC"></option>
            <option value="Butterfly Harimoto ALC"></option>
            <option value="Butterfly Harimoto SALC"></option>
            <option value="Butterfly Timo Boll ALC"></option>
            <option value="Butterfly Zhang Jike ALC"></option>
          </datalist>
        </div>

        <div class="mg-adv-screen" data-step="2" hidden>
          <fieldset class="mg-adv-q">
            <legend class="mg-adv-question">What weight do you play at?</legend>
            <select class="mg-adv-select" id="preorder-weight" name="weight">
              <option value="" disabled selected>Choose one…</option>
              <option value="87">87g (±1g)</option>
              <option value="90">90g (±1g)</option>
              <option value="93">93g (±1g)</option>
            </select>
          </fieldset>
        </div>

        <div class="mg-adv-screen" data-step="3" hidden>
          <label class="mg-adv-notes" for="preorder-notes">
            <span class="mg-adv-question">Anything else I should know? <em>(optional)</em></span>
            <textarea id="preorder-notes" name="notes" rows="3" maxlength="300" placeholder="Condition, code/era, original box, or anything else that matters to you…"></textarea>
          </label>
        </div>

        <div class="mg-adv-box__foot">
          <button class="mg-adv-back" type="button" hidden>Back</button>
          <p class="mg-adv-form__note" id="preorder-note" aria-live="polite" hidden></p>
          <button class="mg-adv-next" type="button" hidden>Continue</button>
          <button class="mg-adv-submit" type="submit" hidden>Send on WhatsApp</button>
        </div>
      </div>
    </form>

    <div class="mg-adv-result" id="preorder-result" hidden aria-live="polite">
      <p class="mg-adv-result__eyebrow">One more step</p>
      <h2 class="mg-adv-result__title">Send your pre-order on WhatsApp</h2>
      <p class="mg-adv-result__lead">The chat opens with your details already written in.</p>
      <div class="mg-adv-result__actions">
        <a class="mg-adv-result__chat" id="preorder-chat" href="https://wa.me/8618627156285" target="_blank" rel="noopener">Open WhatsApp</a>
        <button class="mg-adv-result__again" id="preorder-again" type="button">Edit request</button>
      </div>
    </div>
  </div>
</section>

<div class="mg-shop-pills" id="pre-owned-pills" data-grid="pre-owned-grid"
     role="group" aria-label="Filter pre-owned blades by brand" markdown="0">
  <button type="button" class="mg-shop-pill is-active" data-category="all" aria-pressed="true">All</button>
  <button type="button" class="mg-shop-pill" data-category="butterfly" aria-pressed="false">Butterfly</button>
  <button type="button" class="mg-shop-pill" data-category="dhs" aria-pressed="false">DHS</button>
  <button type="button" class="mg-shop-pill" data-category="stiga" aria-pressed="false">Stiga</button>
  <button type="button" class="mg-shop-pill" data-category="victas" aria-pressed="false">Victas</button>
  <button type="button" class="mg-shop-pill" data-category="xiom" aria-pressed="false">Xiom</button>
  <button type="button" class="mg-shop-pill" data-category="nittaku" aria-pressed="false">Nittaku</button>
  <button type="button" class="mg-shop-pill" data-category="more" aria-pressed="false">More</button>
</div>

<div class="admonition tip">
  <p class="admonition-title">Tip</p>
  <p>This page mainly showcases cost-effective or collectible pre-owned blades. Stock is limited and updates may be delayed — please contact me to confirm availability before purchasing.</p>
</div>

<!-- Three states, all read off the row (2026-11-12): plain rows are in stock;
     a row whose price cell holds <del> is sold — preowned-grid.js draws it
     muted, with an OUT OF STOCK label and a Find Similar button; a tr carrying
     data-reserved="<region>" is held for a buyer — tan RESERVED badge, a note
     naming the region, no cart button. Only one listing is reserved today. -->
<div class="mg-price-table mg-price-table--preowned mg-price-table--nopager" markdown="0" data-shelf="1">
<table>
  <thead>
    <tr>
      <th></th>
      <th>Product</th>
      <th style="text-align:right">Price (USD)</th>
    </tr>
  </thead>
  <tbody>
<tr data-added="2026-12-20" data-category="butterfly">
      <td><img src="/images/butterfly-kong-linghui-arylate-carbon-no-code-old-iron-tag-fl/01.thumb.webp" data-full-src="/images/butterfly-kong-linghui-arylate-carbon-no-code-old-iron-tag-fl/01.jpg" alt="Kong Linghui Arylate Carbon | No-Code | Old Iron Tag | FL" loading="lazy" data-gallery="/images/butterfly-kong-linghui-arylate-carbon-no-code-old-iron-tag-fl/01.jpg,/images/butterfly-kong-linghui-arylate-carbon-no-code-old-iron-tag-fl/02.jpg,/images/butterfly-kong-linghui-arylate-carbon-no-code-old-iron-tag-fl/03.jpg,/images/butterfly-kong-linghui-arylate-carbon-no-code-old-iron-tag-fl/04.jpg,/images/butterfly-kong-linghui-arylate-carbon-no-code-old-iron-tag-fl/05.jpg,/images/butterfly-kong-linghui-arylate-carbon-no-code-old-iron-tag-fl/06.jpg,/images/butterfly-kong-linghui-arylate-carbon-no-code-old-iron-tag-fl/07.jpg,/images/butterfly-kong-linghui-arylate-carbon-no-code-old-iron-tag-fl/08.jpg"></td>
      <td>Kong Linghui Arylate Carbon | No-Code | Old Iron Tag | FL</td>
      <td style="text-align:right">$230</td>
    </tr>
<tr data-added="2026-12-18" data-category="butterfly">
      <td><img src="/images/viscaria-y-code-cn-fl-88g/01.thumb.webp" data-full-src="/images/viscaria-y-code-cn-fl-88g/01.jpg" alt="Viscaria | Y-Code | CN | FL | 88g" loading="lazy" data-gallery="/images/viscaria-y-code-cn-fl-88g/01.jpg,/images/viscaria-y-code-cn-fl-88g/02.jpg,/images/viscaria-y-code-cn-fl-88g/03.jpg,/images/viscaria-y-code-cn-fl-88g/04.jpg,/images/viscaria-y-code-cn-fl-88g/05.jpg,/images/viscaria-y-code-cn-fl-88g/06.jpg,/images/viscaria-y-code-cn-fl-88g/07.jpg,/images/viscaria-y-code-cn-fl-88g/08.jpg"></td>
      <td>Viscaria | Y-Code | CN | FL | 88g</td>
      <td style="text-align:right">$109</td>
    </tr>
<tr data-added="2026-12-18" data-category="butterfly">
      <td><img src="/images/viscaria-cn-old-t-code-91g/01.thumb.webp" data-full-src="/images/viscaria-cn-old-t-code-91g/01.jpg" alt="Viscaria | CN | Old T-Code | 91g" loading="lazy" data-gallery="/images/viscaria-cn-old-t-code-91g/01.jpg,/images/viscaria-cn-old-t-code-91g/02.jpg,/images/viscaria-cn-old-t-code-91g/03.jpg,/images/viscaria-cn-old-t-code-91g/04.jpg,/images/viscaria-cn-old-t-code-91g/05.jpg,/images/viscaria-cn-old-t-code-91g/06.jpg,/images/viscaria-cn-old-t-code-91g/07.jpg"></td>
      <td>Viscaria | CN | Old T-Code | 91g</td>
      <td style="text-align:right">$120</td>
    </tr>
<tr data-added="2026-12-17" data-category="dhs">
      <td><img src="/images/dhs-w968-ma-long-numbered-90g/01.thumb.webp" data-full-src="/images/dhs-w968-ma-long-numbered-90g/01.jpg" alt="DHS W968 | No.17 | 6mm | 90g" loading="lazy" data-gallery="/images/dhs-w968-ma-long-numbered-90g/01.jpg,/images/dhs-w968-ma-long-numbered-90g/02.jpg,/images/dhs-w968-ma-long-numbered-90g/03.jpg,/images/dhs-w968-ma-long-numbered-90g/04.jpg,/images/dhs-w968-ma-long-numbered-90g/05.jpg,/images/dhs-w968-ma-long-numbered-90g/06.jpg,/images/dhs-w968-ma-long-numbered-90g/07.jpg"></td>
      <td>DHS W968 | No.17 | 6mm | 90g</td>
      <td style="text-align:right">$150</td>
    </tr>
<tr data-added="2026-12-17" data-category="butterfly">
      <td><img src="/images/boll-spirit-cn-w-code/01.thumb.webp" data-full-src="/images/boll-spirit-cn-w-code/01.jpg" alt="Boll Spirit | CN | W-Code" loading="lazy" data-gallery="/images/boll-spirit-cn-w-code/01.jpg,/images/boll-spirit-cn-w-code/02.jpg,/images/boll-spirit-cn-w-code/03.jpg,/images/boll-spirit-cn-w-code/04.jpg,/images/boll-spirit-cn-w-code/05.jpg,/images/boll-spirit-cn-w-code/06.jpg,/images/boll-spirit-cn-w-code/07.jpg"></td>
      <td>Boll Spirit | CN | W-Code</td>
      <td style="text-align:right">$108</td>
    </tr>
<tr data-added="2026-12-14" data-category="butterfly">
      <td><img src="/images/viscaria-cn-m-code/01.thumb.webp" data-full-src="/images/viscaria-cn-m-code/01.jpg" alt="Viscaria | CN | M-code" loading="lazy" data-gallery="/images/viscaria-cn-m-code/01.jpg,/images/viscaria-cn-m-code/02.jpg,/images/viscaria-cn-m-code/03.jpg,/images/viscaria-cn-m-code/04.jpg,/images/viscaria-cn-m-code/05.jpg,/images/viscaria-cn-m-code/06.jpg"></td>
      <td>Viscaria | CN | M-code</td>
      <td style="text-align:right">$385</td>
    </tr>
<tr data-added="2026-12-09" data-category="dhs">
      <td><img src="/images/dhs-w968-no-07-88-5g/01.thumb.webp" data-full-src="/images/dhs-w968-no-07-88-5g/01.jpg" alt="DHS W968 | No.07 | 88.5g" loading="lazy" data-gallery="/images/dhs-w968-no-07-88-5g/01.jpg,/images/dhs-w968-no-07-88-5g/02.jpg,/images/dhs-w968-no-07-88-5g/03.jpg,/images/dhs-w968-no-07-88-5g/04.jpg,/images/dhs-w968-no-07-88-5g/05.jpg,/images/dhs-w968-no-07-88-5g/06.jpg,/images/dhs-w968-no-07-88-5g/07.jpg,/images/dhs-w968-no-07-88-5g/08.jpg,/images/dhs-w968-no-07-88-5g/09.jpg"></td>
      <td>DHS W968 | No.07 | 88.5g</td>
      <td style="text-align:right">$239</td>
    </tr>
<tr data-added="2026-12-09" data-category="dhs">
      <td><img src="/images/dhs-hurricane-ning-ding-ning-88g/02.thumb.webp" data-full-src="/images/dhs-hurricane-ning-ding-ning-88g/02.jpg" alt="DHS Hurricane Ning | Ding Ning Signature | 88g" loading="lazy" data-gallery="/images/dhs-hurricane-ning-ding-ning-88g/02.jpg,/images/dhs-hurricane-ning-ding-ning-88g/03.jpg,/images/dhs-hurricane-ning-ding-ning-88g/04.jpg,/images/dhs-hurricane-ning-ding-ning-88g/05.jpg,/images/dhs-hurricane-ning-ding-ning-88g/06.jpg,/images/dhs-hurricane-ning-ding-ning-88g/07.jpg,/images/dhs-hurricane-ning-ding-ning-88g/08.jpg"></td>
      <td>DHS Hurricane Ning | Ding Ning Signature | 88g</td>
      <td style="text-align:right">$77</td>
    </tr>
<tr data-added="2026-12-07" data-category="butterfly">
      <td><img src="/images/harimoto-alc-y-code-89g/01.thumb.webp" data-full-src="/images/harimoto-alc-y-code-89g/01.jpg" alt="Harimoto ALC | Y-code | 89g" loading="lazy" data-gallery="/images/harimoto-alc-y-code-89g/01.jpg,/images/harimoto-alc-y-code-89g/02.jpg,/images/harimoto-alc-y-code-89g/03.jpg,/images/harimoto-alc-y-code-89g/04.jpg,/images/harimoto-alc-y-code-89g/05.jpg,/images/harimoto-alc-y-code-89g/06.jpg,/images/harimoto-alc-y-code-89g/07.jpg"></td>
      <td>Harimoto ALC | Y-code | 89g</td>
      <td style="text-align:right">$90</td>
    </tr>
<tr data-added="2026-12-07" data-category="butterfly">
      <td><img src="/images/harimoto-szlc-cn-w-code-90g/01.thumb.webp" data-full-src="/images/harimoto-szlc-cn-w-code-90g/01.jpg" alt="Harimoto SZLC | CN | W-code | 90g" loading="lazy" data-gallery="/images/harimoto-szlc-cn-w-code-90g/01.jpg,/images/harimoto-szlc-cn-w-code-90g/02.jpg,/images/harimoto-szlc-cn-w-code-90g/03.jpg,/images/harimoto-szlc-cn-w-code-90g/04.jpg,/images/harimoto-szlc-cn-w-code-90g/05.jpg,/images/harimoto-szlc-cn-w-code-90g/06.jpg,/images/harimoto-szlc-cn-w-code-90g/07.jpg,/images/harimoto-szlc-cn-w-code-90g/08.jpg"></td>
      <td>Harimoto SZLC | CN | W-code | 90g</td>
      <td style="text-align:right">$228</td>
    </tr>
<tr data-category="dhs">
      <td><img src="/images/w968-golden-slam-no-35-88g/01.thumb.webp" data-full-src="/images/w968-golden-slam-no-35-88g/01.webp" srcset="/images/w968-golden-slam-no-35-88g/01.thumb-240.webp 180w, /images/w968-golden-slam-no-35-88g/01.thumb-480.webp 360w, /images/w968-golden-slam-no-35-88g/01.thumb.webp 540w, /images/w968-golden-slam-no-35-88g/01.thumb-1000.webp 750w" sizes="(max-width: 759.98px) 46vw, 305px" alt="W968 Golden Slam | No.35 | 88g" loading="lazy" data-gallery="/images/w968-golden-slam-no-35-88g/01.webp,/images/w968-golden-slam-no-35-88g/02.webp,/images/w968-golden-slam-no-35-88g/03.webp,/images/w968-golden-slam-no-35-88g/04.jpg,/images/w968-golden-slam-no-35-88g/05.jpg,/images/w968-golden-slam-no-35-88g/06.webp,/images/w968-golden-slam-no-35-88g/07.webp"></td>
      <td>W968 Golden Slam | No.35 | 88g</td>
      <td style="text-align:right">$308</td>
    </tr>
<tr data-category="dhs">
      <td><img src="/images/w968-official-no-05-91-0g/01.thumb.webp" data-full-src="/images/w968-official-no-05-91-0g/01.jpg" srcset="/images/w968-official-no-05-91-0g/01.thumb-240.webp 180w, /images/w968-official-no-05-91-0g/01.thumb-480.webp 360w, /images/w968-official-no-05-91-0g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS W968 | No.05 | 91.0g" loading="lazy" data-gallery="/images/w968-official-no-05-91-0g/01.jpg,/images/w968-official-no-05-91-0g/02.jpg,/images/w968-official-no-05-91-0g/03.jpg,/images/w968-official-no-05-91-0g/04.jpg,/images/w968-official-no-05-91-0g/05.jpg,/images/w968-official-no-05-91-0g/06.jpg,/images/w968-official-no-05-91-0g/07.jpg,/images/w968-official-no-05-91-0g/08.jpg,/images/w968-official-no-05-91-0g/09.jpg,/images/w968-official-no-05-91-0g/10.jpg"></td>
      <td>DHS W968 | No.05 | 91.0g</td>
      <td style="text-align:right">$286</td>
    </tr>
<tr data-category="dhs">
      <td><img src="/images/w968-official-no-05-89g/01.thumb.webp" data-full-src="/images/w968-official-no-05-89g/01.jpg" srcset="/images/w968-official-no-05-89g/01.thumb-240.webp 180w, /images/w968-official-no-05-89g/01.thumb-480.webp 360w, /images/w968-official-no-05-89g/01.thumb.webp 540w, /images/w968-official-no-05-89g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS W968 | No.05 | 89g" loading="lazy" data-gallery="/images/w968-official-no-05-89g/01.jpg,/images/w968-official-no-05-89g/02.jpg,/images/w968-official-no-05-89g/03.jpg,/images/w968-official-no-05-89g/04.jpg,/images/w968-official-no-05-89g/05.jpg,/images/w968-official-no-05-89g/06.jpg,/images/w968-official-no-05-89g/07.jpg"></td>
      <td>DHS W968 | No.05 | 89g</td>
      <td style="text-align:right">$282</td>
    </tr>
<tr data-category="dhs">
      <td><img src="/images/w968-official-no-07-92g/01.thumb.webp" data-full-src="/images/w968-official-no-07-92g/01.jpg" srcset="/images/w968-official-no-07-92g/01.thumb-240.webp 180w, /images/w968-official-no-07-92g/01.thumb-480.webp 360w, /images/w968-official-no-07-92g/01.thumb.webp 540w, /images/w968-official-no-07-92g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS W968 | No.07 | 92g" loading="lazy" data-gallery="/images/w968-official-no-07-92g/01.jpg,/images/w968-official-no-07-92g/02.jpg,/images/w968-official-no-07-92g/03.jpg,/images/w968-official-no-07-92g/04.jpg,/images/w968-official-no-07-92g/05.jpg,/images/w968-official-no-07-92g/06.jpg,/images/w968-official-no-07-92g/07.jpg"></td>
      <td>DHS W968 | No.07 | 92g</td>
      <td style="text-align:right">$271</td>
    </tr>
<tr data-category="dhs">
      <td><img src="/images/w968-official-no-13-90g/01.thumb.webp" data-full-src="/images/w968-official-no-13-90g/01.webp" srcset="/images/w968-official-no-13-90g/01.thumb-240.webp 180w, /images/w968-official-no-13-90g/01.thumb-480.webp 360w, /images/w968-official-no-13-90g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS W968 | No.13 | 90g" loading="lazy" data-gallery="/images/w968-official-no-13-90g/01.webp,/images/w968-official-no-13-90g/02.webp,/images/w968-official-no-13-90g/03.webp,/images/w968-official-no-13-90g/04.jpg,/images/w968-official-no-13-90g/05.jpg,/images/w968-official-no-13-90g/06.webp,/images/w968-official-no-13-90g/07.webp"></td>
      <td>DHS W968 | No.13 | 90g</td>
      <td style="text-align:right">$268</td>
    </tr>
<tr data-category="dhs">
      <td><img src="/images/w968-official-no-17-93g/01.thumb.webp" data-full-src="/images/w968-official-no-17-93g/01.webp" srcset="/images/w968-official-no-17-93g/01.thumb-240.webp 180w, /images/w968-official-no-17-93g/01.thumb-480.webp 360w, /images/w968-official-no-17-93g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS W968 | No.17 | 93g" loading="lazy" data-gallery="/images/w968-official-no-17-93g/01.webp,/images/w968-official-no-17-93g/02.webp,/images/w968-official-no-17-93g/03.jpg,/images/w968-official-no-17-93g/04.jpg,/images/w968-official-no-17-93g/05.jpg,/images/w968-official-no-17-93g/06.webp,/images/w968-official-no-17-93g/07.webp,/images/w968-official-no-17-93g/08.webp,/images/w968-official-no-17-93g/09.jpg"></td>
      <td>DHS W968 | No.17 | 93g</td>
      <td style="text-align:right">$176</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/lin-yun-ju-szlc-cn-y-code-87g/01.thumb.webp" data-full-src="/images/lin-yun-ju-szlc-cn-y-code-87g/01.jpg" srcset="/images/lin-yun-ju-szlc-cn-y-code-87g/01.thumb-240.webp 180w, /images/lin-yun-ju-szlc-cn-y-code-87g/01.thumb-480.webp 360w, /images/lin-yun-ju-szlc-cn-y-code-87g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Lin Yun-Ju SZLC | CN | Y-code | 87g" loading="lazy" data-gallery="/images/lin-yun-ju-szlc-cn-y-code-87g/01.jpg,/images/lin-yun-ju-szlc-cn-y-code-87g/02.jpg,/images/lin-yun-ju-szlc-cn-y-code-87g/03.jpg,/images/lin-yun-ju-szlc-cn-y-code-87g/04.jpg,/images/lin-yun-ju-szlc-cn-y-code-87g/05.jpg,/images/lin-yun-ju-szlc-cn-y-code-87g/06.jpg,/images/lin-yun-ju-szlc-cn-y-code-87g/07.jpg,/images/lin-yun-ju-szlc-cn-y-code-87g/08.jpg"></td>
      <td>Lin Yun-Ju SZLC | CN | Y-code | 87g</td>
      <td style="text-align:right">$218</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/lin-yun-ju-szlc-k-code-fl/01.thumb.webp" data-full-src="/images/lin-yun-ju-szlc-k-code-fl/01.webp" srcset="/images/lin-yun-ju-szlc-k-code-fl/01.thumb-240.webp 180w, /images/lin-yun-ju-szlc-k-code-fl/01.thumb-480.webp 360w, /images/lin-yun-ju-szlc-k-code-fl/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Lin Yun-Ju SZLC | K-Code | FL" loading="lazy" data-gallery="/images/lin-yun-ju-szlc-k-code-fl/01.webp,/images/lin-yun-ju-szlc-k-code-fl/02.webp,/images/lin-yun-ju-szlc-k-code-fl/03.webp,/images/lin-yun-ju-szlc-k-code-fl/04.webp,/images/lin-yun-ju-szlc-k-code-fl/05.webp,/images/lin-yun-ju-szlc-k-code-fl/06.webp,/images/lin-yun-ju-szlc-k-code-fl/07.webp"></td>
      <td>Lin Yun-Ju SZLC | K-Code | FL</td>
      <td style="text-align:right">$207</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/lin-yun-ju-szlc-cn-v-code-84g/01.thumb.webp" data-full-src="/images/lin-yun-ju-szlc-cn-v-code-84g/01.jpg" srcset="/images/lin-yun-ju-szlc-cn-v-code-84g/01.thumb-240.webp 180w, /images/lin-yun-ju-szlc-cn-v-code-84g/01.thumb-480.webp 360w, /images/lin-yun-ju-szlc-cn-v-code-84g/01.thumb.webp 540w, /images/lin-yun-ju-szlc-cn-v-code-84g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Lin Yun-Ju SZLC | CN | V-code | 84g" loading="lazy" data-gallery="/images/lin-yun-ju-szlc-cn-v-code-84g/01.jpg,/images/lin-yun-ju-szlc-cn-v-code-84g/02.jpg,/images/lin-yun-ju-szlc-cn-v-code-84g/03.jpg,/images/lin-yun-ju-szlc-cn-v-code-84g/04.jpg,/images/lin-yun-ju-szlc-cn-v-code-84g/05.jpg,/images/lin-yun-ju-szlc-cn-v-code-84g/06.jpg,/images/lin-yun-ju-szlc-cn-v-code-84g/07.jpg"></td>
      <td>Lin Yun-Ju SZLC | CN | V-code | 84g</td>
      <td style="text-align:right">$195</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/lin-yun-ju-szlc-cn-w-code-87g/01.thumb.webp" data-full-src="/images/lin-yun-ju-szlc-cn-w-code-87g/01.jpg" srcset="/images/lin-yun-ju-szlc-cn-w-code-87g/01.thumb-240.webp 180w, /images/lin-yun-ju-szlc-cn-w-code-87g/01.thumb-480.webp 360w, /images/lin-yun-ju-szlc-cn-w-code-87g/01.thumb.webp 540w, /images/lin-yun-ju-szlc-cn-w-code-87g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Lin Yun-Ju SZLC | CN | W-code | 87g" loading="lazy" data-gallery="/images/lin-yun-ju-szlc-cn-w-code-87g/01.jpg,/images/lin-yun-ju-szlc-cn-w-code-87g/02.jpg,/images/lin-yun-ju-szlc-cn-w-code-87g/03.jpg,/images/lin-yun-ju-szlc-cn-w-code-87g/04.jpg,/images/lin-yun-ju-szlc-cn-w-code-87g/05.jpg,/images/lin-yun-ju-szlc-cn-w-code-87g/06.jpg,/images/lin-yun-ju-szlc-cn-w-code-87g/07.jpg"></td>
      <td>Lin Yun-Ju SZLC | CN | W-code | 87g</td>
      <td style="text-align:right">$192</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/lin-yun-ju-szlc-cn-y-code-84g/01.thumb.webp" data-full-src="/images/lin-yun-ju-szlc-cn-y-code-84g/01.jpg" srcset="/images/lin-yun-ju-szlc-cn-y-code-84g/01.thumb-240.webp 180w, /images/lin-yun-ju-szlc-cn-y-code-84g/01.thumb-480.webp 360w, /images/lin-yun-ju-szlc-cn-y-code-84g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Lin Yun-Ju SZLC | CN | Y-code | 84g" loading="lazy" data-gallery="/images/lin-yun-ju-szlc-cn-y-code-84g/01.jpg,/images/lin-yun-ju-szlc-cn-y-code-84g/02.jpg,/images/lin-yun-ju-szlc-cn-y-code-84g/03.jpg,/images/lin-yun-ju-szlc-cn-y-code-84g/04.jpg,/images/lin-yun-ju-szlc-cn-y-code-84g/05.jpg,/images/lin-yun-ju-szlc-cn-y-code-84g/06.jpg,/images/lin-yun-ju-szlc-cn-y-code-84g/07.jpg,/images/lin-yun-ju-szlc-cn-y-code-84g/08.jpg"></td>
      <td>Lin Yun-Ju SZLC | CN | Y-code | 84g</td>
      <td style="text-align:right">$187</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/harimoto-salc--ef-bd-99-code-cn-89g/01.thumb.webp" data-full-src="/images/harimoto-salc--ef-bd-99-code-cn-89g/01.jpg" srcset="/images/harimoto-salc--ef-bd-99-code-cn-89g/01.thumb-240.webp 180w, /images/harimoto-salc--ef-bd-99-code-cn-89g/01.thumb-480.webp 360w, /images/harimoto-salc--ef-bd-99-code-cn-89g/01.thumb.webp 540w, /images/harimoto-salc--ef-bd-99-code-cn-89g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Harimoto SALC |Y-code | CN | 89g" loading="lazy" data-gallery="/images/harimoto-salc--ef-bd-99-code-cn-89g/01.jpg,/images/harimoto-salc--ef-bd-99-code-cn-89g/02.jpg,/images/harimoto-salc--ef-bd-99-code-cn-89g/03.jpg,/images/harimoto-salc--ef-bd-99-code-cn-89g/04.jpg,/images/harimoto-salc--ef-bd-99-code-cn-89g/05.jpg,/images/harimoto-salc--ef-bd-99-code-cn-89g/06.jpg,/images/harimoto-salc--ef-bd-99-code-cn-89g/07.jpg"></td>
      <td>Harimoto SALC |Y-code | CN | 89g</td>
      <td style="text-align:right">$115</td>
    </tr>
<tr data-category="dhs">
      <td><img src="/images/hurricane-king-wang-chuqin-fl-93g/01.thumb.webp" data-full-src="/images/hurricane-king-wang-chuqin-fl-93g/01.jpg" srcset="/images/hurricane-king-wang-chuqin-fl-93g/01.thumb-240.webp 180w, /images/hurricane-king-wang-chuqin-fl-93g/01.thumb-480.webp 360w, /images/hurricane-king-wang-chuqin-fl-93g/01.thumb.webp 540w, /images/hurricane-king-wang-chuqin-fl-93g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Hurricane King (Wang Chuqin) | FL | 93g" loading="lazy" data-gallery="/images/hurricane-king-wang-chuqin-fl-93g/01.jpg,/images/hurricane-king-wang-chuqin-fl-93g/02.jpg,/images/hurricane-king-wang-chuqin-fl-93g/03.jpg,/images/hurricane-king-wang-chuqin-fl-93g/04.jpg,/images/hurricane-king-wang-chuqin-fl-93g/05.jpg,/images/hurricane-king-wang-chuqin-fl-93g/06.jpg"></td>
      <td>Hurricane King (Wang Chuqin) | FL | 93g</td>
      <td style="text-align:right">$70</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/viscaria-salc-k-code/01.thumb.webp" data-full-src="/images/viscaria-salc-k-code/01.jpg" srcset="/images/viscaria-salc-k-code/01.thumb-240.webp 180w, /images/viscaria-salc-k-code/01.thumb-480.webp 360w, /images/viscaria-salc-k-code/01.thumb.webp 540w, /images/viscaria-salc-k-code/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Viscaria SALC | K-Code" loading="lazy" data-gallery="/images/viscaria-salc-k-code/01.jpg,/images/viscaria-salc-k-code/02.jpg,/images/viscaria-salc-k-code/03.jpg,/images/viscaria-salc-k-code/04.jpg,/images/viscaria-salc-k-code/05.jpg,/images/viscaria-salc-k-code/06.jpg,/images/viscaria-salc-k-code/07.jpg"></td>
      <td>Viscaria SALC | K-Code</td>
      <td style="text-align:right">$138</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/viscaria-golden-cn-old-t-code/01.thumb.webp" data-full-src="/images/viscaria-golden-cn-old-t-code/01.webp" srcset="/images/viscaria-golden-cn-old-t-code/01.thumb-240.webp 180w, /images/viscaria-golden-cn-old-t-code/01.thumb-480.webp 360w, /images/viscaria-golden-cn-old-t-code/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Viscaria Golden | CN | Old T-Code" loading="lazy" data-gallery="/images/viscaria-golden-cn-old-t-code/01.webp,/images/viscaria-golden-cn-old-t-code/02.webp,/images/viscaria-golden-cn-old-t-code/03.webp,/images/viscaria-golden-cn-old-t-code/04.webp,/images/viscaria-golden-cn-old-t-code/05.webp,/images/viscaria-golden-cn-old-t-code/06.webp,/images/viscaria-golden-cn-old-t-code/07.webp"></td>
      <td>Viscaria Golden | CN | Old T-Code</td>
      <td style="text-align:right">$532</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/viscaria-p-code-cn-88g/01.thumb.webp" data-full-src="/images/viscaria-p-code-cn-88g/01.jpg" srcset="/images/viscaria-p-code-cn-88g/01.thumb-240.webp 180w, /images/viscaria-p-code-cn-88g/01.thumb-480.webp 360w, /images/viscaria-p-code-cn-88g/01.thumb.webp 540w, /images/viscaria-p-code-cn-88g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Viscaria | P-Code | CN | 88g" loading="lazy" data-gallery="/images/viscaria-p-code-cn-88g/01.jpg,/images/viscaria-p-code-cn-88g/02.jpg,/images/viscaria-p-code-cn-88g/03.jpg,/images/viscaria-p-code-cn-88g/04.jpg,/images/viscaria-p-code-cn-88g/05.jpg,/images/viscaria-p-code-cn-88g/06.jpg,/images/viscaria-p-code-cn-88g/07.jpg"></td>
      <td>Viscaria | P-Code | CN | 88g</td>
      <td style="text-align:right">$263</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/viscaria-light-jp-85g/01.thumb.webp" data-full-src="/images/viscaria-light-jp-85g/01.jpg" srcset="/images/viscaria-light-jp-85g/01.thumb-240.webp 180w, /images/viscaria-light-jp-85g/01.thumb-480.webp 360w, /images/viscaria-light-jp-85g/01.thumb.webp 540w, /images/viscaria-light-jp-85g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Viscaria LIGHT | JP | 85g" loading="lazy" data-gallery="/images/viscaria-light-jp-85g/01.jpg,/images/viscaria-light-jp-85g/02.jpg,/images/viscaria-light-jp-85g/03.jpg,/images/viscaria-light-jp-85g/04.jpg,/images/viscaria-light-jp-85g/05.jpg,/images/viscaria-light-jp-85g/06.jpg,/images/viscaria-light-jp-85g/07.jpg"></td>
      <td>Viscaria LIGHT | JP | 85g</td>
      <td style="text-align:right">$120</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/viscaria-y-code-cn-85g/01.thumb.webp" data-full-src="/images/viscaria-y-code-cn-85g/01.webp" srcset="/images/viscaria-y-code-cn-85g/01.thumb-240.webp 180w, /images/viscaria-y-code-cn-85g/01.thumb-480.webp 360w, /images/viscaria-y-code-cn-85g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Viscaria | Y-Code | CN | 85g" loading="lazy" data-gallery="/images/viscaria-y-code-cn-85g/01.webp,/images/viscaria-y-code-cn-85g/02.webp,/images/viscaria-y-code-cn-85g/03.jpg,/images/viscaria-y-code-cn-85g/04.jpg,/images/viscaria-y-code-cn-85g/05.jpg,/images/viscaria-y-code-cn-85g/06.jpg,/images/viscaria-y-code-cn-85g/07.webp,/images/viscaria-y-code-cn-85g/08.jpg"></td>
      <td>Viscaria | Y-Code | CN | 85g</td>
      <td style="text-align:right">$115</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/viscaria-x-code-cn-hanzi-84g/01.thumb.webp" data-full-src="/images/viscaria-x-code-cn-hanzi-84g/01.webp" srcset="/images/viscaria-x-code-cn-hanzi-84g/01.thumb-240.webp 180w, /images/viscaria-x-code-cn-hanzi-84g/01.thumb-480.webp 360w, /images/viscaria-x-code-cn-hanzi-84g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Taksim | X-Code | CN | 84g" loading="lazy" data-gallery="/images/viscaria-x-code-cn-hanzi-84g/01.webp,/images/viscaria-x-code-cn-hanzi-84g/02.webp,/images/viscaria-x-code-cn-hanzi-84g/03.jpg,/images/viscaria-x-code-cn-hanzi-84g/04.jpg,/images/viscaria-x-code-cn-hanzi-84g/05.jpg,/images/viscaria-x-code-cn-hanzi-84g/06.webp,/images/viscaria-x-code-cn-hanzi-84g/07.jpg"></td>
      <td>Taksim | X-Code | CN | 84g</td>
      <td style="text-align:right">$110</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/viscaria-k-code-jp-89g/01.thumb.webp" data-full-src="/images/viscaria-k-code-jp-89g/01.webp" srcset="/images/viscaria-k-code-jp-89g/01.thumb-240.webp 180w, /images/viscaria-k-code-jp-89g/01.thumb-480.webp 360w, /images/viscaria-k-code-jp-89g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Viscaria | K-Code | JP | 89g" loading="lazy" data-gallery="/images/viscaria-k-code-jp-89g/01.webp,/images/viscaria-k-code-jp-89g/02.jpg,/images/viscaria-k-code-jp-89g/03.jpg,/images/viscaria-k-code-jp-89g/04.jpg,/images/viscaria-k-code-jp-89g/05.jpg,/images/viscaria-k-code-jp-89g/06.jpg,/images/viscaria-k-code-jp-89g/07.webp"></td>
      <td>Viscaria | K-Code | JP | 89g</td>
      <td style="text-align:right">$105</td>
    </tr>
<tr data-added="2026-09-07" data-category="butterfly">
      <td><img src="/images/viscaria-v-code-cn-86g-2/01.thumb.webp" data-full-src="/images/viscaria-v-code-cn-86g-2/01.webp" srcset="/images/viscaria-v-code-cn-86g-2/01.thumb-240.webp 180w, /images/viscaria-v-code-cn-86g-2/01.thumb-480.webp 360w, /images/viscaria-v-code-cn-86g-2/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Viscaria | V-Code | CN | 86g" loading="lazy" data-gallery="/images/viscaria-v-code-cn-86g-2/01.webp,/images/viscaria-v-code-cn-86g-2/02.webp,/images/viscaria-v-code-cn-86g-2/03.jpg,/images/viscaria-v-code-cn-86g-2/04.jpg,/images/viscaria-v-code-cn-86g-2/05.jpg,/images/viscaria-v-code-cn-86g-2/06.jpg,/images/viscaria-v-code-cn-86g-2/07.jpg,/images/viscaria-v-code-cn-86g-2/08.jpg"></td>
      <td>Viscaria | V-Code | CN | 86g</td>
      <td style="text-align:right">$112</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/viscaria-w-code-cn-90g/01.thumb.webp" data-full-src="/images/viscaria-w-code-cn-90g/01.webp" srcset="/images/viscaria-w-code-cn-90g/01.thumb-240.webp 180w, /images/viscaria-w-code-cn-90g/01.thumb-480.webp 360w, /images/viscaria-w-code-cn-90g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Viscaria | W-Code | CN | 90g" loading="lazy" data-gallery="/images/viscaria-w-code-cn-90g/01.webp,/images/viscaria-w-code-cn-90g/02.webp,/images/viscaria-w-code-cn-90g/03.webp,/images/viscaria-w-code-cn-90g/04.webp,/images/viscaria-w-code-cn-90g/05.webp,/images/viscaria-w-code-cn-90g/06.webp,/images/viscaria-w-code-cn-90g/07.webp"></td>
      <td>Viscaria | W-Code | CN | 90g</td>
      <td style="text-align:right">$140</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/viscaria-y-code-cn-st-85g/01.thumb.webp" data-full-src="/images/viscaria-y-code-cn-st-85g/01.jpg" srcset="/images/viscaria-y-code-cn-st-85g/01.thumb-240.webp 180w, /images/viscaria-y-code-cn-st-85g/01.thumb-480.webp 360w, /images/viscaria-y-code-cn-st-85g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Viscaria | Y-Code | CN | ST | 85g" loading="lazy" data-gallery="/images/viscaria-y-code-cn-st-85g/01.jpg,/images/viscaria-y-code-cn-st-85g/02.jpg,/images/viscaria-y-code-cn-st-85g/03.jpg,/images/viscaria-y-code-cn-st-85g/04.jpg,/images/viscaria-y-code-cn-st-85g/05.jpg,/images/viscaria-y-code-cn-st-85g/06.jpg,/images/viscaria-y-code-cn-st-85g/07.jpg,/images/viscaria-y-code-cn-st-85g/08.jpg"></td>
      <td>Viscaria | Y-Code | CN | ST | 85g</td>
      <td style="text-align:right">$85</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/fan-zd-alc-k-code-jp-91g/01.thumb.webp" data-full-src="/images/fan-zd-alc-k-code-jp-91g/01.jpg" srcset="/images/fan-zd-alc-k-code-jp-91g/01.thumb-240.webp 180w, /images/fan-zd-alc-k-code-jp-91g/01.thumb-480.webp 360w, /images/fan-zd-alc-k-code-jp-91g/01.thumb.webp 540w, /images/fan-zd-alc-k-code-jp-91g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Fan ZD ALC | K-Code | JP | 91g" loading="lazy" data-gallery="/images/fan-zd-alc-k-code-jp-91g/01.jpg,/images/fan-zd-alc-k-code-jp-91g/02.jpg,/images/fan-zd-alc-k-code-jp-91g/03.jpg,/images/fan-zd-alc-k-code-jp-91g/04.jpg,/images/fan-zd-alc-k-code-jp-91g/05.jpg,/images/fan-zd-alc-k-code-jp-91g/06.jpg,/images/fan-zd-alc-k-code-jp-91g/07.jpg"></td>
      <td>Fan ZD ALC | K-Code | JP | 91g</td>
      <td style="text-align:right">$135</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/fan-zd-alc-x-code-jp-90g/01.thumb.webp" data-full-src="/images/fan-zd-alc-x-code-jp-90g/01.jpg" srcset="/images/fan-zd-alc-x-code-jp-90g/01.thumb-240.webp 180w, /images/fan-zd-alc-x-code-jp-90g/01.thumb-480.webp 360w, /images/fan-zd-alc-x-code-jp-90g/01.thumb.webp 540w, /images/fan-zd-alc-x-code-jp-90g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Fan ZD ALC | X-Code | JP | 90g" loading="lazy" data-gallery="/images/fan-zd-alc-x-code-jp-90g/01.jpg,/images/fan-zd-alc-x-code-jp-90g/02.jpg,/images/fan-zd-alc-x-code-jp-90g/03.jpg,/images/fan-zd-alc-x-code-jp-90g/04.jpg,/images/fan-zd-alc-x-code-jp-90g/05.jpg,/images/fan-zd-alc-x-code-jp-90g/06.jpg,/images/fan-zd-alc-x-code-jp-90g/07.jpg"></td>
      <td>Fan ZD ALC | X-Code | JP | 90g</td>
      <td style="text-align:right">$102</td>
    </tr>
<tr data-added="2026-09-03" data-category="butterfly">
      <td><img src="/images/fan-zd-alc-x-code-jp-st-87g/01.thumb.webp" data-full-src="/images/fan-zd-alc-x-code-jp-st-87g/01.webp" srcset="/images/fan-zd-alc-x-code-jp-st-87g/01.thumb-240.webp 180w, /images/fan-zd-alc-x-code-jp-st-87g/01.thumb-480.webp 360w, /images/fan-zd-alc-x-code-jp-st-87g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Fan ZD ALC | X-Code | JP | ST | 87g" loading="lazy" data-gallery="/images/fan-zd-alc-x-code-jp-st-87g/01.webp,/images/fan-zd-alc-x-code-jp-st-87g/02.webp,/images/fan-zd-alc-x-code-jp-st-87g/03.jpg,/images/fan-zd-alc-x-code-jp-st-87g/04.jpg,/images/fan-zd-alc-x-code-jp-st-87g/05.jpg,/images/fan-zd-alc-x-code-jp-st-87g/06.jpg,/images/fan-zd-alc-x-code-jp-st-87g/07.jpg,/images/fan-zd-alc-x-code-jp-st-87g/08.jpg"></td>
      <td>Fan ZD ALC | X-Code | JP | ST | 87g</td>
      <td style="text-align:right">$100</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/fan-zd-alc-y-code-jp-90g/01.thumb.webp" data-full-src="/images/fan-zd-alc-y-code-jp-90g/01.jpg" srcset="/images/fan-zd-alc-y-code-jp-90g/01.thumb-240.webp 180w, /images/fan-zd-alc-y-code-jp-90g/01.thumb-480.webp 360w, /images/fan-zd-alc-y-code-jp-90g/01.thumb.webp 540w, /images/fan-zd-alc-y-code-jp-90g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Fan ZD ALC | Y-Code | JP | 90g" loading="lazy" data-gallery="/images/fan-zd-alc-y-code-jp-90g/01.jpg,/images/fan-zd-alc-y-code-jp-90g/02.jpg,/images/fan-zd-alc-y-code-jp-90g/03.jpg,/images/fan-zd-alc-y-code-jp-90g/04.jpg,/images/fan-zd-alc-y-code-jp-90g/05.jpg,/images/fan-zd-alc-y-code-jp-90g/06.jpg"></td>
      <td>Fan ZD ALC | Y-Code | JP | 90g</td>
      <td style="text-align:right">$133</td>
    </tr>
<tr data-category="stiga">
      <td><img src="/images/stiga-xu-xin005/01.thumb.webp" data-full-src="/images/stiga-xu-xin005/01.webp" srcset="/images/stiga-xu-xin005/01.thumb-240.webp 180w, /images/stiga-xu-xin005/01.thumb-480.webp 360w, /images/stiga-xu-xin005/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="STIGA | Xu Xin | CN | 92g" loading="lazy" data-gallery="/images/stiga-xu-xin005/01.webp,/images/stiga-xu-xin005/02.webp,/images/stiga-xu-xin005/03.jpg,/images/stiga-xu-xin005/04.jpg,/images/stiga-xu-xin005/05.jpg,/images/stiga-xu-xin005/06.jpg,/images/stiga-xu-xin005/07.jpg"></td>
      <td>STIGA | Xu Xin | CN | 92g</td>
      <td style="text-align:right">$199</td>
    </tr>
<tr data-category="stiga">
      <td><img src="/images/stiga-xu-xin-cn-95g/01.thumb.webp" data-full-src="/images/stiga-xu-xin-cn-95g/01.webp" srcset="/images/stiga-xu-xin-cn-95g/01.thumb-240.webp 180w, /images/stiga-xu-xin-cn-95g/01.thumb-480.webp 360w, /images/stiga-xu-xin-cn-95g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="STIGA | Xu Xin | CN | 95g" loading="lazy" data-gallery="/images/stiga-xu-xin-cn-95g/01.webp,/images/stiga-xu-xin-cn-95g/02.webp,/images/stiga-xu-xin-cn-95g/03.jpg,/images/stiga-xu-xin-cn-95g/04.jpg,/images/stiga-xu-xin-cn-95g/05.webp,/images/stiga-xu-xin-cn-95g/06.webp,/images/stiga-xu-xin-cn-95g/07.webp,/images/stiga-xu-xin-cn-95g/08.jpg,/images/stiga-xu-xin-cn-95g/09.jpg"></td>
      <td>STIGA | Xu Xin | CN | 95g</td>
      <td style="text-align:right">$208</td>
    </tr>
<tr data-category="stiga">
      <td><img src="/images/stiga-xu-xin-blue-label-eu-fl-84g/01.thumb.webp" data-full-src="/images/stiga-xu-xin-blue-label-eu-fl-84g/01.webp" srcset="/images/stiga-xu-xin-blue-label-eu-fl-84g/01.thumb-240.webp 180w, /images/stiga-xu-xin-blue-label-eu-fl-84g/01.thumb-480.webp 360w, /images/stiga-xu-xin-blue-label-eu-fl-84g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="STIGA | Xu Xin | EU | FL | 84g" loading="lazy" data-gallery="/images/stiga-xu-xin-blue-label-eu-fl-84g/01.webp,/images/stiga-xu-xin-blue-label-eu-fl-84g/02.webp,/images/stiga-xu-xin-blue-label-eu-fl-84g/03.jpg,/images/stiga-xu-xin-blue-label-eu-fl-84g/04.jpg,/images/stiga-xu-xin-blue-label-eu-fl-84g/05.jpg,/images/stiga-xu-xin-blue-label-eu-fl-84g/06.jpg,/images/stiga-xu-xin-blue-label-eu-fl-84g/07.jpg"></td>
      <td>STIGA | Xu Xin | EU | FL | 84g</td>
      <td style="text-align:right">$119</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/fan-zd-salc-w-code-cn/01.thumb.webp" data-full-src="/images/fan-zd-salc-w-code-cn/01.jpg" srcset="/images/fan-zd-salc-w-code-cn/01.thumb-240.webp 180w, /images/fan-zd-salc-w-code-cn/01.thumb-480.webp 360w, /images/fan-zd-salc-w-code-cn/01.thumb.webp 540w, /images/fan-zd-salc-w-code-cn/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Fan ZD SALC | W-Code | CN | 95g" loading="lazy" data-gallery="/images/fan-zd-salc-w-code-cn/01.jpg,/images/fan-zd-salc-w-code-cn/02.jpg,/images/fan-zd-salc-w-code-cn/03.jpg,/images/fan-zd-salc-w-code-cn/04.jpg,/images/fan-zd-salc-w-code-cn/05.jpg,/images/fan-zd-salc-w-code-cn/06.jpg"></td>
      <td>Fan ZD SALC | W-Code | CN | 95g</td>
      <td style="text-align:right">$138</td>
    </tr>
<tr data-category="dhs">
      <td><img src="/images/long5_006/01.thumb.webp" data-full-src="/images/long5_006/01.jpg" srcset="/images/long5_006/01.thumb-240.webp 180w, /images/long5_006/01.thumb-480.webp 360w, /images/long5_006/01.thumb.webp 540w, /images/long5_006/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Long 5 | 2016 No.008 | 89g" loading="lazy" data-gallery="/images/long5_006/01.jpg,/images/long5_006/02.jpg,/images/long5_006/03.jpg,/images/long5_006/04.jpg,/images/long5_006/05.jpg,/images/long5_006/06.jpg,/images/long5_006/07.jpg"></td>
      <td>Long 5 | 2016 No.008 | 89g</td>
      <td style="text-align:right">$97</td>
    </tr>
<tr data-category="dhs">
      <td><img src="/images/long-5-golden-slam/01.thumb.webp" data-full-src="/images/long-5-golden-slam/01.jpg" srcset="/images/long-5-golden-slam/01.thumb-240.webp 180w, /images/long-5-golden-slam/01.thumb-480.webp 360w, /images/long-5-golden-slam/01.thumb.webp 540w, /images/long-5-golden-slam/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Long 5 | Golden Slam" loading="lazy" data-gallery="/images/long-5-golden-slam/01.jpg,/images/long-5-golden-slam/02.jpg,/images/long-5-golden-slam/03.jpg,/images/long-5-golden-slam/04.jpg,/images/long-5-golden-slam/05.jpg,/images/long-5-golden-slam/06.jpg,/images/long-5-golden-slam/07.jpg,/images/long-5-golden-slam/08.jpg,/images/long-5-golden-slam/09.jpg"></td>
      <td>Long 5 | Golden Slam</td>
      <td style="text-align:right">$120</td>
    </tr>
<tr data-category="dhs">
      <td><img src="/images/long-5x-fl-69/01.thumb.webp" data-full-src="/images/long-5x-fl-69/01.jpg" srcset="/images/long-5x-fl-69/01.thumb-240.webp 180w, /images/long-5x-fl-69/01.thumb-480.webp 360w, /images/long-5x-fl-69/01.thumb.webp 540w, /images/long-5x-fl-69/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Long 5x | FL" loading="lazy" data-gallery="/images/long-5x-fl-69/01.jpg,/images/long-5x-fl-69/02.jpg,/images/long-5x-fl-69/03.jpg,/images/long-5x-fl-69/04.jpg,/images/long-5x-fl-69/05.jpg,/images/long-5x-fl-69/06.jpg,/images/long-5x-fl-69/07.jpg"></td>
      <td>Long 5x | FL</td>
      <td style="text-align:right">$69</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/taksim-h-code-cn-oversized-93g/01.thumb.webp" data-full-src="/images/taksim-h-code-cn-oversized-93g/01.webp" srcset="/images/taksim-h-code-cn-oversized-93g/01.thumb-240.webp 180w, /images/taksim-h-code-cn-oversized-93g/01.thumb-480.webp 360w, /images/taksim-h-code-cn-oversized-93g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Taksim | H-Code | CN | Oversized | 93g" loading="lazy" data-gallery="/images/taksim-h-code-cn-oversized-93g/01.webp,/images/taksim-h-code-cn-oversized-93g/02.webp,/images/taksim-h-code-cn-oversized-93g/03.webp,/images/taksim-h-code-cn-oversized-93g/04.jpg,/images/taksim-h-code-cn-oversized-93g/05.jpg,/images/taksim-h-code-cn-oversized-93g/06.jpg,/images/taksim-h-code-cn-oversized-93g/07.jpg"></td>
      <td>Taksim | H-Code | CN | Oversized | 93g</td>
      <td style="text-align:right">$157</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/taksim-no-code-old-iron-tag-cn-86g/01.thumb.webp" data-full-src="/images/taksim-no-code-old-iron-tag-cn-86g/01.webp" srcset="/images/taksim-no-code-old-iron-tag-cn-86g/01.thumb-240.webp 180w, /images/taksim-no-code-old-iron-tag-cn-86g/01.thumb-480.webp 360w, /images/taksim-no-code-old-iron-tag-cn-86g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Taksim | No-Code | Old Iron Tag | CN | 86g" loading="lazy" data-gallery="/images/taksim-no-code-old-iron-tag-cn-86g/01.webp,/images/taksim-no-code-old-iron-tag-cn-86g/02.webp,/images/taksim-no-code-old-iron-tag-cn-86g/03.jpg,/images/taksim-no-code-old-iron-tag-cn-86g/04.jpg,/images/taksim-no-code-old-iron-tag-cn-86g/05.jpg,/images/taksim-no-code-old-iron-tag-cn-86g/06.jpg,/images/taksim-no-code-old-iron-tag-cn-86g/07.jpg"></td>
      <td>Taksim | No-Code | Old Iron Tag | CN | 86g</td>
      <td style="text-align:right">$185</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/taksim-x-code-cn-84g/01.thumb.webp" data-full-src="/images/taksim-x-code-cn-84g/01.webp" srcset="/images/taksim-x-code-cn-84g/01.thumb-240.webp 180w, /images/taksim-x-code-cn-84g/01.thumb-480.webp 360w, /images/taksim-x-code-cn-84g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Taksim | X-Code | CN | 84g" loading="lazy" data-gallery="/images/taksim-x-code-cn-84g/01.webp,/images/taksim-x-code-cn-84g/02.webp,/images/taksim-x-code-cn-84g/03.jpg,/images/taksim-x-code-cn-84g/04.jpg,/images/taksim-x-code-cn-84g/05.jpg,/images/taksim-x-code-cn-84g/06.jpg,/images/taksim-x-code-cn-84g/07.jpg"></td>
      <td>Taksim | X-Code | CN | 84g</td>
      <td style="text-align:right">$105</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/taksim-x-code-cn-88g/01.thumb.webp" data-full-src="/images/taksim-x-code-cn-88g/01.webp" srcset="/images/taksim-x-code-cn-88g/01.thumb-240.webp 180w, /images/taksim-x-code-cn-88g/01.thumb-480.webp 360w, /images/taksim-x-code-cn-88g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Taksim | X-Code | CN | 88g" loading="lazy" data-gallery="/images/taksim-x-code-cn-88g/01.webp,/images/taksim-x-code-cn-88g/02.jpg,/images/taksim-x-code-cn-88g/03.jpg,/images/taksim-x-code-cn-88g/04.jpg,/images/taksim-x-code-cn-88g/05.jpg,/images/taksim-x-code-cn-88g/06.jpg,/images/taksim-x-code-cn-88g/07.jpg,/images/taksim-x-code-cn-88g/08.jpg,/images/taksim-x-code-cn-88g/09.jpg"></td>
      <td>Taksim | X-Code | CN | 88g</td>
      <td style="text-align:right">$80</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/boll-alc-old-p-code-cn-85g/01.thumb.webp" data-full-src="/images/boll-alc-old-p-code-cn-85g/01.jpg" srcset="/images/boll-alc-old-p-code-cn-85g/01.thumb-240.webp 180w, /images/boll-alc-old-p-code-cn-85g/01.thumb-480.webp 360w, /images/boll-alc-old-p-code-cn-85g/01.thumb.webp 540w, /images/boll-alc-old-p-code-cn-85g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Boll ALC | Old P-Code | CN | 85g" loading="lazy" data-gallery="/images/boll-alc-old-p-code-cn-85g/01.jpg,/images/boll-alc-old-p-code-cn-85g/02.jpg,/images/boll-alc-old-p-code-cn-85g/03.jpg,/images/boll-alc-old-p-code-cn-85g/04.jpg,/images/boll-alc-old-p-code-cn-85g/05.jpg,/images/boll-alc-old-p-code-cn-85g/06.jpg"></td>
      <td>Boll ALC | Old P-Code | CN | 85g</td>
      <td style="text-align:right">$126</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/boll-alc-jp-x-code-87g/01.thumb.webp" data-full-src="/images/boll-alc-jp-x-code-87g/01.jpg" srcset="/images/boll-alc-jp-x-code-87g/01.thumb-240.webp 180w, /images/boll-alc-jp-x-code-87g/01.thumb-480.webp 360w, /images/boll-alc-jp-x-code-87g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Boll ALC | X-Code | JP | 87g" loading="lazy" data-gallery="/images/boll-alc-jp-x-code-87g/01.jpg,/images/boll-alc-jp-x-code-87g/02.jpg,/images/boll-alc-jp-x-code-87g/03.jpg,/images/boll-alc-jp-x-code-87g/04.jpg,/images/boll-alc-jp-x-code-87g/05.jpg,/images/boll-alc-jp-x-code-87g/06.jpg,/images/boll-alc-jp-x-code-87g/07.jpg,/images/boll-alc-jp-x-code-87g/08.jpg"></td>
      <td>Boll ALC | X-Code | JP | 87g</td>
      <td style="text-align:right">$84</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/mizutani-jun-szlc-cn-old-p-code-88g/01.thumb.webp" data-full-src="/images/mizutani-jun-szlc-cn-old-p-code-88g/01.jpg" srcset="/images/mizutani-jun-szlc-cn-old-p-code-88g/01.thumb-240.webp 180w, /images/mizutani-jun-szlc-cn-old-p-code-88g/01.thumb-480.webp 360w, /images/mizutani-jun-szlc-cn-old-p-code-88g/01.thumb.webp 540w, /images/mizutani-jun-szlc-cn-old-p-code-88g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Mizutani Jun SZLC | CN | Old P-Code | 88g" loading="lazy" data-gallery="/images/mizutani-jun-szlc-cn-old-p-code-88g/01.jpg,/images/mizutani-jun-szlc-cn-old-p-code-88g/02.jpg,/images/mizutani-jun-szlc-cn-old-p-code-88g/03.jpg,/images/mizutani-jun-szlc-cn-old-p-code-88g/04.jpg,/images/mizutani-jun-szlc-cn-old-p-code-88g/05.jpg,/images/mizutani-jun-szlc-cn-old-p-code-88g/06.jpg"></td>
      <td>Mizutani Jun SZLC | CN | Old P-Code | 88g</td>
      <td style="text-align:right">$336</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/mizutani-jun-szlc-cn-old-q-code-88g/01.thumb.webp" data-full-src="/images/mizutani-jun-szlc-cn-old-q-code-88g/01.jpg" srcset="/images/mizutani-jun-szlc-cn-old-q-code-88g/01.thumb-240.webp 180w, /images/mizutani-jun-szlc-cn-old-q-code-88g/01.thumb-480.webp 360w, /images/mizutani-jun-szlc-cn-old-q-code-88g/01.thumb.webp 540w, /images/mizutani-jun-szlc-cn-old-q-code-88g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Mizutani Jun SZLC | CN | Old Q-Code | 88g" loading="lazy" data-gallery="/images/mizutani-jun-szlc-cn-old-q-code-88g/01.jpg,/images/mizutani-jun-szlc-cn-old-q-code-88g/02.jpg,/images/mizutani-jun-szlc-cn-old-q-code-88g/03.jpg,/images/mizutani-jun-szlc-cn-old-q-code-88g/04.jpg,/images/mizutani-jun-szlc-cn-old-q-code-88g/05.jpg,/images/mizutani-jun-szlc-cn-old-q-code-88g/06.jpg,/images/mizutani-jun-szlc-cn-old-q-code-88g/07.jpg"></td>
      <td>Mizutani Jun SZLC | CN | Old Q-Code | 88g</td>
      <td style="text-align:right">$185</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/zhang-jk03011/01.thumb.webp" data-full-src="/images/zhang-jk03011/01.jpg" srcset="/images/zhang-jk03011/01.thumb-240.webp 180w, /images/zhang-jk03011/01.thumb-480.webp 360w, /images/zhang-jk03011/01.thumb.webp 540w, /images/zhang-jk03011/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Zhang JK ALC | W-Code | CN" loading="lazy" data-gallery="/images/zhang-jk03011/01.jpg,/images/zhang-jk03011/02.jpg,/images/zhang-jk03011/03.jpg,/images/zhang-jk03011/04.jpg,/images/zhang-jk03011/05.jpg,/images/zhang-jk03011/06.jpg,/images/zhang-jk03011/07.jpg,/images/zhang-jk03011/08.jpg"></td>
      <td>Zhang JK ALC | W-Code | CN</td>
      <td style="text-align:right">$186</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/zhang-jk-szlc/01.thumb.webp" data-full-src="/images/zhang-jk-szlc/01.webp" srcset="/images/zhang-jk-szlc/01.thumb-240.webp 180w, /images/zhang-jk-szlc/01.thumb-480.webp 360w, /images/zhang-jk-szlc/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Zhang JK SZLC | V-Code | 91g" loading="lazy" data-gallery="/images/zhang-jk-szlc/01.webp,/images/zhang-jk-szlc/02.webp,/images/zhang-jk-szlc/03.jpg,/images/zhang-jk-szlc/04.jpg,/images/zhang-jk-szlc/05.jpg,/images/zhang-jk-szlc/06.jpg,/images/zhang-jk-szlc/07.jpg,/images/zhang-jk-szlc/08.jpg"></td>
      <td>Zhang JK SZLC | V-Code | 91g</td>
      <td style="text-align:right">$215</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/zhang-jk-szlc-y-code-cn-93g/01.thumb.webp" data-full-src="/images/zhang-jk-szlc-y-code-cn-93g/01.jpg" srcset="/images/zhang-jk-szlc-y-code-cn-93g/01.thumb-240.webp 180w, /images/zhang-jk-szlc-y-code-cn-93g/01.thumb-480.webp 360w, /images/zhang-jk-szlc-y-code-cn-93g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Zhang JK SZLC | Y-Code | 93g" loading="lazy" data-gallery="/images/zhang-jk-szlc-y-code-cn-93g/01.jpg,/images/zhang-jk-szlc-y-code-cn-93g/02.jpg,/images/zhang-jk-szlc-y-code-cn-93g/03.jpg,/images/zhang-jk-szlc-y-code-cn-93g/04.jpg,/images/zhang-jk-szlc-y-code-cn-93g/05.jpg,/images/zhang-jk-szlc-y-code-cn-93g/06.jpg,/images/zhang-jk-szlc-y-code-cn-93g/07.jpg"></td>
      <td>Zhang JK SZLC | Y-Code | 93g</td>
      <td style="text-align:right">$221</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/amultart-zlc/01.thumb.webp" data-full-src="/images/amultart-zlc/01.jpg" srcset="/images/amultart-zlc/01.thumb-240.webp 180w, /images/amultart-zlc/01.thumb-480.webp 360w, /images/amultart-zlc/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Amultart ZLC | X-Code | CN | 87g" loading="lazy" data-gallery="/images/amultart-zlc/01.jpg,/images/amultart-zlc/02.jpg,/images/amultart-zlc/03.jpg,/images/amultart-zlc/04.jpg,/images/amultart-zlc/05.jpg,/images/amultart-zlc/06.jpg,/images/amultart-zlc/07.jpg,/images/amultart-zlc/08.jpg"></td>
      <td>Amultart ZLC | X-Code | CN | 87g</td>
      <td style="text-align:right">$112</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/boll-spirit-cn-x-code-90g/01.thumb.webp" data-full-src="/images/boll-spirit-cn-x-code-90g/01.jpg" srcset="/images/boll-spirit-cn-x-code-90g/01.thumb-240.webp 180w, /images/boll-spirit-cn-x-code-90g/01.thumb-480.webp 360w, /images/boll-spirit-cn-x-code-90g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Boll Spirit | CN | X-Code | 90g" loading="lazy" data-gallery="/images/boll-spirit-cn-x-code-90g/01.jpg,/images/boll-spirit-cn-x-code-90g/02.jpg,/images/boll-spirit-cn-x-code-90g/03.jpg,/images/boll-spirit-cn-x-code-90g/04.jpg,/images/boll-spirit-cn-x-code-90g/05.jpg,/images/boll-spirit-cn-x-code-90g/06.jpg,/images/boll-spirit-cn-x-code-90g/07.jpg"></td>
      <td>Boll Spirit | CN | X-Code | 90g</td>
      <td style="text-align:right">$102</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/boll-spirit-o-code-cn-86g/01.thumb.webp" data-full-src="/images/boll-spirit-o-code-cn-86g/01.jpg" srcset="/images/boll-spirit-o-code-cn-86g/01.thumb-240.webp 180w, /images/boll-spirit-o-code-cn-86g/01.thumb-480.webp 360w, /images/boll-spirit-o-code-cn-86g/01.thumb.webp 540w, /images/boll-spirit-o-code-cn-86g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Boll SPIRIT | O-Code | CN | 86g" loading="lazy" data-gallery="/images/boll-spirit-o-code-cn-86g/01.jpg,/images/boll-spirit-o-code-cn-86g/02.jpg,/images/boll-spirit-o-code-cn-86g/03.jpg,/images/boll-spirit-o-code-cn-86g/04.jpg,/images/boll-spirit-o-code-cn-86g/05.jpg,/images/boll-spirit-o-code-cn-86g/06.jpg,/images/boll-spirit-o-code-cn-86g/07.jpg,/images/boll-spirit-o-code-cn-86g/08.jpg"></td>
      <td>Boll SPIRIT | O-Code | CN | 86g</td>
      <td style="text-align:right">$210</td>
    </tr>
<tr data-category="donic">
      <td><img src="/images/donic-zhang-jike-new-era-de-86g/01.thumb.webp" data-full-src="/images/donic-zhang-jike-new-era-de-86g/01.jpg" srcset="/images/donic-zhang-jike-new-era-de-86g/01.thumb-240.webp 180w, /images/donic-zhang-jike-new-era-de-86g/01.thumb-480.webp 360w, /images/donic-zhang-jike-new-era-de-86g/01.thumb.webp 540w, /images/donic-zhang-jike-new-era-de-86g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DONIC Zhang Jike | NEW ERA | DE | 86g" loading="lazy" data-gallery="/images/donic-zhang-jike-new-era-de-86g/01.jpg,/images/donic-zhang-jike-new-era-de-86g/02.jpg,/images/donic-zhang-jike-new-era-de-86g/03.jpg,/images/donic-zhang-jike-new-era-de-86g/04.jpg,/images/donic-zhang-jike-new-era-de-86g/05.jpg,/images/donic-zhang-jike-new-era-de-86g/06.jpg"></td>
      <td>DONIC Zhang Jike | NEW ERA | DE | 86g</td>
      <td style="text-align:right">$120</td>
    </tr>
<tr data-category="donic">
      <td><img src="/images/donic-zhang-jike-original-carbon-de-91g/01.thumb.webp" data-full-src="/images/donic-zhang-jike-original-carbon-de-91g/01.jpg" srcset="/images/donic-zhang-jike-original-carbon-de-91g/01.thumb-240.webp 180w, /images/donic-zhang-jike-original-carbon-de-91g/01.thumb-480.webp 360w, /images/donic-zhang-jike-original-carbon-de-91g/01.thumb.webp 540w, /images/donic-zhang-jike-original-carbon-de-91g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DONIC Zhang Jike | Original Carbon | DE | 91g" loading="lazy" data-gallery="/images/donic-zhang-jike-original-carbon-de-91g/01.jpg,/images/donic-zhang-jike-original-carbon-de-91g/02.jpg,/images/donic-zhang-jike-original-carbon-de-91g/03.jpg,/images/donic-zhang-jike-original-carbon-de-91g/04.jpg,/images/donic-zhang-jike-original-carbon-de-91g/05.jpg,/images/donic-zhang-jike-original-carbon-de-91g/06.jpg"></td>
      <td>DONIC Zhang Jike | Original Carbon | DE | 91g</td>
      <td style="text-align:right">$153</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/harimoto-szlc-u-code-cn/01.thumb.webp" data-full-src="/images/harimoto-szlc-u-code-cn/01.jpg" srcset="/images/harimoto-szlc-u-code-cn/01.thumb-240.webp 180w, /images/harimoto-szlc-u-code-cn/01.thumb-480.webp 360w, /images/harimoto-szlc-u-code-cn/01.thumb.webp 540w, /images/harimoto-szlc-u-code-cn/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Harimoto SZLC | U-Code | CN" loading="lazy" data-gallery="/images/harimoto-szlc-u-code-cn/01.jpg,/images/harimoto-szlc-u-code-cn/02.jpg,/images/harimoto-szlc-u-code-cn/03.jpg,/images/harimoto-szlc-u-code-cn/04.jpg,/images/harimoto-szlc-u-code-cn/05.jpg,/images/harimoto-szlc-u-code-cn/06.jpg,/images/harimoto-szlc-u-code-cn/07.jpg"></td>
      <td>Harimoto SZLC | U-Code | CN</td>
      <td style="text-align:right">$195</td>
    </tr>
<tr data-added="2026-09-03" data-category="butterfly">
      <td><img src="/images/lin-gaoyuan-alc-t-code-cn-an-89g/01.thumb.webp" data-full-src="/images/lin-gaoyuan-alc-t-code-cn-an-89g/01.webp" srcset="/images/lin-gaoyuan-alc-t-code-cn-an-89g/01.thumb-240.webp 180w, /images/lin-gaoyuan-alc-t-code-cn-an-89g/01.thumb-480.webp 360w, /images/lin-gaoyuan-alc-t-code-cn-an-89g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Lin Gaoyuan ALC | T-Code | CN | AN | 89g" loading="lazy" data-gallery="/images/lin-gaoyuan-alc-t-code-cn-an-89g/01.webp,/images/lin-gaoyuan-alc-t-code-cn-an-89g/02.webp,/images/lin-gaoyuan-alc-t-code-cn-an-89g/03.jpg,/images/lin-gaoyuan-alc-t-code-cn-an-89g/04.jpg,/images/lin-gaoyuan-alc-t-code-cn-an-89g/05.jpg,/images/lin-gaoyuan-alc-t-code-cn-an-89g/06.jpg,/images/lin-gaoyuan-alc-t-code-cn-an-89g/07.jpg,/images/lin-gaoyuan-alc-t-code-cn-an-89g/08.jpg"></td>
      <td>Lin Gaoyuan ALC | T-Code | CN | AN | 89g</td>
      <td style="text-align:right">$150</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/maze-advance-cn-78g/01.thumb.webp" data-full-src="/images/maze-advance-cn-78g/01.jpg" srcset="/images/maze-advance-cn-78g/01.thumb-240.webp 180w, /images/maze-advance-cn-78g/01.thumb-480.webp 360w, /images/maze-advance-cn-78g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Maze Advance | CN | 78g" loading="lazy" data-gallery="/images/maze-advance-cn-78g/01.jpg,/images/maze-advance-cn-78g/02.jpg,/images/maze-advance-cn-78g/03.jpg,/images/maze-advance-cn-78g/04.jpg,/images/maze-advance-cn-78g/05.jpg,/images/maze-advance-cn-78g/06.jpg,/images/maze-advance-cn-78g/07.jpg,/images/maze-advance-cn-78g/08.jpg"></td>
      <td>Maze Advance | CN | 78g</td>
      <td style="text-align:right">$36</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/maze-advance-jp-85g/01.thumb.webp" data-full-src="/images/maze-advance-jp-85g/01.jpg" srcset="/images/maze-advance-jp-85g/01.thumb-240.webp 180w, /images/maze-advance-jp-85g/01.thumb-480.webp 360w, /images/maze-advance-jp-85g/01.thumb.webp 540w, /images/maze-advance-jp-85g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Maze Advance | JP | 85g" loading="lazy" data-gallery="/images/maze-advance-jp-85g/01.jpg,/images/maze-advance-jp-85g/02.jpg,/images/maze-advance-jp-85g/03.jpg,/images/maze-advance-jp-85g/04.jpg,/images/maze-advance-jp-85g/05.jpg,/images/maze-advance-jp-85g/06.jpg,/images/maze-advance-jp-85g/07.jpg"></td>
      <td>Maze Advance | JP | 85g</td>
      <td style="text-align:right">$30</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/ovtcharov-alc-v-code-cn-90g/01.thumb.webp" data-full-src="/images/ovtcharov-alc-v-code-cn-90g/01.jpg" srcset="/images/ovtcharov-alc-v-code-cn-90g/01.thumb-240.webp 180w, /images/ovtcharov-alc-v-code-cn-90g/01.thumb-480.webp 360w, /images/ovtcharov-alc-v-code-cn-90g/01.thumb.webp 540w, /images/ovtcharov-alc-v-code-cn-90g/01.jpg 640w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Ovtcharov ALC | V-Code | CN | 90g" loading="lazy" data-gallery="/images/ovtcharov-alc-v-code-cn-90g/01.jpg,/images/ovtcharov-alc-v-code-cn-90g/02.jpg,/images/ovtcharov-alc-v-code-cn-90g/03.jpg,/images/ovtcharov-alc-v-code-cn-90g/04.jpg,/images/ovtcharov-alc-v-code-cn-90g/05.jpg,/images/ovtcharov-alc-v-code-cn-90g/06.jpg,/images/ovtcharov-alc-v-code-cn-90g/07.jpg"></td>
      <td>Ovtcharov ALC | V-Code | CN | 90g</td>
      <td style="text-align:right">$102</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/ovtcharov-alc/01.thumb.webp" data-full-src="/images/ovtcharov-alc/01.webp" srcset="/images/ovtcharov-alc/01.thumb-240.webp 180w, /images/ovtcharov-alc/01.thumb-480.webp 360w, /images/ovtcharov-alc/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Ovtcharov ALC | X-Code | CN | 91g" loading="lazy" data-gallery="/images/ovtcharov-alc/01.webp,/images/ovtcharov-alc/02.webp,/images/ovtcharov-alc/03.jpg,/images/ovtcharov-alc/04.jpg,/images/ovtcharov-alc/05.jpg,/images/ovtcharov-alc/06.jpg,/images/ovtcharov-alc/07.jpg"></td>
      <td>Ovtcharov ALC | X-Code | CN | 91g</td>
      <td style="text-align:right">$101</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/boll666/01.thumb.webp" data-full-src="/images/boll666/01.jpg" srcset="/images/boll666/01.thumb-240.webp 180w, /images/boll666/01.thumb-480.webp 360w, /images/boll666/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Boll T5000 | M-Code | CN | 90g" loading="lazy" data-gallery="/images/boll666/01.jpg,/images/boll666/02.jpg,/images/boll666/03.jpg,/images/boll666/04.jpg,/images/boll666/05.jpg,/images/boll666/06.jpg,/images/boll666/07.jpg,/images/boll666/08.jpg,/images/boll666/09.jpg"></td>
      <td>Boll T5000 | M-Code | CN | 90g</td>
      <td style="text-align:right">$159</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/boll-zlc-old-n-code-86g/01.thumb.webp" data-full-src="/images/boll-zlc-old-n-code-86g/01.jpg" srcset="/images/boll-zlc-old-n-code-86g/01.thumb-240.webp 180w, /images/boll-zlc-old-n-code-86g/01.thumb-480.webp 360w, /images/boll-zlc-old-n-code-86g/01.thumb.webp 540w, /images/boll-zlc-old-n-code-86g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Boll ZLC | Old N-Code | 86g" loading="lazy" data-gallery="/images/boll-zlc-old-n-code-86g/01.jpg,/images/boll-zlc-old-n-code-86g/02.jpg,/images/boll-zlc-old-n-code-86g/03.jpg,/images/boll-zlc-old-n-code-86g/04.jpg,/images/boll-zlc-old-n-code-86g/05.jpg,/images/boll-zlc-old-n-code-86g/06.jpg,/images/boll-zlc-old-n-code-86g/07.jpg"></td>
      <td>Boll ZLC | Old N-Code | 86g</td>
      <td style="text-align:right">$166</td>
    </tr>
<tr data-category="stiga">
      <td><img src="/images/cybershape-wood-cwt-cs-86g/01.thumb.webp" data-full-src="/images/cybershape-wood-cwt-cs-86g/01.jpg" srcset="/images/cybershape-wood-cwt-cs-86g/01.thumb-240.webp 180w, /images/cybershape-wood-cwt-cs-86g/01.thumb-480.webp 360w, /images/cybershape-wood-cwt-cs-86g/01.thumb.webp 540w, /images/cybershape-wood-cwt-cs-86g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Cybershape Wood CWT | CS | 86g" loading="lazy" data-gallery="/images/cybershape-wood-cwt-cs-86g/01.jpg,/images/cybershape-wood-cwt-cs-86g/02.jpg,/images/cybershape-wood-cwt-cs-86g/03.jpg,/images/cybershape-wood-cwt-cs-86g/04.jpg,/images/cybershape-wood-cwt-cs-86g/05.jpg,/images/cybershape-wood-cwt-cs-86g/06.jpg"></td>
      <td>Cybershape Wood CWT | CS | 86g</td>
      <td style="text-align:right">$60</td>
    </tr>
<tr data-category="darker">
      <td><img src="/images/darker-1-ply-hinoki-cs-90g/01.thumb.webp" data-full-src="/images/darker-1-ply-hinoki-cs-90g/01.jpg" srcset="/images/darker-1-ply-hinoki-cs-90g/01.thumb-240.webp 180w, /images/darker-1-ply-hinoki-cs-90g/01.thumb-480.webp 360w, /images/darker-1-ply-hinoki-cs-90g/01.thumb.webp 540w, /images/darker-1-ply-hinoki-cs-90g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DARKER 1-Ply Hinoki | CS | 90g" loading="lazy" data-gallery="/images/darker-1-ply-hinoki-cs-90g/01.jpg,/images/darker-1-ply-hinoki-cs-90g/02.jpg,/images/darker-1-ply-hinoki-cs-90g/03.jpg,/images/darker-1-ply-hinoki-cs-90g/04.jpg,/images/darker-1-ply-hinoki-cs-90g/05.jpg,/images/darker-1-ply-hinoki-cs-90g/06.jpg,/images/darker-1-ply-hinoki-cs-90g/07.jpg"></td>
      <td>DARKER 1-Ply Hinoki | CS | 90g</td>
      <td style="text-align:right">$118</td>
    </tr>
<tr data-category="dhs">
      <td><img src="/images/dhs-n301-no-008-cs-85g/01.thumb.webp" data-full-src="/images/dhs-n301-no-008-cs-85g/01.jpg" srcset="/images/dhs-n301-no-008-cs-85g/01.thumb-240.webp 180w, /images/dhs-n301-no-008-cs-85g/01.thumb-480.webp 360w, /images/dhs-n301-no-008-cs-85g/01.thumb.webp 540w, /images/dhs-n301-no-008-cs-85g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS N301 | No.008 | CS | 85g" loading="lazy" data-gallery="/images/dhs-n301-no-008-cs-85g/01.jpg,/images/dhs-n301-no-008-cs-85g/02.jpg,/images/dhs-n301-no-008-cs-85g/03.jpg,/images/dhs-n301-no-008-cs-85g/04.jpg,/images/dhs-n301-no-008-cs-85g/05.jpg,/images/dhs-n301-no-008-cs-85g/06.jpg,/images/dhs-n301-no-008-cs-85g/07.jpg"></td>
      <td>DHS N301 | No.008 | CS | 85g</td>
      <td style="text-align:right">$200</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/harimoto-zlc/01.thumb.webp" data-full-src="/images/harimoto-zlc/01.jpg" srcset="/images/harimoto-zlc/01.thumb-240.webp 180w, /images/harimoto-zlc/01.thumb-480.webp 360w, /images/harimoto-zlc/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Harimoto ZLC | CN | Y-Code | 84g" loading="lazy" data-gallery="/images/harimoto-zlc/01.jpg,/images/harimoto-zlc/02.jpg,/images/harimoto-zlc/03.jpg,/images/harimoto-zlc/04.jpg,/images/harimoto-zlc/05.jpg,/images/harimoto-zlc/06.jpg,/images/harimoto-zlc/07.jpg,/images/harimoto-zlc/08.jpg"></td>
      <td>Harimoto ZLC | CN | Y-Code | 84g</td>
      <td style="text-align:right">$119</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/innerforce-layer-zlf-cn-q-code-86g/01.thumb.webp" data-full-src="/images/innerforce-layer-zlf-cn-q-code-86g/01.jpg" srcset="/images/innerforce-layer-zlf-cn-q-code-86g/01.thumb-240.webp 180w, /images/innerforce-layer-zlf-cn-q-code-86g/01.thumb-480.webp 360w, /images/innerforce-layer-zlf-cn-q-code-86g/01.thumb.webp 540w, /images/innerforce-layer-zlf-cn-q-code-86g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Innerforce Layer ZLF | CN | Q-Code | 86g" loading="lazy" data-gallery="/images/innerforce-layer-zlf-cn-q-code-86g/01.jpg,/images/innerforce-layer-zlf-cn-q-code-86g/02.jpg,/images/innerforce-layer-zlf-cn-q-code-86g/03.jpg,/images/innerforce-layer-zlf-cn-q-code-86g/04.jpg,/images/innerforce-layer-zlf-cn-q-code-86g/05.jpg,/images/innerforce-layer-zlf-cn-q-code-86g/06.jpg,/images/innerforce-layer-zlf-cn-q-code-86g/07.jpg"></td>
      <td>Innerforce Layer ZLF | CN | Q-Code | 86g</td>
      <td style="text-align:right">$93</td>
    </tr>
<tr data-category="joola">
      <td><img src="/images/joola-hrd-88g/01.thumb.webp" data-full-src="/images/joola-hrd-88g/01.jpg" srcset="/images/joola-hrd-88g/01.thumb-240.webp 180w, /images/joola-hrd-88g/01.thumb-480.webp 360w, /images/joola-hrd-88g/01.thumb.webp 540w, /images/joola-hrd-88g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="JOOLA HRD | 88g" loading="lazy" data-gallery="/images/joola-hrd-88g/01.jpg,/images/joola-hrd-88g/02.jpg,/images/joola-hrd-88g/03.jpg,/images/joola-hrd-88g/04.jpg,/images/joola-hrd-88g/05.jpg,/images/joola-hrd-88g/06.jpg,/images/joola-hrd-88g/07.jpg"></td>
      <td>JOOLA HRD | 88g</td>
      <td style="text-align:right">$113</td>
    </tr>
<tr data-added="2026-08-28" data-category="butterfly">
      <td><img src="/images/koffel-flegel-j-code-cn-84g/01.thumb.webp" data-full-src="/images/koffel-flegel-j-code-cn-84g/01.webp" srcset="/images/koffel-flegel-j-code-cn-84g/01.thumb-240.webp 180w, /images/koffel-flegel-j-code-cn-84g/01.thumb-480.webp 360w, /images/koffel-flegel-j-code-cn-84g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Koffel Flegel | J-Code | CN | 84g" loading="lazy" data-gallery="/images/koffel-flegel-j-code-cn-84g/01.webp,/images/koffel-flegel-j-code-cn-84g/02.webp,/images/koffel-flegel-j-code-cn-84g/03.jpg,/images/koffel-flegel-j-code-cn-84g/04.jpg,/images/koffel-flegel-j-code-cn-84g/05.jpg,/images/koffel-flegel-j-code-cn-84g/06.jpg,/images/koffel-flegel-j-code-cn-84g/07.jpg"></td>
      <td>Koffel Flegel | J-Code | CN | 84g</td>
      <td style="text-align:right">$236</td>
    </tr>
<tr data-category="nittaku">
      <td><img src="/images/koki-niwa-wood-86g/01.thumb.webp" data-full-src="/images/koki-niwa-wood-86g/01.jpg" srcset="/images/koki-niwa-wood-86g/01.thumb-240.webp 180w, /images/koki-niwa-wood-86g/01.thumb-480.webp 360w, /images/koki-niwa-wood-86g/01.thumb.webp 540w, /images/koki-niwa-wood-86g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Koki Niwa Wood | 86g" loading="lazy" data-gallery="/images/koki-niwa-wood-86g/01.jpg,/images/koki-niwa-wood-86g/02.jpg,/images/koki-niwa-wood-86g/03.jpg,/images/koki-niwa-wood-86g/04.jpg,/images/koki-niwa-wood-86g/05.jpg,/images/koki-niwa-wood-86g/06.jpg,/images/koki-niwa-wood-86g/07.jpg"></td>
      <td>Koki Niwa Wood | 86g</td>
      <td style="text-align:right">$73</td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/minion-jp-y-code-92g/01.thumb.webp" data-full-src="/images/minion-jp-y-code-92g/01.webp" srcset="/images/minion-jp-y-code-92g/01.thumb-240.webp 180w, /images/minion-jp-y-code-92g/01.thumb-480.webp 360w, /images/minion-jp-y-code-92g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Minion (JP) | Y-Code | 92g" loading="lazy" data-gallery="/images/minion-jp-y-code-92g/01.webp,/images/minion-jp-y-code-92g/02.webp,/images/minion-jp-y-code-92g/03.jpg,/images/minion-jp-y-code-92g/04.jpg,/images/minion-jp-y-code-92g/05.jpg,/images/minion-jp-y-code-92g/06.jpg,/images/minion-jp-y-code-92g/07.jpg"></td>
      <td>Minion (JP) | Y-Code | 92g</td>
      <td style="text-align:right">$110</td>
    </tr>
<tr data-category="nittaku">
      <td><img src="/images/nittaku-tornado-king-power-85g/01.thumb.webp" data-full-src="/images/nittaku-tornado-king-power-85g/01.webp" srcset="/images/nittaku-tornado-king-power-85g/01.thumb-240.webp 180w, /images/nittaku-tornado-king-power-85g/01.thumb-480.webp 360w, /images/nittaku-tornado-king-power-85g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Nittaku Tornado King Power | 85g" loading="lazy" data-gallery="/images/nittaku-tornado-king-power-85g/01.webp,/images/nittaku-tornado-king-power-85g/02.jpg,/images/nittaku-tornado-king-power-85g/03.jpg,/images/nittaku-tornado-king-power-85g/04.jpg,/images/nittaku-tornado-king-power-85g/05.jpg,/images/nittaku-tornado-king-power-85g/06.jpg,/images/nittaku-tornado-king-power-85g/07.webp"></td>
      <td>Nittaku Tornado King Power | 85g</td>
      <td style="text-align:right">$92</td>
    </tr>
<tr data-added="2026-08-28" data-category="butterfly">
      <td><img src="/images/sk-carbon-x-code-cn-79g/01.thumb.webp" data-full-src="/images/sk-carbon-x-code-cn-79g/01.webp" srcset="/images/sk-carbon-x-code-cn-79g/01.thumb-240.webp 180w, /images/sk-carbon-x-code-cn-79g/01.thumb-480.webp 360w, /images/sk-carbon-x-code-cn-79g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="SK Carbon | X-Code | CN | 79g" loading="lazy" data-gallery="/images/sk-carbon-x-code-cn-79g/01.webp,/images/sk-carbon-x-code-cn-79g/02.webp,/images/sk-carbon-x-code-cn-79g/03.jpg,/images/sk-carbon-x-code-cn-79g/04.jpg,/images/sk-carbon-x-code-cn-79g/05.jpg,/images/sk-carbon-x-code-cn-79g/06.jpg,/images/sk-carbon-x-code-cn-79g/07.webp,/images/sk-carbon-x-code-cn-79g/08.jpg,/images/sk-carbon-x-code-cn-79g/09.jpg"></td>
      <td>SK Carbon | X-Code | CN | 79g</td>
      <td style="text-align:right">$53</td>
    </tr>
<tr data-added="2026-08-28" data-category="stiga">
      <td><img src="/images/stiga-purple-carbon-king-v1-78g/01.thumb.webp" data-full-src="/images/stiga-purple-carbon-king-v1-78g/01.webp" srcset="/images/stiga-purple-carbon-king-v1-78g/01.thumb-240.webp 180w, /images/stiga-purple-carbon-king-v1-78g/01.thumb-480.webp 360w, /images/stiga-purple-carbon-king-v1-78g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="STIGA | Purple Carbon King | V1 | 78g" loading="lazy" data-gallery="/images/stiga-purple-carbon-king-v1-78g/01.webp,/images/stiga-purple-carbon-king-v1-78g/02.webp,/images/stiga-purple-carbon-king-v1-78g/03.jpg,/images/stiga-purple-carbon-king-v1-78g/04.jpg,/images/stiga-purple-carbon-king-v1-78g/05.jpg,/images/stiga-purple-carbon-king-v1-78g/06.webp,/images/stiga-purple-carbon-king-v1-78g/07.jpg"></td>
      <td>STIGA | Purple Carbon King | V1 | 78g</td>
      <td style="text-align:right">$35</td>
    </tr>
<tr data-category="xiom">
      <td><img src="/images/xiom-ice-azxi-91g/01.thumb.webp" data-full-src="/images/xiom-ice-azxi-91g/01.jpg" srcset="/images/xiom-ice-azxi-91g/01.thumb-240.webp 180w, /images/xiom-ice-azxi-91g/01.thumb-480.webp 360w, /images/xiom-ice-azxi-91g/01.thumb.webp 540w, /images/xiom-ice-azxi-91g/01.thumb-1000.webp 750w, /images/xiom-ice-azxi-91g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="XIOM ICE AZXI | 91g" loading="lazy" data-gallery="/images/xiom-ice-azxi-91g/01.jpg,/images/xiom-ice-azxi-91g/02.jpg,/images/xiom-ice-azxi-91g/03.jpg,/images/xiom-ice-azxi-91g/04.jpg,/images/xiom-ice-azxi-91g/05.jpg,/images/xiom-ice-azxi-91g/06.jpg,/images/xiom-ice-azxi-91g/07.jpg"></td>
      <td>XIOM ICE AZXI | 91g</td>
      <td style="text-align:right">$130</td>
    </tr>
<tr data-category="yasaka">
      <td><img src="/images/yasaka-alnade-cs-84g/01.thumb.webp" data-full-src="/images/yasaka-alnade-cs-84g/01.jpg" srcset="/images/yasaka-alnade-cs-84g/01.thumb-240.webp 180w, /images/yasaka-alnade-cs-84g/01.thumb-480.webp 360w, /images/yasaka-alnade-cs-84g/01.thumb.webp 540w, /images/yasaka-alnade-cs-84g/01.thumb-1000.webp 750w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Yasaka Alnade | CS | 84g" loading="lazy" data-gallery="/images/yasaka-alnade-cs-84g/01.jpg,/images/yasaka-alnade-cs-84g/02.jpg,/images/yasaka-alnade-cs-84g/03.jpg,/images/yasaka-alnade-cs-84g/04.jpg,/images/yasaka-alnade-cs-84g/05.jpg,/images/yasaka-alnade-cs-84g/06.jpg"></td>
      <td>Yasaka Alnade | CS | 84g</td>
      <td style="text-align:right">$50</td>
    </tr>
<tr data-category="yinhe">
      <td><img src="/images/yinhe-cttaa-special-89g/01.thumb.webp" data-full-src="/images/yinhe-cttaa-special-89g/01.jpg" srcset="/images/yinhe-cttaa-special-89g/01.thumb-240.webp 180w, /images/yinhe-cttaa-special-89g/01.thumb-480.webp 360w, /images/yinhe-cttaa-special-89g/01.thumb.webp 540w, /images/yinhe-cttaa-special-89g/01.thumb-1000.webp 750w, /images/yinhe-cttaa-special-89g/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Yinhe CTTAA Special | 89g" loading="lazy" data-gallery="/images/yinhe-cttaa-special-89g/01.jpg,/images/yinhe-cttaa-special-89g/02.jpg,/images/yinhe-cttaa-special-89g/03.jpg,/images/yinhe-cttaa-special-89g/04.jpg,/images/yinhe-cttaa-special-89g/05.jpg"></td>
      <td>Yinhe CTTAA Special | 89g</td>
      <td style="text-align:right">$75</td>
    </tr>
<tr data-added="2026-09-14" data-category="dhs">
      <td><img src="/images/long-5x-cs-87g/01.thumb.webp" data-full-src="/images/long-5x-cs-87g/01.jpg" srcset="/images/long-5x-cs-87g/01.thumb-240.webp 180w, /images/long-5x-cs-87g/01.thumb-480.webp 360w, /images/long-5x-cs-87g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS Long 5x | CS | 87g | Without box" loading="lazy" data-gallery="/images/long-5x-cs-87g/01.jpg,/images/long-5x-cs-87g/02.jpg,/images/long-5x-cs-87g/03.jpg,/images/long-5x-cs-87g/04.jpg,/images/long-5x-cs-87g/05.jpg,/images/long-5x-cs-87g/06.jpg,/images/long-5x-cs-87g/07.jpg"></td>
      <td>DHS Long 5x | CS | 87g | Without box</td>
      <td style="text-align:right">$66</td>
    </tr>
<tr data-added="2026-09-20" data-category="butterfly">
      <td><img src="/images/fan-zd-salc-x-code-cn-91g/01.thumb.webp" data-full-src="/images/fan-zd-salc-x-code-cn-91g/01.webp" srcset="/images/fan-zd-salc-x-code-cn-91g/01.thumb-240.webp 180w, /images/fan-zd-salc-x-code-cn-91g/01.thumb-480.webp 360w, /images/fan-zd-salc-x-code-cn-91g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Fan ZD SALC | X-Code | CN | 91g | Without box" loading="lazy" data-gallery="/images/fan-zd-salc-x-code-cn-91g/01.webp,/images/fan-zd-salc-x-code-cn-91g/02.webp,/images/fan-zd-salc-x-code-cn-91g/03.jpg,/images/fan-zd-salc-x-code-cn-91g/04.jpg,/images/fan-zd-salc-x-code-cn-91g/05.jpg,/images/fan-zd-salc-x-code-cn-91g/06.jpg,/images/fan-zd-salc-x-code-cn-91g/07.jpg,/images/fan-zd-salc-x-code-cn-91g/08.jpg"></td>
      <td>Fan ZD SALC | X-Code | CN | 91g | Without box</td>
      <td style="text-align:right">$125</td>
    </tr>
<tr data-added="2026-09-22" data-category="butterfly">
      <td><img src="/images/butterfly-senkoh-ft-93g/01.thumb.webp" data-full-src="/images/butterfly-senkoh-ft-93g/01.webp" srcset="/images/butterfly-senkoh-ft-93g/01.thumb-240.webp 180w, /images/butterfly-senkoh-ft-93g/01.thumb-480.webp 360w, /images/butterfly-senkoh-ft-93g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Butterfly Senkoh FT | 93g | Without box" loading="lazy" data-gallery="/images/butterfly-senkoh-ft-93g/01.webp,/images/butterfly-senkoh-ft-93g/02.jpg,/images/butterfly-senkoh-ft-93g/03.jpg,/images/butterfly-senkoh-ft-93g/04.jpg,/images/butterfly-senkoh-ft-93g/05.jpg,/images/butterfly-senkoh-ft-93g/06.webp,/images/butterfly-senkoh-ft-93g/07.webp,/images/butterfly-senkoh-ft-93g/08.jpg"></td>
      <td>Butterfly Senkoh FT | 93g | Without box</td>
      <td style="text-align:right">$107</td>
    </tr>
<tr data-added="2026-09-22" data-category="butterfly">
      <td><img src="/images/lin-yun-ju-szlc-cn-y-code-86g/01.thumb.webp" data-full-src="/images/lin-yun-ju-szlc-cn-y-code-86g/01.webp" srcset="/images/lin-yun-ju-szlc-cn-y-code-86g/01.thumb-240.webp 180w, /images/lin-yun-ju-szlc-cn-y-code-86g/01.thumb-480.webp 360w, /images/lin-yun-ju-szlc-cn-y-code-86g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Lin Yun-Ju SZLC | CN | Y-code | 86g | Without box" loading="lazy" data-gallery="/images/lin-yun-ju-szlc-cn-y-code-86g/01.webp,/images/lin-yun-ju-szlc-cn-y-code-86g/02.jpg,/images/lin-yun-ju-szlc-cn-y-code-86g/03.jpg,/images/lin-yun-ju-szlc-cn-y-code-86g/04.jpg,/images/lin-yun-ju-szlc-cn-y-code-86g/05.jpg,/images/lin-yun-ju-szlc-cn-y-code-86g/06.jpg,/images/lin-yun-ju-szlc-cn-y-code-86g/07.jpg,/images/lin-yun-ju-szlc-cn-y-code-86g/08.jpg,/images/lin-yun-ju-szlc-cn-y-code-86g/09.jpg"></td>
      <td>Lin Yun-Ju SZLC | CN | Y-code | 86g | Without box</td>
      <td style="text-align:right">$159</td>
    </tr>
<tr data-added="2026-09-23" data-category="butterfly">
      <td><img src="/images/boll-zlc-cn-y-code-82g/01.thumb.webp" data-full-src="/images/boll-zlc-cn-y-code-82g/01.jpg" srcset="/images/boll-zlc-cn-y-code-82g/01.thumb-240.webp 180w, /images/boll-zlc-cn-y-code-82g/01.thumb-480.webp 360w, /images/boll-zlc-cn-y-code-82g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Boll ZLC | CN | Y-code | 82g | Without box" loading="lazy" data-gallery="/images/boll-zlc-cn-y-code-82g/01.jpg,/images/boll-zlc-cn-y-code-82g/02.jpg,/images/boll-zlc-cn-y-code-82g/03.jpg,/images/boll-zlc-cn-y-code-82g/04.jpg,/images/boll-zlc-cn-y-code-82g/05.jpg,/images/boll-zlc-cn-y-code-82g/06.jpg,/images/boll-zlc-cn-y-code-82g/07.jpg,/images/boll-zlc-cn-y-code-82g/08.jpg"></td>
      <td>Boll ZLC | CN | Y-code | 82g | Without box</td>
      <td style="text-align:right">$130</td>
    </tr>
<tr data-added="2026-09-28" data-category="butterfly">
      <td><img src="/images/lin-gaoyuan-alc-t-code-cn-90g/01.thumb.webp" data-full-src="/images/lin-gaoyuan-alc-t-code-cn-90g/01.jpg" srcset="/images/lin-gaoyuan-alc-t-code-cn-90g/01.thumb-240.webp 180w, /images/lin-gaoyuan-alc-t-code-cn-90g/01.thumb-480.webp 360w, /images/lin-gaoyuan-alc-t-code-cn-90g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Lin Gaoyuan ALC | T-Code | CN | 90g | Without box" loading="lazy" data-gallery="/images/lin-gaoyuan-alc-t-code-cn-90g/01.jpg,/images/lin-gaoyuan-alc-t-code-cn-90g/02.jpg,/images/lin-gaoyuan-alc-t-code-cn-90g/03.jpg,/images/lin-gaoyuan-alc-t-code-cn-90g/04.jpg,/images/lin-gaoyuan-alc-t-code-cn-90g/05.jpg,/images/lin-gaoyuan-alc-t-code-cn-90g/06.jpg,/images/lin-gaoyuan-alc-t-code-cn-90g/07.jpg,/images/lin-gaoyuan-alc-t-code-cn-90g/08.jpg"></td>
      <td>Lin Gaoyuan ALC | T-Code | CN | 90g | Without box</td>
      <td style="text-align:right">$165</td>
    </tr>
<tr data-added="2026-09-30" data-category="butterfly">
      <td><img src="/images/zhang-jk-szlc-v-code-cn-95g/01.jpg" alt="Zhang JK SZLC | V-Code | CN | 95g | Without box" loading="lazy" data-gallery="/images/zhang-jk-szlc-v-code-cn-95g/01.jpg,/images/zhang-jk-szlc-v-code-cn-95g/02.jpg,/images/zhang-jk-szlc-v-code-cn-95g/03.jpg,/images/zhang-jk-szlc-v-code-cn-95g/04.jpg,/images/zhang-jk-szlc-v-code-cn-95g/05.jpg,/images/zhang-jk-szlc-v-code-cn-95g/06.jpg,/images/zhang-jk-szlc-v-code-cn-95g/07.jpg,/images/zhang-jk-szlc-v-code-cn-95g/08.jpg"></td>
      <td>Zhang JK SZLC | V-Code | CN | 95g | Without box</td>
      <td style="text-align:right">$213</td>
    </tr>
<tr data-added="2026-10-02" data-category="butterfly">
      <td><img src="/images/viscaria-golden-cn-x-code-92g/01.jpg" alt="Viscaria Golden | CN | X-Code | 92g" loading="lazy" data-gallery="/images/viscaria-golden-cn-x-code-92g/01.jpg,/images/viscaria-golden-cn-x-code-92g/02.jpg,/images/viscaria-golden-cn-x-code-92g/03.jpg,/images/viscaria-golden-cn-x-code-92g/04.jpg,/images/viscaria-golden-cn-x-code-92g/05.jpg,/images/viscaria-golden-cn-x-code-92g/06.jpg"></td>
      <td>Viscaria Golden | CN | X-Code | 92g</td>
      <td style="text-align:right">$618</td>
    </tr>
<tr data-added="2026-10-03" data-category="butterfly">
      <td><img src="/images/viscaria-golden-cn-v-code-91g/01.thumb.webp" data-full-src="/images/viscaria-golden-cn-v-code-91g/01.jpg" srcset="/images/viscaria-golden-cn-v-code-91g/01.thumb-240.webp 135w, /images/viscaria-golden-cn-v-code-91g/01.thumb-480.webp 270w, /images/viscaria-golden-cn-v-code-91g/01.thumb.webp 405w, /images/viscaria-golden-cn-v-code-91g/01.jpg 1080w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Viscaria Golden | CN | V-Code | 91g" loading="lazy" data-gallery="/images/viscaria-golden-cn-v-code-91g/01.jpg,/images/viscaria-golden-cn-v-code-91g/02.jpg,/images/viscaria-golden-cn-v-code-91g/03.jpg,/images/viscaria-golden-cn-v-code-91g/04.jpg,/images/viscaria-golden-cn-v-code-91g/05.jpg,/images/viscaria-golden-cn-v-code-91g/06.jpg,/images/viscaria-golden-cn-v-code-91g/07.jpg,/images/viscaria-golden-cn-v-code-91g/08.jpg"></td>
      <td>Viscaria Golden | CN | V-Code | 91g</td>
      <td style="text-align:right">$669</td>
    </tr>
<tr data-added="2026-10-04" data-category="dhs">
      <td><img src="/images/dhs-w968-no-06-87g/01.thumb.webp" data-full-src="/images/dhs-w968-no-06-87g/01.jpg" srcset="/images/dhs-w968-no-06-87g/01.thumb-240.webp 180w, /images/dhs-w968-no-06-87g/01.thumb-480.webp 360w, /images/dhs-w968-no-06-87g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS W968 | No.06 | 87g" loading="lazy" data-gallery="/images/dhs-w968-no-06-87g/01.jpg,/images/dhs-w968-no-06-87g/02.jpg,/images/dhs-w968-no-06-87g/03.jpg,/images/dhs-w968-no-06-87g/04.jpg,/images/dhs-w968-no-06-87g/05.jpg,/images/dhs-w968-no-06-87g/06.jpg,/images/dhs-w968-no-06-87g/07.jpg"></td>
      <td>DHS W968 | No.06 | 87g</td>
      <td style="text-align:right">$270</td>
    </tr>
<tr data-added="2026-10-04" data-category="butterfly">
      <td><img src="/images/butterfly-effort-70th-anniversary-cn-v-code-85g/01.thumb.webp" data-full-src="/images/butterfly-effort-70th-anniversary-cn-v-code-85g/01.jpg" srcset="/images/butterfly-effort-70th-anniversary-cn-v-code-85g/01.thumb.webp 540w, /images/butterfly-effort-70th-anniversary-cn-v-code-85g/01.thumb-480.webp 360w, /images/butterfly-effort-70th-anniversary-cn-v-code-85g/01.thumb-240.webp 180w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Effort 70th Anniversary | CN | V-Code | 85g | Without box" loading="lazy" data-gallery="/images/butterfly-effort-70th-anniversary-cn-v-code-85g/01.jpg,/images/butterfly-effort-70th-anniversary-cn-v-code-85g/02.jpg,/images/butterfly-effort-70th-anniversary-cn-v-code-85g/03.jpg,/images/butterfly-effort-70th-anniversary-cn-v-code-85g/04.jpg,/images/butterfly-effort-70th-anniversary-cn-v-code-85g/05.jpg,/images/butterfly-effort-70th-anniversary-cn-v-code-85g/06.jpg,/images/butterfly-effort-70th-anniversary-cn-v-code-85g/07.jpg"></td>
      <td>Effort 70th Anniversary | CN | V-Code | 85g | Without box</td>
      <td style="text-align:right">$265</td>
    </tr>
<tr data-added="2026-10-07" data-category="dhs">
      <td><img src="/images/long-5-golden-grand-slam-121/01.thumb.webp" data-full-src="/images/long-5-golden-grand-slam-121/01.jpg" srcset="/images/long-5-golden-grand-slam-121/01.thumb-240.webp 180w, /images/long-5-golden-grand-slam-121/01.thumb-480.webp 360w, /images/long-5-golden-grand-slam-121/01.thumb.webp 540w, /images/long-5-golden-grand-slam-121/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Long 5 | Golden Grand Slam | 89g" loading="lazy" data-gallery="/images/long-5-golden-grand-slam-121/01.jpg,/images/long-5-golden-grand-slam-121/02.jpg,/images/long-5-golden-grand-slam-121/03.jpg,/images/long-5-golden-grand-slam-121/04.jpg,/images/long-5-golden-grand-slam-121/05.jpg,/images/long-5-golden-grand-slam-121/06.jpg,/images/long-5-golden-grand-slam-121/07.jpg"></td>
      <td>Long 5 | Golden Grand Slam | 89g</td>
      <td style="text-align:right">$98</td>
    </tr>
<tr data-added="2026-10-07" data-category="dhs">
      <td><img src="/images/w968-official-no-28/01.thumb.webp" data-full-src="/images/w968-official-no-28/01.jpg" srcset="/images/w968-official-no-28/01.thumb-240.webp 135w, /images/w968-official-no-28/01.thumb-480.webp 270w, /images/w968-official-no-28/01.thumb.webp 405w, /images/w968-official-no-28/01.jpg 1080w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS W968 | No.28" loading="lazy" data-gallery="/images/w968-official-no-28/01.jpg,/images/w968-official-no-28/02.jpg,/images/w968-official-no-28/03.jpg,/images/w968-official-no-28/04.jpg,/images/w968-official-no-28/05.jpg,/images/w968-official-no-28/06.jpg,/images/w968-official-no-28/07.jpg,/images/w968-official-no-28/08.jpg"></td>
      <td>DHS W968 | No.28</td>
      <td style="text-align:right">$233</td>
    </tr>
<tr data-added="2026-10-09" data-category="butterfly">
      <td><img src="/images/zhang-jike-t5000-cn-old-t-code/01.thumb.webp" data-full-src="/images/zhang-jike-t5000-cn-old-t-code/01.jpg" srcset="/images/zhang-jike-t5000-cn-old-t-code/01.thumb-240.webp 180w, /images/zhang-jike-t5000-cn-old-t-code/01.thumb-480.webp 360w, /images/zhang-jike-t5000-cn-old-t-code/01.thumb.webp 540w, /images/zhang-jike-t5000-cn-old-t-code/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Zhang Jike T5000 | CN | Old T-Code" loading="lazy" data-gallery="/images/zhang-jike-t5000-cn-old-t-code/01.jpg,/images/zhang-jike-t5000-cn-old-t-code/02.jpg,/images/zhang-jike-t5000-cn-old-t-code/03.jpg,/images/zhang-jike-t5000-cn-old-t-code/04.jpg,/images/zhang-jike-t5000-cn-old-t-code/05.jpg,/images/zhang-jike-t5000-cn-old-t-code/06.jpg,/images/zhang-jike-t5000-cn-old-t-code/07.jpg"></td>
      <td>Zhang Jike T5000 | CN | Old T-Code</td>
      <td style="text-align:right">$149</td>
    </tr>
<tr data-added="2026-10-09" data-category="butterfly">
      <td><img src="/images/maze-arylate-carbon-old-j-code/01.thumb.webp" data-full-src="/images/maze-arylate-carbon-old-j-code/01.jpg" srcset="/images/maze-arylate-carbon-old-j-code/01.thumb-240.webp 180w, /images/maze-arylate-carbon-old-j-code/01.thumb-480.webp 360w, /images/maze-arylate-carbon-old-j-code/01.thumb.webp 540w, /images/maze-arylate-carbon-old-j-code/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="M.Maze | Arylate-Carbon | Old J-Code | 90g" loading="lazy" data-gallery="/images/maze-arylate-carbon-old-j-code/01.jpg,/images/maze-arylate-carbon-old-j-code/02.jpg,/images/maze-arylate-carbon-old-j-code/03.jpg,/images/maze-arylate-carbon-old-j-code/04.jpg,/images/maze-arylate-carbon-old-j-code/05.jpg,/images/maze-arylate-carbon-old-j-code/06.jpg,/images/maze-arylate-carbon-old-j-code/07.jpg"></td>
      <td>M.Maze | Arylate-Carbon | Old J-Code | 90g</td>
      <td style="text-align:right">$331</td>
    </tr>
<tr data-added="2026-10-09" data-category="dhs">
      <td><img src="/images/dhs-long-5x-fl-90g-2/01.thumb.webp" data-full-src="/images/dhs-long-5x-fl-90g-2/01.jpg" srcset="/images/dhs-long-5x-fl-90g-2/01.thumb-240.webp 180w, /images/dhs-long-5x-fl-90g-2/01.thumb-480.webp 360w, /images/dhs-long-5x-fl-90g-2/01.thumb.webp 540w, /images/dhs-long-5x-fl-90g-2/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS Long 5X | FL | 90g" loading="lazy" data-gallery="/images/dhs-long-5x-fl-90g-2/01.jpg,/images/dhs-long-5x-fl-90g-2/02.jpg,/images/dhs-long-5x-fl-90g-2/03.jpg,/images/dhs-long-5x-fl-90g-2/04.jpg,/images/dhs-long-5x-fl-90g-2/05.jpg,/images/dhs-long-5x-fl-90g-2/06.jpg,/images/dhs-long-5x-fl-90g-2/07.jpg"></td>
      <td>DHS Long 5X | FL | 90g</td>
      <td style="text-align:right">$69</td>
    </tr>
<tr data-added="2026-11-06" data-category="dhs">
      <td><img src="/images/dhs-s968-no-12-87g/01.thumb.webp" data-full-src="/images/dhs-s968-no-12-87g/01.jpg" srcset="/images/dhs-s968-no-12-87g/01.thumb-240.webp 180w, /images/dhs-s968-no-12-87g/01.thumb-480.webp 360w, /images/dhs-s968-no-12-87g/01.thumb.webp 540w, /images/dhs-s968-no-12-87g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS S968 | No.12 | 87g" loading="lazy" data-gallery="/images/dhs-s968-no-12-87g/01.jpg,/images/dhs-s968-no-12-87g/02.jpg,/images/dhs-s968-no-12-87g/03.jpg,/images/dhs-s968-no-12-87g/04.jpg,/images/dhs-s968-no-12-87g/05.jpg,/images/dhs-s968-no-12-87g/06.jpg,/images/dhs-s968-no-12-87g/07.jpg"></td>
      <td>DHS S968 | No.12 | 87g</td>
      <td style="text-align:right">$238</td>
    </tr>
<tr data-added="2026-10-10" data-category="dhs">
      <td><img src="/images/dhs-w968-no-08-88g/01.thumb.webp" data-full-src="/images/dhs-w968-no-08-88g/01.jpg" srcset="/images/dhs-w968-no-08-88g/01.thumb-240.webp 180w, /images/dhs-w968-no-08-88g/01.thumb-480.webp 360w, /images/dhs-w968-no-08-88g/01.thumb.webp 540w, /images/dhs-w968-no-08-88g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS W968 | No.08 | 88g" loading="lazy" data-gallery="/images/dhs-w968-no-08-88g/01.jpg,/images/dhs-w968-no-08-88g/02.jpg,/images/dhs-w968-no-08-88g/03.jpg,/images/dhs-w968-no-08-88g/04.jpg,/images/dhs-w968-no-08-88g/05.jpg,/images/dhs-w968-no-08-88g/06.jpg,/images/dhs-w968-no-08-88g/07.jpg"></td>
      <td>DHS W968 | No.08 | 88g</td>
      <td style="text-align:right">$248</td>
    </tr>
<tr data-added="2026-10-13" data-category="butterfly">
      <td><img src="/images/viscaria-super-alc-w-code-jp-91g/01.thumb.webp" data-full-src="/images/viscaria-super-alc-w-code-jp-91g/01.jpg" srcset="/images/viscaria-super-alc-w-code-jp-91g/01.thumb-240.webp 180w, /images/viscaria-super-alc-w-code-jp-91g/01.thumb-480.webp 360w, /images/viscaria-super-alc-w-code-jp-91g/01.thumb.webp 540w, /images/viscaria-super-alc-w-code-jp-91g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Viscaria SALC | W-Code | JP | 91g" loading="lazy" data-gallery="/images/viscaria-super-alc-w-code-jp-91g/01.jpg,/images/viscaria-super-alc-w-code-jp-91g/02.jpg,/images/viscaria-super-alc-w-code-jp-91g/03.jpg,/images/viscaria-super-alc-w-code-jp-91g/04.jpg,/images/viscaria-super-alc-w-code-jp-91g/05.jpg,/images/viscaria-super-alc-w-code-jp-91g/06.jpg,/images/viscaria-super-alc-w-code-jp-91g/07.jpg"></td>
      <td>Viscaria SALC | W-Code | JP | 91g</td>
      <td style="text-align:right">$130</td>
    </tr>
<tr data-added="2026-10-13" data-category="dhs" data-reserved="Australia">
      <td><img src="/images/dhs-w968-no-31-90g/01.thumb.webp" data-full-src="/images/dhs-w968-no-31-90g/01.jpg" srcset="/images/dhs-w968-no-31-90g/01.thumb-240.webp 180w, /images/dhs-w968-no-31-90g/01.thumb-480.webp 360w, /images/dhs-w968-no-31-90g/01.thumb.webp 540w, /images/dhs-w968-no-31-90g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS W968 | No.31 | 90g" loading="lazy" data-gallery="/images/dhs-w968-no-31-90g/01.jpg,/images/dhs-w968-no-31-90g/02.jpg,/images/dhs-w968-no-31-90g/03.jpg,/images/dhs-w968-no-31-90g/04.jpg,/images/dhs-w968-no-31-90g/05.jpg,/images/dhs-w968-no-31-90g/06.jpg,/images/dhs-w968-no-31-90g/07.jpg"></td>
      <td>DHS W968 | No.31 | 90g</td>
      <td style="text-align:right">$223</td>
    </tr>
<tr data-added="2026-10-15" data-category="butterfly">
      <td><img src="/images/butterfly-kim-taek-soo-old-iron-tag-88g/01.thumb.webp" data-full-src="/images/butterfly-kim-taek-soo-old-iron-tag-88g/01.jpg" srcset="/images/butterfly-kim-taek-soo-old-iron-tag-88g/01.thumb-240.webp 180w, /images/butterfly-kim-taek-soo-old-iron-tag-88g/01.thumb-480.webp 360w, /images/butterfly-kim-taek-soo-old-iron-tag-88g/01.thumb.webp 540w, /images/butterfly-kim-taek-soo-old-iron-tag-88g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Butterfly Kim Taek Soo | Old Iron Tag | 88g" loading="lazy" data-gallery="/images/butterfly-kim-taek-soo-old-iron-tag-88g/01.jpg,/images/butterfly-kim-taek-soo-old-iron-tag-88g/02.jpg,/images/butterfly-kim-taek-soo-old-iron-tag-88g/03.jpg,/images/butterfly-kim-taek-soo-old-iron-tag-88g/04.jpg,/images/butterfly-kim-taek-soo-old-iron-tag-88g/05.jpg,/images/butterfly-kim-taek-soo-old-iron-tag-88g/06.jpg,/images/butterfly-kim-taek-soo-old-iron-tag-88g/07.jpg"></td>
      <td>Butterfly Kim Taek Soo | Old Iron Tag | 88g</td>
      <td style="text-align:right">$1580</td>
    </tr>
<tr data-added="2026-10-17" data-category="dhs">
      <td><img src="/images/dhs-w968-no-23-88-5g/01.thumb.webp" data-full-src="/images/dhs-w968-no-23-88-5g/01.jpg" srcset="/images/dhs-w968-no-23-88-5g/01.thumb-240.webp 180w, /images/dhs-w968-no-23-88-5g/01.thumb-480.webp 360w, /images/dhs-w968-no-23-88-5g/01.thumb.webp 540w, /images/dhs-w968-no-23-88-5g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS W968 | No.23 | 88.5g" loading="lazy" data-gallery="/images/dhs-w968-no-23-88-5g/01.jpg,/images/dhs-w968-no-23-88-5g/02.jpg,/images/dhs-w968-no-23-88-5g/03.jpg,/images/dhs-w968-no-23-88-5g/04.jpg,/images/dhs-w968-no-23-88-5g/05.jpg,/images/dhs-w968-no-23-88-5g/06.jpg,/images/dhs-w968-no-23-88-5g/07.jpg"></td>
      <td>DHS W968 | No.23 | 88.5g</td>
      <td style="text-align:right">$231</td>
    </tr>
<tr data-added="2026-10-17" data-category="dhs">
      <td><img src="/images/dhs-supreme-no-2-08x-88g/01.thumb.webp" data-full-src="/images/dhs-supreme-no-2-08x-88g/01.jpg" srcset="/images/dhs-supreme-no-2-08x-88g/01.thumb-240.webp 180w, /images/dhs-supreme-no-2-08x-88g/01.thumb-480.webp 360w, /images/dhs-supreme-no-2-08x-88g/01.thumb.webp 540w, /images/dhs-supreme-no-2-08x-88g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS 08X | No.2 | 88g" loading="lazy" data-gallery="/images/dhs-supreme-no-2-08x-88g/01.jpg,/images/dhs-supreme-no-2-08x-88g/02.jpg,/images/dhs-supreme-no-2-08x-88g/03.jpg,/images/dhs-supreme-no-2-08x-88g/04.jpg,/images/dhs-supreme-no-2-08x-88g/05.jpg,/images/dhs-supreme-no-2-08x-88g/06.jpg,/images/dhs-supreme-no-2-08x-88g/07.jpg,/images/dhs-supreme-no-2-08x-88g/08.jpg"></td>
      <td>DHS 08X | No.2 | 88g</td>
      <td style="text-align:right">$260</td>
    </tr>
<tr data-added="2026-10-20" data-category="dhs">
      <td><img src="/images/dhs-w968-2016-white-label-no-2-92g/01.thumb.webp" data-full-src="/images/dhs-w968-2016-white-label-no-2-92g/01.jpg" srcset="/images/dhs-w968-2016-white-label-no-2-92g/01.thumb-240.webp 135w, /images/dhs-w968-2016-white-label-no-2-92g/01.thumb-480.webp 270w, /images/dhs-w968-2016-white-label-no-2-92g/01.thumb.webp 405w, /images/dhs-w968-2016-white-label-no-2-92g/01.jpg 1080w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS W968 | 2016 White Label | No.2 | 92g" loading="lazy" data-gallery="/images/dhs-w968-2016-white-label-no-2-92g/01.jpg,/images/dhs-w968-2016-white-label-no-2-92g/02.jpg,/images/dhs-w968-2016-white-label-no-2-92g/03.jpg,/images/dhs-w968-2016-white-label-no-2-92g/04.jpg,/images/dhs-w968-2016-white-label-no-2-92g/05.jpg,/images/dhs-w968-2016-white-label-no-2-92g/06.jpg,/images/dhs-w968-2016-white-label-no-2-92g/07.jpg,/images/dhs-w968-2016-white-label-no-2-92g/08.jpg"></td>
      <td>DHS W968 | 2016 White Label | No.2 | 92g</td>
      <td style="text-align:right">$356</td>
    </tr>
<tr data-added="2026-10-20" data-category="butterfly">
      <td><img src="/images/mizutani-jun-zlc-s-code-87g/01.thumb.webp" data-full-src="/images/mizutani-jun-zlc-s-code-87g/01.jpg" srcset="/images/mizutani-jun-zlc-s-code-87g/01.thumb-240.webp 180w, /images/mizutani-jun-zlc-s-code-87g/01.thumb-480.webp 360w, /images/mizutani-jun-zlc-s-code-87g/01.thumb.webp 540w, /images/mizutani-jun-zlc-s-code-87g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Mizutani Jun ZLC | S-Code | 87g" loading="lazy" data-gallery="/images/mizutani-jun-zlc-s-code-87g/01.jpg,/images/mizutani-jun-zlc-s-code-87g/02.jpg,/images/mizutani-jun-zlc-s-code-87g/03.jpg,/images/mizutani-jun-zlc-s-code-87g/04.jpg,/images/mizutani-jun-zlc-s-code-87g/05.jpg,/images/mizutani-jun-zlc-s-code-87g/06.jpg,/images/mizutani-jun-zlc-s-code-87g/07.jpg,/images/mizutani-jun-zlc-s-code-87g/08.jpg"></td>
      <td>Mizutani Jun ZLC | S-Code | 87g</td>
      <td style="text-align:right">$215</td>
    </tr>
<tr data-added="2026-10-21" data-category="dhs">
      <td><img src="/images/dhs-506-no-5-89-5g/01.thumb.webp" data-full-src="/images/dhs-506-no-5-89-5g/01.jpg" srcset="/images/dhs-506-no-5-89-5g/01.thumb-240.webp 180w, /images/dhs-506-no-5-89-5g/01.thumb-480.webp 360w, /images/dhs-506-no-5-89-5g/01.thumb.webp 540w, /images/dhs-506-no-5-89-5g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS 506 | No.5 | 89.5g" loading="lazy" data-gallery="/images/dhs-506-no-5-89-5g/01.jpg,/images/dhs-506-no-5-89-5g/02.jpg,/images/dhs-506-no-5-89-5g/03.jpg,/images/dhs-506-no-5-89-5g/04.jpg,/images/dhs-506-no-5-89-5g/05.jpg,/images/dhs-506-no-5-89-5g/06.jpg,/images/dhs-506-no-5-89-5g/07.jpg"></td>
      <td>DHS 506 | No.5 | 89.5g</td>
      <td style="text-align:right">$302</td>
    </tr>
<tr data-added="2026-10-23" data-category="tsp">
      <td><img src="/images/tsp-cg-40-old-iron-tag-st-76g/01.thumb.webp" data-full-src="/images/tsp-cg-40-old-iron-tag-st-76g/01.jpg" srcset="/images/tsp-cg-40-old-iron-tag-st-76g/01.thumb-240.webp 180w, /images/tsp-cg-40-old-iron-tag-st-76g/01.thumb-480.webp 360w, /images/tsp-cg-40-old-iron-tag-st-76g/01.thumb.webp 540w, /images/tsp-cg-40-old-iron-tag-st-76g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="TSP CG-40 | Old Iron Tag | ST | 76g" loading="lazy" data-gallery="/images/tsp-cg-40-old-iron-tag-st-76g/01.jpg,/images/tsp-cg-40-old-iron-tag-st-76g/02.jpg,/images/tsp-cg-40-old-iron-tag-st-76g/03.jpg,/images/tsp-cg-40-old-iron-tag-st-76g/04.jpg,/images/tsp-cg-40-old-iron-tag-st-76g/05.jpg,/images/tsp-cg-40-old-iron-tag-st-76g/06.jpg,/images/tsp-cg-40-old-iron-tag-st-76g/07.jpg"></td>
      <td>TSP CG-40 | Old Iron Tag | ST | 76g</td>
      <td style="text-align:right">$93</td>
    </tr>
<tr data-added="2026-10-26" data-category="stiga">
      <td><img src="/images/stiga-carbon-dynasty-xu-xin-black-label-cs-90g/01.thumb.webp" data-full-src="/images/stiga-carbon-dynasty-xu-xin-black-label-cs-90g/01.jpg" srcset="/images/stiga-carbon-dynasty-xu-xin-black-label-cs-90g/01.thumb-240.webp 180w, /images/stiga-carbon-dynasty-xu-xin-black-label-cs-90g/01.thumb-480.webp 360w, /images/stiga-carbon-dynasty-xu-xin-black-label-cs-90g/01.thumb.webp 540w, /images/stiga-carbon-dynasty-xu-xin-black-label-cs-90g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="STIGA | Carbon Dynasty | Xu Xin Black Label | CS | 90g" loading="lazy" data-gallery="/images/stiga-carbon-dynasty-xu-xin-black-label-cs-90g/01.jpg,/images/stiga-carbon-dynasty-xu-xin-black-label-cs-90g/02.jpg,/images/stiga-carbon-dynasty-xu-xin-black-label-cs-90g/03.jpg,/images/stiga-carbon-dynasty-xu-xin-black-label-cs-90g/04.jpg,/images/stiga-carbon-dynasty-xu-xin-black-label-cs-90g/05.jpg,/images/stiga-carbon-dynasty-xu-xin-black-label-cs-90g/06.jpg,/images/stiga-carbon-dynasty-xu-xin-black-label-cs-90g/07.jpg"></td>
      <td>STIGA | Carbon Dynasty | Xu Xin Black Label | CS | 90g</td>
      <td style="text-align:right">$89</td>
    </tr>
<tr data-added="2026-10-27" data-category="butterfly">
      <td><img src="/images/butterfly-supreme-speed-10th-anniversary-old-o-code-cn-81g/01.thumb.webp" data-full-src="/images/butterfly-supreme-speed-10th-anniversary-old-o-code-cn-81g/01.jpg" srcset="/images/butterfly-supreme-speed-10th-anniversary-old-o-code-cn-81g/01.thumb-240.webp 180w, /images/butterfly-supreme-speed-10th-anniversary-old-o-code-cn-81g/01.thumb-480.webp 360w, /images/butterfly-supreme-speed-10th-anniversary-old-o-code-cn-81g/01.thumb.webp 540w, /images/butterfly-supreme-speed-10th-anniversary-old-o-code-cn-81g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Butterfly Supreme Speed | 10th Anniversary | Old O-Code | CN | 81g" loading="lazy" data-gallery="/images/butterfly-supreme-speed-10th-anniversary-old-o-code-cn-81g/01.jpg,/images/butterfly-supreme-speed-10th-anniversary-old-o-code-cn-81g/02.jpg,/images/butterfly-supreme-speed-10th-anniversary-old-o-code-cn-81g/03.jpg,/images/butterfly-supreme-speed-10th-anniversary-old-o-code-cn-81g/04.jpg,/images/butterfly-supreme-speed-10th-anniversary-old-o-code-cn-81g/05.jpg,/images/butterfly-supreme-speed-10th-anniversary-old-o-code-cn-81g/06.jpg,/images/butterfly-supreme-speed-10th-anniversary-old-o-code-cn-81g/07.jpg"></td>
      <td>Butterfly Supreme Speed | 10th Anniversary | Old O-Code | CN | 81g</td>
      <td style="text-align:right">$95</td>
    </tr>
<tr data-added="2026-10-27" data-category="victas">
      <td><img src="/images/victas-koji-matsushita-fl-87g/01.thumb.webp" data-full-src="/images/victas-koji-matsushita-fl-87g/01.jpg" srcset="/images/victas-koji-matsushita-fl-87g/01.thumb-240.webp 180w, /images/victas-koji-matsushita-fl-87g/01.thumb-480.webp 360w, /images/victas-koji-matsushita-fl-87g/01.thumb.webp 540w, /images/victas-koji-matsushita-fl-87g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="VICTAS | Koji Matsushita | FL | 87g" loading="lazy" data-gallery="/images/victas-koji-matsushita-fl-87g/01.jpg,/images/victas-koji-matsushita-fl-87g/02.jpg,/images/victas-koji-matsushita-fl-87g/03.jpg,/images/victas-koji-matsushita-fl-87g/04.jpg,/images/victas-koji-matsushita-fl-87g/05.jpg,/images/victas-koji-matsushita-fl-87g/06.jpg,/images/victas-koji-matsushita-fl-87g/07.jpg"></td>
      <td>VICTAS | Koji Matsushita | FL | 87g</td>
      <td style="text-align:right">$50</td>
    </tr>
<tr data-added="2026-10-28" data-category="butterfly">
      <td><img src="/images/viscaria-v-code-cn-86g-without-box/01.thumb.webp" data-full-src="/images/viscaria-v-code-cn-86g-without-box/01.jpg" srcset="/images/viscaria-v-code-cn-86g-without-box/01.thumb-240.webp 180w, /images/viscaria-v-code-cn-86g-without-box/01.thumb-480.webp 360w, /images/viscaria-v-code-cn-86g-without-box/01.thumb.webp 540w, /images/viscaria-v-code-cn-86g-without-box/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Viscaria | V-Code | CN | 86g | Without box" loading="lazy" data-gallery="/images/viscaria-v-code-cn-86g-without-box/01.jpg,/images/viscaria-v-code-cn-86g-without-box/02.jpg,/images/viscaria-v-code-cn-86g-without-box/03.jpg,/images/viscaria-v-code-cn-86g-without-box/04.jpg,/images/viscaria-v-code-cn-86g-without-box/05.jpg,/images/viscaria-v-code-cn-86g-without-box/06.jpg,/images/viscaria-v-code-cn-86g-without-box/07.jpg,/images/viscaria-v-code-cn-86g-without-box/08.jpg"></td>
      <td>Viscaria | V-Code | CN | 86g | Without box</td>
      <td style="text-align:right">$88</td>
    </tr>
<tr data-added="2026-10-30" data-category="dhs">
      <td><img src="/images/dhs-long-5x-an-86-5g-original-box/01.thumb.webp" data-full-src="/images/dhs-long-5x-an-86-5g-original-box/01.jpg" srcset="/images/dhs-long-5x-an-86-5g-original-box/01.thumb-240.webp 180w, /images/dhs-long-5x-an-86-5g-original-box/01.thumb-480.webp 360w, /images/dhs-long-5x-an-86-5g-original-box/01.thumb.webp 540w, /images/dhs-long-5x-an-86-5g-original-box/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS Long 5X | AN | 86.5g" loading="lazy" data-gallery="/images/dhs-long-5x-an-86-5g-original-box/01.jpg,/images/dhs-long-5x-an-86-5g-original-box/02.jpg,/images/dhs-long-5x-an-86-5g-original-box/03.jpg,/images/dhs-long-5x-an-86-5g-original-box/04.jpg,/images/dhs-long-5x-an-86-5g-original-box/05.jpg,/images/dhs-long-5x-an-86-5g-original-box/06.jpg,/images/dhs-long-5x-an-86-5g-original-box/07.jpg,/images/dhs-long-5x-an-86-5g-original-box/08.jpg"></td>
      <td>DHS Long 5X | AN | 86.5g</td>
      <td style="text-align:right">$86</td>
    </tr>
<tr data-added="2026-11-03" data-category="dhs">
      <td><img src="/images/w968-golden-slam-no-17-88g/01.thumb.webp" data-full-src="/images/w968-golden-slam-no-17-88g/01.jpg" srcset="/images/w968-golden-slam-no-17-88g/01.thumb-240.webp 180w, /images/w968-golden-slam-no-17-88g/01.thumb-480.webp 360w, /images/w968-golden-slam-no-17-88g/01.thumb.webp 540w, /images/w968-golden-slam-no-17-88g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="W968 Golden Slam | No.17 | 88g" loading="lazy" data-gallery="/images/w968-golden-slam-no-17-88g/01.jpg,/images/w968-golden-slam-no-17-88g/02.jpg,/images/w968-golden-slam-no-17-88g/03.jpg,/images/w968-golden-slam-no-17-88g/04.jpg,/images/w968-golden-slam-no-17-88g/05.jpg,/images/w968-golden-slam-no-17-88g/06.jpg,/images/w968-golden-slam-no-17-88g/07.jpg"></td>
      <td>W968 Golden Slam | No.17 | 88g</td>
      <td style="text-align:right">$283</td>
    </tr>
<tr data-added="2026-11-06" data-category="butterfly">
      <td><img src="/images/fan-zd-salc-y-code-cn-87g/01.thumb.webp" data-full-src="/images/fan-zd-salc-y-code-cn-87g/01.jpg" srcset="/images/fan-zd-salc-y-code-cn-87g/01.thumb-240.webp 180w, /images/fan-zd-salc-y-code-cn-87g/01.thumb-480.webp 360w, /images/fan-zd-salc-y-code-cn-87g/01.thumb.webp 540w, /images/fan-zd-salc-y-code-cn-87g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Fan ZD SALC | Y-Code | CN | 87g" loading="lazy" data-gallery="/images/fan-zd-salc-y-code-cn-87g/01.jpg,/images/fan-zd-salc-y-code-cn-87g/02.jpg,/images/fan-zd-salc-y-code-cn-87g/03.jpg,/images/fan-zd-salc-y-code-cn-87g/04.jpg,/images/fan-zd-salc-y-code-cn-87g/05.jpg,/images/fan-zd-salc-y-code-cn-87g/06.jpg,/images/fan-zd-salc-y-code-cn-87g/07.jpg"></td>
      <td>Fan ZD SALC | Y-Code | CN | 87g</td>
      <td style="text-align:right">$170</td>
    </tr>
<tr data-added="2026-11-07" data-category="butterfly">
      <td><img src="/images/fan-zd-alc-y-code-jp/01.thumb.webp" data-full-src="/images/fan-zd-alc-y-code-jp/01.jpg" srcset="/images/fan-zd-alc-y-code-jp/01.thumb-240.webp 180w, /images/fan-zd-alc-y-code-jp/01.thumb-480.webp 360w, /images/fan-zd-alc-y-code-jp/01.thumb.webp 540w, /images/fan-zd-alc-y-code-jp/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Fan ZD ALC | Y-Code | JP" loading="lazy" data-gallery="/images/fan-zd-alc-y-code-jp/01.jpg,/images/fan-zd-alc-y-code-jp/02.jpg,/images/fan-zd-alc-y-code-jp/03.jpg,/images/fan-zd-alc-y-code-jp/04.jpg,/images/fan-zd-alc-y-code-jp/05.jpg,/images/fan-zd-alc-y-code-jp/06.jpg,/images/fan-zd-alc-y-code-jp/07.jpg,/images/fan-zd-alc-y-code-jp/08.jpg"></td>
      <td>Fan ZD ALC | Y-Code | JP</td>
      <td style="text-align:right">$92</td>
    </tr>
<tr data-added="2026-11-07" data-category="dhs">
      <td><img src="/images/hurricane-king-fl-91g/01.thumb.webp" data-full-src="/images/hurricane-king-fl-91g/01.jpg" srcset="/images/hurricane-king-fl-91g/01.thumb-240.webp 180w, /images/hurricane-king-fl-91g/01.thumb-480.webp 360w, /images/hurricane-king-fl-91g/01.thumb.webp 540w, /images/hurricane-king-fl-91g/01.jpg 1080w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Hurricane King | FL | 91g" loading="lazy" data-gallery="/images/hurricane-king-fl-91g/01.jpg,/images/hurricane-king-fl-91g/02.jpg,/images/hurricane-king-fl-91g/03.jpg,/images/hurricane-king-fl-91g/04.jpg,/images/hurricane-king-fl-91g/05.jpg,/images/hurricane-king-fl-91g/06.jpg,/images/hurricane-king-fl-91g/07.jpg,/images/hurricane-king-fl-91g/08.jpg"></td>
      <td>Hurricane King | FL | 91g</td>
      <td style="text-align:right">$59</td>
    </tr>
<tr data-added="2026-11-09" data-category="butterfly">
      <td><img src="/images/harimoto-szlc-old-u-code-cn-86g-without-box/01.thumb.webp" data-full-src="/images/harimoto-szlc-old-u-code-cn-86g-without-box/01.jpg" srcset="/images/harimoto-szlc-old-u-code-cn-86g-without-box/01.thumb-240.webp 180w, /images/harimoto-szlc-old-u-code-cn-86g-without-box/01.thumb-480.webp 360w, /images/harimoto-szlc-old-u-code-cn-86g-without-box/01.thumb.webp 540w, /images/harimoto-szlc-old-u-code-cn-86g-without-box/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Harimoto SZLC | Old U-Code | CN | 86g | Without box | Edge repaired" loading="lazy" data-gallery="/images/harimoto-szlc-old-u-code-cn-86g-without-box/01.jpg,/images/harimoto-szlc-old-u-code-cn-86g-without-box/02.jpg,/images/harimoto-szlc-old-u-code-cn-86g-without-box/03.jpg,/images/harimoto-szlc-old-u-code-cn-86g-without-box/04.jpg,/images/harimoto-szlc-old-u-code-cn-86g-without-box/05.jpg,/images/harimoto-szlc-old-u-code-cn-86g-without-box/06.jpg,/images/harimoto-szlc-old-u-code-cn-86g-without-box/07.jpg"></td>
      <td>Harimoto SZLC | Old U-Code | CN | 86g | Without box | Edge repaired</td>
      <td style="text-align:right">$139</td>
    </tr>
<tr data-added="2026-11-11" data-category="dhs">
      <td><img src="/images/hurricane-king-wang-chuqin-fl-89g/01.thumb.webp" data-full-src="/images/hurricane-king-wang-chuqin-fl-89g/01.jpg" srcset="/images/hurricane-king-wang-chuqin-fl-89g/01.thumb-240.webp 180w, /images/hurricane-king-wang-chuqin-fl-89g/01.thumb-480.webp 360w, /images/hurricane-king-wang-chuqin-fl-89g/01.thumb.webp 540w, /images/hurricane-king-wang-chuqin-fl-89g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Hurricane King (Wang Chuqin) | FL | 89g" loading="lazy" data-gallery="/images/hurricane-king-wang-chuqin-fl-89g/01.jpg,/images/hurricane-king-wang-chuqin-fl-89g/02.jpg,/images/hurricane-king-wang-chuqin-fl-89g/03.jpg,/images/hurricane-king-wang-chuqin-fl-89g/04.jpg,/images/hurricane-king-wang-chuqin-fl-89g/05.jpg,/images/hurricane-king-wang-chuqin-fl-89g/06.jpg"></td>
      <td>Hurricane King (Wang Chuqin) | FL | 89g</td>
      <td style="text-align:right">$93</td>
    </tr>
<tr data-added="2026-11-15" data-category="dhs">
      <td><img src="/images/dhs-q968-digital-no-039-87-5g/01.thumb.webp" data-full-src="/images/dhs-q968-digital-no-039-87-5g/01.jpg" srcset="/images/dhs-q968-digital-no-039-87-5g/01.thumb-240.webp 180w, /images/dhs-q968-digital-no-039-87-5g/01.thumb-480.webp 360w, /images/dhs-q968-digital-no-039-87-5g/01.thumb.webp 540w, /images/dhs-q968-digital-no-039-87-5g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS Q968 | No.039 | Wang Chuqin | 87.5g" loading="lazy" data-gallery="/images/dhs-q968-digital-no-039-87-5g/01.jpg,/images/dhs-q968-digital-no-039-87-5g/02.jpg,/images/dhs-q968-digital-no-039-87-5g/03.jpg,/images/dhs-q968-digital-no-039-87-5g/04.jpg,/images/dhs-q968-digital-no-039-87-5g/05.jpg,/images/dhs-q968-digital-no-039-87-5g/06.jpg,/images/dhs-q968-digital-no-039-87-5g/07.jpg"></td>
      <td>DHS Q968 | No.039 | Wang Chuqin | 87.5g</td>
      <td style="text-align:right">$256</td>
    </tr>
<tr data-added="2026-11-15" data-category="dhs">
      <td><img src="/images/w968-golden-slam-no-02-89-5g/01.thumb.webp" data-full-src="/images/w968-golden-slam-no-02-89-5g/01.jpg" srcset="/images/w968-golden-slam-no-02-89-5g/01.thumb-240.webp 180w, /images/w968-golden-slam-no-02-89-5g/01.thumb-480.webp 360w, /images/w968-golden-slam-no-02-89-5g/01.thumb.webp 540w, /images/w968-golden-slam-no-02-89-5g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="W968 Golden Slam | No.02 | 89.5g" loading="lazy" data-gallery="/images/w968-golden-slam-no-02-89-5g/01.jpg,/images/w968-golden-slam-no-02-89-5g/02.jpg,/images/w968-golden-slam-no-02-89-5g/03.jpg,/images/w968-golden-slam-no-02-89-5g/04.jpg,/images/w968-golden-slam-no-02-89-5g/05.jpg,/images/w968-golden-slam-no-02-89-5g/06.jpg,/images/w968-golden-slam-no-02-89-5g/07.jpg,/images/w968-golden-slam-no-02-89-5g/08.jpg,/images/w968-golden-slam-no-02-89-5g/09.jpg"></td>
      <td>W968 Golden Slam | No.02 | 89.5g</td>
      <td style="text-align:right">$436</td>
    </tr>
<tr data-added="2026-11-15" data-category="dhs">
      <td><img src="/images/w968-official-no-06-86g-without-box/01.thumb.webp" data-full-src="/images/w968-official-no-06-86g-without-box/01.jpg" srcset="/images/w968-official-no-06-86g-without-box/01.thumb-240.webp 180w, /images/w968-official-no-06-86g-without-box/01.thumb-480.webp 360w, /images/w968-official-no-06-86g-without-box/01.thumb.webp 540w, /images/w968-official-no-06-86g-without-box/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS W968 | No.06 | 86g | Without box" loading="lazy" data-gallery="/images/w968-official-no-06-86g-without-box/01.jpg,/images/w968-official-no-06-86g-without-box/02.jpg,/images/w968-official-no-06-86g-without-box/03.jpg,/images/w968-official-no-06-86g-without-box/04.jpg,/images/w968-official-no-06-86g-without-box/05.jpg,/images/w968-official-no-06-86g-without-box/06.jpg,/images/w968-official-no-06-86g-without-box/07.jpg,/images/w968-official-no-06-86g-without-box/08.jpg"></td>
      <td>DHS W968 | No.06 | 86g | Without box</td>
      <td style="text-align:right">$261</td>
    </tr>
<tr data-added="2026-11-17" data-category="dhs">
      <td><img src="/images/dhs-w968-digital-no-16-90g/01.thumb.webp" data-full-src="/images/dhs-w968-digital-no-16-90g/01.jpg" srcset="/images/dhs-w968-digital-no-16-90g/01.thumb-240.webp 180w, /images/dhs-w968-digital-no-16-90g/01.thumb-480.webp 360w, /images/dhs-w968-digital-no-16-90g/01.thumb.webp 540w, /images/dhs-w968-digital-no-16-90g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS W968 | No.16 | 90g" loading="lazy" data-gallery="/images/dhs-w968-digital-no-16-90g/01.jpg,/images/dhs-w968-digital-no-16-90g/02.jpg,/images/dhs-w968-digital-no-16-90g/03.jpg,/images/dhs-w968-digital-no-16-90g/04.jpg,/images/dhs-w968-digital-no-16-90g/05.jpg,/images/dhs-w968-digital-no-16-90g/06.jpg,/images/dhs-w968-digital-no-16-90g/07.jpg"></td>
      <td>DHS W968 | No.16 | 90g</td>
      <td style="text-align:right">$239</td>
    </tr>
<tr data-added="2026-11-17" data-category="dhs">
      <td><img src="/images/dhs-w968-hurricane-long-digital-90-5g/01.thumb.webp" data-full-src="/images/dhs-w968-hurricane-long-digital-90-5g/01.jpg" srcset="/images/dhs-w968-hurricane-long-digital-90-5g/01.thumb-240.webp 135w, /images/dhs-w968-hurricane-long-digital-90-5g/01.thumb-480.webp 270w, /images/dhs-w968-hurricane-long-digital-90-5g/01.thumb.webp 405w, /images/dhs-w968-hurricane-long-digital-90-5g/01.jpg 1080w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS W968 | No.27 | 90.5g" loading="lazy" data-gallery="/images/dhs-w968-hurricane-long-digital-90-5g/01.jpg,/images/dhs-w968-hurricane-long-digital-90-5g/02.jpg,/images/dhs-w968-hurricane-long-digital-90-5g/03.jpg,/images/dhs-w968-hurricane-long-digital-90-5g/04.jpg,/images/dhs-w968-hurricane-long-digital-90-5g/05.jpg,/images/dhs-w968-hurricane-long-digital-90-5g/06.jpg,/images/dhs-w968-hurricane-long-digital-90-5g/07.jpg,/images/dhs-w968-hurricane-long-digital-90-5g/08.jpg"></td>
      <td>DHS W968 | No.27 | 90.5g</td>
      <td style="text-align:right">$223</td>
    </tr>
<tr data-added="2026-11-17" data-category="butterfly">
      <td><img src="/images/harimoto-alc-w-code-cn-89g/01.thumb.webp" data-full-src="/images/harimoto-alc-w-code-cn-89g/01.jpg" srcset="/images/harimoto-alc-w-code-cn-89g/01.thumb-240.webp 135w, /images/harimoto-alc-w-code-cn-89g/01.thumb-480.webp 270w, /images/harimoto-alc-w-code-cn-89g/01.thumb.webp 405w, /images/harimoto-alc-w-code-cn-89g/01.jpg 1080w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Harimoto ALC | W-Code | CN | 89g" loading="lazy" data-gallery="/images/harimoto-alc-w-code-cn-89g/01.jpg,/images/harimoto-alc-w-code-cn-89g/02.jpg,/images/harimoto-alc-w-code-cn-89g/03.jpg,/images/harimoto-alc-w-code-cn-89g/04.jpg,/images/harimoto-alc-w-code-cn-89g/05.jpg,/images/harimoto-alc-w-code-cn-89g/06.jpg,/images/harimoto-alc-w-code-cn-89g/07.jpg"></td>
      <td>Harimoto ALC | W-Code | CN | 89g</td>
      <td style="text-align:right">$93</td>
    </tr>
<tr data-added="2026-11-19" data-category="butterfly">
      <td><img src="/images/fan-zd-salc-k-code-jp-89g-2/01.thumb.webp" data-full-src="/images/fan-zd-salc-k-code-jp-89g-2/01.jpg" srcset="/images/fan-zd-salc-k-code-jp-89g-2/01.thumb-240.webp 180w, /images/fan-zd-salc-k-code-jp-89g-2/01.thumb-480.webp 360w, /images/fan-zd-salc-k-code-jp-89g-2/01.thumb.webp 540w, /images/fan-zd-salc-k-code-jp-89g-2/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Fan ZD SALC | K-Code | JP | 89g" loading="lazy" data-gallery="/images/fan-zd-salc-k-code-jp-89g-2/01.jpg,/images/fan-zd-salc-k-code-jp-89g-2/02.jpg,/images/fan-zd-salc-k-code-jp-89g-2/03.jpg,/images/fan-zd-salc-k-code-jp-89g-2/04.jpg,/images/fan-zd-salc-k-code-jp-89g-2/05.jpg,/images/fan-zd-salc-k-code-jp-89g-2/06.jpg"></td>
      <td>Fan ZD SALC | K-Code | JP | 89g</td>
      <td style="text-align:right">$123</td>
    </tr>
<tr data-added="2026-11-19" data-category="butterfly">
      <td><img src="/images/fan-zd-salc-x-code-jp-90g/01.thumb.webp" data-full-src="/images/fan-zd-salc-x-code-jp-90g/01.jpg" srcset="/images/fan-zd-salc-x-code-jp-90g/01.thumb-240.webp 180w, /images/fan-zd-salc-x-code-jp-90g/01.thumb-480.webp 360w, /images/fan-zd-salc-x-code-jp-90g/01.thumb.webp 540w, /images/fan-zd-salc-x-code-jp-90g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Fan ZD SALC | X-Code | JP | 90g" loading="lazy" data-gallery="/images/fan-zd-salc-x-code-jp-90g/01.jpg,/images/fan-zd-salc-x-code-jp-90g/02.jpg,/images/fan-zd-salc-x-code-jp-90g/03.jpg,/images/fan-zd-salc-x-code-jp-90g/04.jpg,/images/fan-zd-salc-x-code-jp-90g/05.jpg,/images/fan-zd-salc-x-code-jp-90g/06.jpg,/images/fan-zd-salc-x-code-jp-90g/07.jpg,/images/fan-zd-salc-x-code-jp-90g/08.jpg"></td>
      <td>Fan ZD SALC | X-Code | JP | 90g</td>
      <td style="text-align:right">$121</td>
    </tr>
<tr data-added="2026-11-22" data-category="butterfly">
      <td><img src="/images/boll-alc-w-code-cn-88g/01.thumb.webp" data-full-src="/images/boll-alc-w-code-cn-88g/01.jpg" srcset="/images/boll-alc-w-code-cn-88g/01.thumb-240.webp 180w, /images/boll-alc-w-code-cn-88g/01.thumb-480.webp 360w, /images/boll-alc-w-code-cn-88g/01.thumb.webp 540w, /images/boll-alc-w-code-cn-88g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Boll ALC | W-Code | CN | 88g" loading="lazy" data-gallery="/images/boll-alc-w-code-cn-88g/01.jpg,/images/boll-alc-w-code-cn-88g/02.jpg,/images/boll-alc-w-code-cn-88g/03.jpg,/images/boll-alc-w-code-cn-88g/04.jpg,/images/boll-alc-w-code-cn-88g/05.jpg,/images/boll-alc-w-code-cn-88g/06.jpg,/images/boll-alc-w-code-cn-88g/07.jpg"></td>
      <td>Boll ALC | W-Code | CN | 88g</td>
      <td style="text-align:right">$85</td>
    </tr>
<tr data-added="2026-11-24" data-category="dhs">
      <td><img src="/images/long-5-golden-slam-88g/01.thumb.webp" data-full-src="/images/long-5-golden-slam-88g/01.jpg" srcset="/images/long-5-golden-slam-88g/01.thumb-240.webp 135w, /images/long-5-golden-slam-88g/01.thumb-480.webp 270w, /images/long-5-golden-slam-88g/01.thumb.webp 405w, /images/long-5-golden-slam-88g/01.jpg 1080w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Long 5 | Golden Slam | 88g" loading="lazy" data-gallery="/images/long-5-golden-slam-88g/01.jpg,/images/long-5-golden-slam-88g/02.jpg,/images/long-5-golden-slam-88g/03.jpg,/images/long-5-golden-slam-88g/04.jpg,/images/long-5-golden-slam-88g/05.jpg,/images/long-5-golden-slam-88g/06.jpg,/images/long-5-golden-slam-88g/07.jpg,/images/long-5-golden-slam-88g/08.jpg,/images/long-5-golden-slam-88g/09.jpg"></td>
      <td>Long 5 | Golden Slam | 88g</td>
      <td style="text-align:right">$75</td>
    </tr>
<tr data-added="2026-11-24" data-category="dhs">
      <td><img src="/images/hurricane-king-wang-chuqin-fl-90g/01.thumb.webp" data-full-src="/images/hurricane-king-wang-chuqin-fl-90g/01.jpg" srcset="/images/hurricane-king-wang-chuqin-fl-90g/01.thumb-240.webp 135w, /images/hurricane-king-wang-chuqin-fl-90g/01.thumb-480.webp 270w, /images/hurricane-king-wang-chuqin-fl-90g/01.thumb.webp 405w, /images/hurricane-king-wang-chuqin-fl-90g/01.jpg 1080w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Hurricane King (Wang Chuqin) | FL | 90g" loading="lazy" data-gallery="/images/hurricane-king-wang-chuqin-fl-90g/01.jpg,/images/hurricane-king-wang-chuqin-fl-90g/02.jpg,/images/hurricane-king-wang-chuqin-fl-90g/03.jpg,/images/hurricane-king-wang-chuqin-fl-90g/04.jpg,/images/hurricane-king-wang-chuqin-fl-90g/05.jpg,/images/hurricane-king-wang-chuqin-fl-90g/06.jpg,/images/hurricane-king-wang-chuqin-fl-90g/07.jpg,/images/hurricane-king-wang-chuqin-fl-90g/08.jpg"></td>
      <td>Hurricane King (Wang Chuqin) | FL | 90g</td>
      <td style="text-align:right">$87</td>
    </tr>
<tr data-added="2026-11-25" data-category="dhs">
      <td><img src="/images/w968-golden-slam-no-08-90g/01.thumb.webp" data-full-src="/images/w968-golden-slam-no-08-90g/01.jpg" srcset="/images/w968-golden-slam-no-08-90g/01.thumb-240.webp 180w, /images/w968-golden-slam-no-08-90g/01.thumb-480.webp 360w, /images/w968-golden-slam-no-08-90g/01.thumb.webp 540w, /images/w968-golden-slam-no-08-90g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="W968 Golden Slam | No.08 | 90g | Edge repaired" loading="lazy" data-gallery="/images/w968-golden-slam-no-08-90g/01.jpg,/images/w968-golden-slam-no-08-90g/02.jpg,/images/w968-golden-slam-no-08-90g/03.jpg,/images/w968-golden-slam-no-08-90g/04.jpg,/images/w968-golden-slam-no-08-90g/05.jpg,/images/w968-golden-slam-no-08-90g/06.jpg,/images/w968-golden-slam-no-08-90g/07.jpg"></td>
      <td>W968 Golden Slam | No.08 | 90g | Edge repaired</td>
      <td style="text-align:right">$238</td>
    </tr>
<tr data-added="2026-11-26" data-category="dhs">
      <td><img src="/images/dhs-s968-no-10-89-5g/01.thumb.webp" data-full-src="/images/dhs-s968-no-10-89-5g/01.jpg" srcset="/images/dhs-s968-no-10-89-5g/01.thumb-240.webp 180w, /images/dhs-s968-no-10-89-5g/01.thumb-480.webp 360w, /images/dhs-s968-no-10-89-5g/01.thumb.webp 540w, /images/dhs-s968-no-10-89-5g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="DHS S968 | No.10 | 89.5g" loading="lazy" data-gallery="/images/dhs-s968-no-10-89-5g/01.jpg,/images/dhs-s968-no-10-89-5g/02.jpg,/images/dhs-s968-no-10-89-5g/03.jpg,/images/dhs-s968-no-10-89-5g/04.jpg,/images/dhs-s968-no-10-89-5g/05.jpg,/images/dhs-s968-no-10-89-5g/06.jpg,/images/dhs-s968-no-10-89-5g/07.jpg"></td>
      <td>DHS S968 | No.10 | 89.5g</td>
      <td style="text-align:right">$253</td>
    </tr>
<tr data-added="2026-11-26" data-category="dhs">
      <td><img src="/images/hurricane-sun-shin-yubin-86g/01.thumb.webp" data-full-src="/images/hurricane-sun-shin-yubin-86g/01.jpg" srcset="/images/hurricane-sun-shin-yubin-86g/01.thumb-240.webp 180w, /images/hurricane-sun-shin-yubin-86g/01.thumb-480.webp 360w, /images/hurricane-sun-shin-yubin-86g/01.thumb.webp 540w, /images/hurricane-sun-shin-yubin-86g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Hurricane Sun (Shin Yubin) | 86g" loading="lazy" data-gallery="/images/hurricane-sun-shin-yubin-86g/01.jpg,/images/hurricane-sun-shin-yubin-86g/02.jpg,/images/hurricane-sun-shin-yubin-86g/03.jpg,/images/hurricane-sun-shin-yubin-86g/04.jpg,/images/hurricane-sun-shin-yubin-86g/05.jpg,/images/hurricane-sun-shin-yubin-86g/06.jpg,/images/hurricane-sun-shin-yubin-86g/07.jpg,/images/hurricane-sun-shin-yubin-86g/08.jpg"></td>
      <td>Hurricane Sun (Shin Yubin) | 86g</td>
      <td style="text-align:right">$163</td>
    </tr>
<tr data-added="2026-11-29" data-category="butterfly">
      <td><img src="/images/cofferlait-j-code-large-round-tag-fl-87g/01.thumb.webp" data-full-src="/images/cofferlait-j-code-large-round-tag-fl-87g/01.jpg" srcset="/images/cofferlait-j-code-large-round-tag-fl-87g/01.thumb-240.webp 180w, /images/cofferlait-j-code-large-round-tag-fl-87g/01.thumb-480.webp 360w, /images/cofferlait-j-code-large-round-tag-fl-87g/01.thumb.webp 540w, /images/cofferlait-j-code-large-round-tag-fl-87g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Cofferlait | J-Code | Large Round Tag | FL | 87g" loading="lazy" data-gallery="/images/cofferlait-j-code-large-round-tag-fl-87g/01.jpg,/images/cofferlait-j-code-large-round-tag-fl-87g/02.jpg,/images/cofferlait-j-code-large-round-tag-fl-87g/03.jpg,/images/cofferlait-j-code-large-round-tag-fl-87g/04.jpg,/images/cofferlait-j-code-large-round-tag-fl-87g/05.jpg,/images/cofferlait-j-code-large-round-tag-fl-87g/06.jpg,/images/cofferlait-j-code-large-round-tag-fl-87g/07.jpg"></td>
      <td>Cofferlait | J-Code | Large Round Tag | FL | 87g</td>
      <td style="text-align:right">$238</td>
    </tr>
<tr data-added="2026-11-29" data-category="butterfly">
      <td><img src="/images/fan-zd-szlc-y-code-cn-87g/01.thumb.webp" data-full-src="/images/fan-zd-szlc-y-code-cn-87g/01.jpg" srcset="/images/fan-zd-szlc-y-code-cn-87g/01.thumb-240.webp 135w, /images/fan-zd-szlc-y-code-cn-87g/01.thumb-480.webp 270w, /images/fan-zd-szlc-y-code-cn-87g/01.thumb.webp 405w, /images/fan-zd-szlc-y-code-cn-87g/01.jpg 1080w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Fan ZD SZLC | Y-Code | CN | 87g" loading="lazy" data-gallery="/images/fan-zd-szlc-y-code-cn-87g/01.jpg,/images/fan-zd-szlc-y-code-cn-87g/02.jpg,/images/fan-zd-szlc-y-code-cn-87g/03.jpg,/images/fan-zd-szlc-y-code-cn-87g/04.jpg,/images/fan-zd-szlc-y-code-cn-87g/05.jpg,/images/fan-zd-szlc-y-code-cn-87g/06.jpg,/images/fan-zd-szlc-y-code-cn-87g/07.jpg"></td>
      <td>Fan ZD SZLC | Y-Code | CN | 87g</td>
      <td style="text-align:right">$258</td>
    </tr>
<tr data-added="2026-11-30" data-category="nittaku">
      <td><img src="/images/nittaku-blue-label-old-3-star-jpen-81g/01.thumb.webp" data-full-src="/images/nittaku-blue-label-old-3-star-jpen-81g/01.jpg" srcset="/images/nittaku-blue-label-old-3-star-jpen-81g/01.thumb-240.webp 180w, /images/nittaku-blue-label-old-3-star-jpen-81g/01.thumb-480.webp 360w, /images/nittaku-blue-label-old-3-star-jpen-81g/01.thumb.webp 540w, /images/nittaku-blue-label-old-3-star-jpen-81g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Nittaku Blue Label | Old 3-Star | Japanese Penhold | 81g | 8.3mm" loading="lazy" data-gallery="/images/nittaku-blue-label-old-3-star-jpen-81g/01.jpg,/images/nittaku-blue-label-old-3-star-jpen-81g/02.jpg,/images/nittaku-blue-label-old-3-star-jpen-81g/03.jpg,/images/nittaku-blue-label-old-3-star-jpen-81g/04.jpg,/images/nittaku-blue-label-old-3-star-jpen-81g/05.jpg,/images/nittaku-blue-label-old-3-star-jpen-81g/06.jpg,/images/nittaku-blue-label-old-3-star-jpen-81g/07.jpg"></td>
      <td>Nittaku Blue Label | Old 3-Star | Japanese Penhold | 81g | 8.3mm</td>
      <td style="text-align:right">$113</td>
    </tr>
<tr data-added="2026-11-30" data-category="butterfly">
      <td><img src="/images/zhang-jk-alc-old-n-code-dragon-87g/01.thumb.webp" data-full-src="/images/zhang-jk-alc-old-n-code-dragon-87g/01.jpg" srcset="/images/zhang-jk-alc-old-n-code-dragon-87g/01.thumb-240.webp 180w, /images/zhang-jk-alc-old-n-code-dragon-87g/01.thumb-480.webp 360w, /images/zhang-jk-alc-old-n-code-dragon-87g/01.thumb.webp 540w, /images/zhang-jk-alc-old-n-code-dragon-87g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Zhang JK ALC | Old N-Code | Dragon | 87g" loading="lazy" data-gallery="/images/zhang-jk-alc-old-n-code-dragon-87g/01.jpg,/images/zhang-jk-alc-old-n-code-dragon-87g/02.jpg,/images/zhang-jk-alc-old-n-code-dragon-87g/03.jpg,/images/zhang-jk-alc-old-n-code-dragon-87g/04.jpg,/images/zhang-jk-alc-old-n-code-dragon-87g/05.jpg,/images/zhang-jk-alc-old-n-code-dragon-87g/06.jpg,/images/zhang-jk-alc-old-n-code-dragon-87g/07.jpg"></td>
      <td>Zhang JK ALC | Old N-Code | Dragon | 87g</td>
      <td style="text-align:right">$146</td>
    </tr>

<tr data-category="nittaku">
      <td><img src="/images/koki-niwa-st-84g/01.thumb.webp" data-full-src="/images/koki-niwa-st-84g/01.jpg" srcset="/images/koki-niwa-st-84g/01.thumb-240.webp 135w, /images/koki-niwa-st-84g/01.thumb-480.webp 270w, /images/koki-niwa-st-84g/01.thumb.webp 405w, /images/koki-niwa-st-84g/01.jpg 1080w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Koki Niwa | ST | 84g" loading="lazy" data-gallery="/images/koki-niwa-st-84g/01.jpg,/images/koki-niwa-st-84g/02.jpg,/images/koki-niwa-st-84g/03.jpg,/images/koki-niwa-st-84g/04.jpg,/images/koki-niwa-st-84g/05.jpg,/images/koki-niwa-st-84g/06.jpg,/images/koki-niwa-st-84g/07.jpg"></td>
      <td>Koki Niwa | ST | 84g</td>
      <td style="text-align:right"><del>$68</del></td>
    </tr>
<tr data-category="nittaku">
      <td><img src="/images/koki-niwa-z-carbon/01.thumb.webp" data-full-src="/images/koki-niwa-z-carbon/01.jpg" srcset="/images/koki-niwa-z-carbon/01.thumb-240.webp 180w, /images/koki-niwa-z-carbon/01.thumb-480.webp 360w, /images/koki-niwa-z-carbon/01.thumb.webp 540w, /images/koki-niwa-z-carbon/01.jpg 790w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Koki Niwa Z-Carbon" loading="lazy" data-gallery="/images/koki-niwa-z-carbon/01.jpg,/images/koki-niwa-z-carbon/02.jpg,/images/koki-niwa-z-carbon/03.jpg,/images/koki-niwa-z-carbon/04.jpg,/images/koki-niwa-z-carbon/05.jpg,/images/koki-niwa-z-carbon/06.jpg"></td>
      <td>Koki Niwa Z-Carbon</td>
      <td style="text-align:right"><del>$130</del></td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/viscaria-w-code-cn-86g/01.thumb.webp" data-full-src="/images/viscaria-w-code-cn-86g/01.jpg" srcset="/images/viscaria-w-code-cn-86g/01.thumb-240.webp 180w, /images/viscaria-w-code-cn-86g/01.thumb-480.webp 360w, /images/viscaria-w-code-cn-86g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Viscaria | W-Code | CN | 86g" loading="lazy" data-gallery="/images/viscaria-w-code-cn-86g/01.jpg,/images/viscaria-w-code-cn-86g/02.jpg,/images/viscaria-w-code-cn-86g/03.jpg,/images/viscaria-w-code-cn-86g/05.jpg,/images/viscaria-w-code-cn-86g/06.jpg,/images/viscaria-w-code-cn-86g/07.jpg,/images/viscaria-w-code-cn-86g/08.jpg"></td>
      <td>Viscaria | W-Code | CN | 86g</td>
      <td style="text-align:right"><del>$93</del></td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/taksim-y-code-cn-88g/01.thumb.webp" data-full-src="/images/taksim-y-code-cn-88g/01.jpg" srcset="/images/taksim-y-code-cn-88g/01.thumb-240.webp 180w, /images/taksim-y-code-cn-88g/01.thumb-480.webp 360w, /images/taksim-y-code-cn-88g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Taksim | Y-Code | CN | 88g" loading="lazy" data-gallery="/images/taksim-y-code-cn-88g/01.jpg,/images/taksim-y-code-cn-88g/02.jpg,/images/taksim-y-code-cn-88g/03.jpg,/images/taksim-y-code-cn-88g/04.jpg,/images/taksim-y-code-cn-88g/05.jpg,/images/taksim-y-code-cn-88g/06.jpg,/images/taksim-y-code-cn-88g/07.jpg,/images/taksim-y-code-cn-88g/08.jpg"></td>
      <td>Taksim | Y-Code | CN | 88g</td>
      <td style="text-align:right"><del>$112</del></td>
    </tr>
<tr data-added="2026-09-27" data-category="butterfly">
      <td><img src="/images/viscaria-cn-y-code-89g/01.thumb.webp" data-full-src="/images/viscaria-cn-y-code-89g/01.webp" srcset="/images/viscaria-cn-y-code-89g/01.thumb-240.webp 180w, /images/viscaria-cn-y-code-89g/01.thumb-480.webp 360w, /images/viscaria-cn-y-code-89g/01.thumb.webp 540w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Viscaria | CN | Y-Code | 89g | Without box" loading="lazy" data-gallery="/images/viscaria-cn-y-code-89g/01.webp,/images/viscaria-cn-y-code-89g/02.jpg,/images/viscaria-cn-y-code-89g/03.jpg,/images/viscaria-cn-y-code-89g/04.jpg,/images/viscaria-cn-y-code-89g/05.jpg,/images/viscaria-cn-y-code-89g/06.jpg,/images/viscaria-cn-y-code-89g/07.jpg,/images/viscaria-cn-y-code-89g/08.jpg"></td>
      <td>Viscaria | CN | Y-Code | 89g | Without box</td>
      <td style="text-align:right"><del>$95</del></td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/fan-zd-alc-x-code-jp-cs-85g/01.thumb.webp" data-full-src="/images/fan-zd-alc-x-code-jp-cs-85g/01.jpg" srcset="/images/fan-zd-alc-x-code-jp-cs-85g/01.thumb-240.webp 180w, /images/fan-zd-alc-x-code-jp-cs-85g/01.thumb-480.webp 360w, /images/fan-zd-alc-x-code-jp-cs-85g/01.thumb.webp 540w, /images/fan-zd-alc-x-code-jp-cs-85g/01.jpg 640w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Fan ZD ALC | X-Code | JP | CS | 85g" loading="lazy" data-gallery="/images/fan-zd-alc-x-code-jp-cs-85g/01.jpg,/images/fan-zd-alc-x-code-jp-cs-85g/02.jpg,/images/fan-zd-alc-x-code-jp-cs-85g/03.jpg,/images/fan-zd-alc-x-code-jp-cs-85g/04.jpg,/images/fan-zd-alc-x-code-jp-cs-85g/05.jpg,/images/fan-zd-alc-x-code-jp-cs-85g/06.jpg,/images/fan-zd-alc-x-code-jp-cs-85g/07.jpg"></td>
      <td>Fan ZD ALC | X-Code | JP | CS | 85g</td>
      <td style="text-align:right"><del>$115</del></td>
    </tr>
<tr data-category="butterfly">
      <td><img src="/images/harimoto-salc-k-code-86g/01.thumb.webp" data-full-src="/images/harimoto-salc-k-code-86g/01.jpg" srcset="/images/harimoto-salc-k-code-86g/01.thumb-240.webp 180w, /images/harimoto-salc-k-code-86g/01.thumb-480.webp 360w, /images/harimoto-salc-k-code-86g/01.thumb.webp 540w, /images/harimoto-salc-k-code-86g/01.jpg 1440w" sizes="(max-width: 759.98px) 46vw, 305px" alt="Harimoto SALC | K-Code | JP | 86g" loading="lazy" data-gallery="/images/harimoto-salc-k-code-86g/01.jpg,/images/harimoto-salc-k-code-86g/02.jpg,/images/harimoto-salc-k-code-86g/03.jpg,/images/harimoto-salc-k-code-86g/04.jpg,/images/harimoto-salc-k-code-86g/05.jpg,/images/harimoto-salc-k-code-86g/06.jpg,/images/harimoto-salc-k-code-86g/07.jpg"></td>
      <td>Harimoto SALC | K-Code | JP | 86g</td>
      <td style="text-align:right"><del>$122</del></td>
    </tr>

</tbody>
</table>
</div>

<div class="mg-sold-link" markdown="0">
  <a class="mg-sold-link__btn" href="/pre-owned/sold/">
    <span class="mg-sold-link__label">More sold blades</span>
  </a>
</div>

<div class="admonition note mg-page-note mg-list-note mg-list-note--proxy">
  <p class="admonition-title">Custom</p>
  <p>If you have special needs, or would like to know the proxy-buy price for another product not listed here, please <a href="https://wa.me/8618627156285?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20a%20product%20not%20listed%20on%20your%20site." target="_blank" rel="noopener noreferrer">confirm with me on WhatsApp</a>.</p>
</div>

!!! tip "Related"
    Checkout: [How to Order](order.md). New-gear USD references: [Blades](popular-gear.md) · [Rubbers](popular-gear.md). Policies: [FAQ & Shipping](FAQ.md).
