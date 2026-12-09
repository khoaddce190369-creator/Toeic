// ═══════════════════════════════════════════════════════════════
// LESSON CONTENT — Native web-based lessons (replaces PDF viewer)
// Verified against original materials by Cô Vũ Mai Phương
// ═══════════════════════════════════════════════════════════════

const _I = {
  rule: '<svg class="lc-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  tip: '<svg class="lc-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
  warn: '<svg class="lc-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  quiz: '<svg class="lc-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
  target: '<svg class="lc-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  check: '<svg class="lc-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  x: '<svg class="lc-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  info: '<svg class="lc-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  search: '<svg class="lc-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  clock: '<svg class="lc-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  help: '<svg class="lc-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
};

const LESSON_CONTENT = {

// ─────────────────────────────────────────────────
// DAY 1: The Verb "To Be" — Affirmative & Negative
// ─────────────────────────────────────────────────
1: `
<div class="lc">

  <!-- SECTION A: VOCABULARY -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">1. Personal Pronouns (Đại từ nhân xưng)</h3>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Pronoun</th><th>Meaning</th><th>IPA</th></tr></thead>
        <tbody>
          <tr><td><strong>I</strong></td><td>tôi</td><td>/aɪ/</td></tr>
          <tr><td><strong>you</strong></td><td>bạn, các bạn</td><td>/ju/</td></tr>
          <tr><td><strong>we</strong></td><td>chúng tôi</td><td>/wi/</td></tr>
          <tr><td><strong>they</strong></td><td>họ, chúng</td><td>/ðeɪ/</td></tr>
          <tr><td><strong>she</strong></td><td>cô ấy</td><td>/ʃi/</td></tr>
          <tr><td><strong>he</strong></td><td>anh ấy</td><td>/hi/</td></tr>
          <tr><td><strong>it</strong></td><td>nó</td><td>/ɪt/</td></tr>
        </tbody>
      </table>
    </div>

    <h3 class="lc-h3">2. Possessive Adjectives (Tính từ sở hữu)</h3>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Pronoun</th><th>Possessive Adj.</th><th>IPA</th></tr></thead>
        <tbody>
          <tr><td>I (tôi)</td><td><strong>my</strong> (của tôi)</td><td>/maɪ/</td></tr>
          <tr><td>you (bạn, các bạn)</td><td><strong>your</strong> (của bạn, của các bạn)</td><td>/jɔː(r)/</td></tr>
          <tr><td>we (chúng tôi)</td><td><strong>our</strong> (của chúng tôi)</td><td>/ˈaʊə(r)/</td></tr>
          <tr><td>they (họ, chúng)</td><td><strong>their</strong> (của họ, của chúng)</td><td>/ðeə(r)/</td></tr>
          <tr><td>she (cô ấy)</td><td><strong>her</strong> (của cô ấy)</td><td>/hə(r)/</td></tr>
          <tr><td>he (anh ấy)</td><td><strong>his</strong> (của anh ấy)</td><td>/hɪz/</td></tr>
          <tr><td>it (nó)</td><td><strong>its</strong> (của nó)</td><td>/ɪts/</td></tr>
        </tbody>
      </table>
    </div>

    <h3 class="lc-h3">3. Common Nouns (Danh từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">man</span><span class="lc-vi">người đàn ông</span><span class="lc-ipa">/mæn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">woman</span><span class="lc-vi">người phụ nữ</span><span class="lc-ipa">/ˈwʊmən/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">father</span><span class="lc-vi">bố</span><span class="lc-ipa">/ˈfɑːðə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">mother</span><span class="lc-vi">mẹ</span><span class="lc-ipa">/ˈmʌðə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">teacher</span><span class="lc-vi">giáo viên</span><span class="lc-ipa">/ˈtiːtʃə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">student</span><span class="lc-vi">học sinh</span><span class="lc-ipa">/ˈstjuːdnt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">brother</span><span class="lc-vi">anh trai / em trai</span><span class="lc-ipa">/ˈbrʌðə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">sister</span><span class="lc-vi">chị gái / em gái</span><span class="lc-ipa">/ˈsɪstə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">baby</span><span class="lc-vi">đứa bé</span><span class="lc-ipa">/ˈbeɪbi/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">child</span><span class="lc-vi">đứa trẻ, đứa con</span><span class="lc-ipa">/tʃaɪld/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">dog</span><span class="lc-vi">chó</span><span class="lc-ipa">/dɒɡ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">cat</span><span class="lc-vi">mèo</span><span class="lc-ipa">/kæt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">book</span><span class="lc-vi">sách</span><span class="lc-ipa">/bʊk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">car</span><span class="lc-vi">ô tô</span><span class="lc-ipa">/kɑː(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">orange</span><span class="lc-vi">quả cam</span><span class="lc-ipa">/ˈɒrɪndʒ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">apple</span><span class="lc-vi">quả táo</span><span class="lc-ipa">/ˈæpl/</span></div>
    </div>

    <h3 class="lc-h3">4. Common Adjectives (Tính từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">tall</span><span class="lc-vi">cao</span><span class="lc-ipa">/tɔːl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">short</span><span class="lc-vi">thấp, ngắn</span><span class="lc-ipa">/ʃɔːt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">big</span><span class="lc-vi">lớn</span><span class="lc-ipa">/bɪɡ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">small</span><span class="lc-vi">nhỏ</span><span class="lc-ipa">/smɔːl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">happy</span><span class="lc-vi">hạnh phúc, vui vẻ</span><span class="lc-ipa">/ˈhæpi/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">sad</span><span class="lc-vi">buồn</span><span class="lc-ipa">/sæd/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <!-- Rule 1: Possessive Adjectives -->
    <h3 class="lc-h3">1. Vị trí của tính từ sở hữu (Position of Possessive Adjectives)</h3>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">Tính từ sở hữu luôn đứng <strong>trước danh từ</strong>.</div>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">my cat</span><span class="lc-ex-vi">con mèo của tôi</span></div>
      <div class="lc-example"><span class="lc-ex-en">his father</span><span class="lc-ex-vi">bố của anh ấy</span></div>
      <div class="lc-example"><span class="lc-ex-en">our teacher</span><span class="lc-ex-vi">giáo viên của chúng tôi</span></div>
    </div>
    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.tip}</div>
      <div class="lc-tip-text"><strong>Lưu ý:</strong> Khi dịch, ta dịch từ dưới danh từ dịch lên tính từ sở hữu.</div>
    </div>

    <!-- Quiz 1 -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz 1 — Chuyển các câu tiếng Việt sau sang tiếng Anh, dựa vào mẫu (Mẫu: chị gái của tôi → my sister)</div>
      <details class="lc-quiz-item">
        <summary>1. giáo viên của anh ấy</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: his teacher</span><br>Tính từ sở hữu "his" đứng trước danh từ "teacher".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. mẹ của họ</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: their mother</span><br>Tính từ sở hữu "their" đứng trước danh từ "mother".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. xe ô tô của cô ấy</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: her car</span><br>Tính từ sở hữu "her" đứng trước danh từ "car".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. cuốn sách của chúng tôi</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: our book</span><br>Tính từ sở hữu "our" đứng trước danh từ "book".</div>
      </details>
    </div>

    <!-- Rule 2: Articles -->
    <h3 class="lc-h3">2. Mạo từ a / an / the (Articles)</h3>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">
        • Mạo từ <strong>a / an / the</strong> luôn đứng trước danh từ.<br>
        • Mạo từ <strong>a / an</strong> đứng trước danh từ số ít.<br>
        • Mạo từ <strong>the</strong> đứng trước danh từ số ít / số nhiều và không đếm được.
      </div>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en"><strong>a</strong> dog</span><span class="lc-ex-vi">một chú chó</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>the</strong> man</span><span class="lc-ex-vi">người đàn ông đó</span></div>
    </div>
    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.tip}</div>
      <div class="lc-tip-text">
        • Ta dùng mạo từ <strong>'an'</strong> trước các danh từ có chữ cái đầu tiên phát âm là <strong>nguyên âm</strong> (dựa vào phiên âm của từ).<br>
        • Ta dùng mạo từ <strong>'a'</strong> trước các danh từ có chữ cái đầu tiên phát âm là <strong>phụ âm</strong> (dựa vào phiên âm của từ).
      </div>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en"><strong>an</strong> apple — /ˈ<em class="lc-vowel">æ</em>pl/</span><span class="lc-ex-vi">một quả táo</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>a</strong> book — /<em class="lc-cons">b</em>ʊk/</span><span class="lc-ex-vi">một cuốn sách</span></div>
    </div>

    <div class="lc-ipa-box">
      <div class="lc-ipa-head"><span>Phonemic Chart — Bảng phiên âm tiếng Anh (IPA)</span><span>44 âm</span></div>
      <div class="lc-ipa-section-lbl">Vowels (Nguyên âm): Monophthongs (Nguyên âm đơn) & Diphthongs (Nguyên âm đôi)</div>
      <div class="lc-ipa-vowels">
        <div class="lc-ipa-mono">
          <div class="lc-ipa-cell v"><span class="lc-ipa-sym">iː</span><span class="lc-ipa-word">sheep</span></div>
          <div class="lc-ipa-cell v"><span class="lc-ipa-sym">ɪ</span><span class="lc-ipa-word">ship</span></div>
          <div class="lc-ipa-cell v"><span class="lc-ipa-sym">ʊ</span><span class="lc-ipa-word">good</span></div>
          <div class="lc-ipa-cell v"><span class="lc-ipa-sym">uː</span><span class="lc-ipa-word">shoot</span></div>
          <div class="lc-ipa-cell v"><span class="lc-ipa-sym">e</span><span class="lc-ipa-word">bed</span></div>
          <div class="lc-ipa-cell v"><span class="lc-ipa-sym">ə</span><span class="lc-ipa-word">teacher</span></div>
          <div class="lc-ipa-cell v"><span class="lc-ipa-sym">ɜː</span><span class="lc-ipa-word">bird</span></div>
          <div class="lc-ipa-cell v"><span class="lc-ipa-sym">ɔː</span><span class="lc-ipa-word">door</span></div>
          <div class="lc-ipa-cell v"><span class="lc-ipa-sym">æ</span><span class="lc-ipa-word">cat</span></div>
          <div class="lc-ipa-cell v"><span class="lc-ipa-sym">ʌ</span><span class="lc-ipa-word">up</span></div>
          <div class="lc-ipa-cell v"><span class="lc-ipa-sym">ɑː</span><span class="lc-ipa-word">far</span></div>
          <div class="lc-ipa-cell v"><span class="lc-ipa-sym">ɒ</span><span class="lc-ipa-word">on</span></div>
        </div>
        <div class="lc-ipa-diph">
          <div class="lc-ipa-cell d"><span class="lc-ipa-sym">ɪə</span><span class="lc-ipa-word">here</span></div>
          <div class="lc-ipa-cell d"><span class="lc-ipa-sym">eɪ</span><span class="lc-ipa-word">wait</span></div>
          <div class="lc-ipa-cell d"></div>
          <div class="lc-ipa-cell d"><span class="lc-ipa-sym">ʊə</span><span class="lc-ipa-word">tourist</span></div>
          <div class="lc-ipa-cell d"><span class="lc-ipa-sym">ɔɪ</span><span class="lc-ipa-word">boy</span></div>
          <div class="lc-ipa-cell d"><span class="lc-ipa-sym">əʊ</span><span class="lc-ipa-word">show</span></div>
          <div class="lc-ipa-cell d"><span class="lc-ipa-sym">eə</span><span class="lc-ipa-word">hair</span></div>
          <div class="lc-ipa-cell d"><span class="lc-ipa-sym">aɪ</span><span class="lc-ipa-word">my</span></div>
          <div class="lc-ipa-cell d"><span class="lc-ipa-sym">aʊ</span><span class="lc-ipa-word">cow</span></div>
        </div>
      </div>
      <div class="lc-ipa-section-lbl">Consonants (Phụ âm): Unvoiced (Vô thanh) & Voiced (Hữu thanh)</div>
      <div class="lc-ipa-cons">
        <div class="lc-ipa-cell u"><span class="lc-ipa-sym">p</span><span class="lc-ipa-word">pea</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">b</span><span class="lc-ipa-word">boat</span></div>
        <div class="lc-ipa-cell u"><span class="lc-ipa-sym">t</span><span class="lc-ipa-word">tea</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">d</span><span class="lc-ipa-word">dog</span></div>
        <div class="lc-ipa-cell u"><span class="lc-ipa-sym">tʃ</span><span class="lc-ipa-word">cheese</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">dʒ</span><span class="lc-ipa-word">June</span></div>
        <div class="lc-ipa-cell u"><span class="lc-ipa-sym">k</span><span class="lc-ipa-word">car</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">g</span><span class="lc-ipa-word">go</span></div>
        <div class="lc-ipa-cell u"><span class="lc-ipa-sym">f</span><span class="lc-ipa-word">fly</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">v</span><span class="lc-ipa-word">video</span></div>
        <div class="lc-ipa-cell u"><span class="lc-ipa-sym">θ</span><span class="lc-ipa-word">think</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">ð</span><span class="lc-ipa-word">this</span></div>
        <div class="lc-ipa-cell u"><span class="lc-ipa-sym">s</span><span class="lc-ipa-word">see</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">z</span><span class="lc-ipa-word">zoo</span></div>
        <div class="lc-ipa-cell u"><span class="lc-ipa-sym">ʃ</span><span class="lc-ipa-word">shall</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">ʒ</span><span class="lc-ipa-word">television</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">m</span><span class="lc-ipa-word">man</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">n</span><span class="lc-ipa-word">now</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">ŋ</span><span class="lc-ipa-word">sing</span></div>
        <div class="lc-ipa-cell u"><span class="lc-ipa-sym">h</span><span class="lc-ipa-word">hat</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">l</span><span class="lc-ipa-word">love</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">r</span><span class="lc-ipa-word">red</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">w</span><span class="lc-ipa-word">wet</span></div>
        <div class="lc-ipa-cell vo"><span class="lc-ipa-sym">j</span><span class="lc-ipa-word">yes</span></div>
      </div>
    </div>

    <!-- Quiz 2 -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz 2 — Khoanh tròn đáp án đúng trong các câu sau</div>
      <details class="lc-quiz-item">
        <summary>1. a / an child</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: a child</span><br>"child" bắt đầu bằng phụ âm /tʃ/ nên dùng mạo từ "a".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. an / a orange</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: an orange</span><br>"orange" bắt đầu bằng nguyên âm /ɒ/ nên dùng mạo từ "an".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. a / an student</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: a student</span><br>"student" bắt đầu bằng phụ âm /s/ nên dùng mạo từ "a".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. an / a dog</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: a dog</span><br>"dog" bắt đầu bằng phụ âm /d/ nên dùng mạo từ "a".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>5. a / an apple</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: an apple</span><br>"apple" bắt đầu bằng nguyên âm /æ/ nên dùng mạo từ "an".</div>
      </details>
    </div>

    <!-- Rule 3: To Be -->
    <h3 class="lc-h3">3. Động từ "To Be" ở thì hiện tại</h3>

    <h4 class="lc-h4">3.1. Thể khẳng định (Affirmative)</h4>
    <div class="lc-table-wrap">
      <table class="lc-table lc-table-grammar">
        <thead><tr><th>Chủ ngữ</th><th>To Be</th><th>Ví dụ</th></tr></thead>
        <tbody>
          <tr><td><strong>I</strong></td><td class="lc-verb">am</td><td>I <strong>am</strong> a student. (Tôi là học sinh.)</td></tr>
          <tr><td><strong>You / We / They</strong></td><td class="lc-verb">are</td><td>They <strong>are</strong> happy. (Họ rất vui.)</td></tr>
          <tr><td><strong>She / He / It</strong></td><td class="lc-verb">is</td><td>He <strong>is</strong> a teacher. (Anh ấy là giáo viên.)</td></tr>
        </tbody>
      </table>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">I <strong>am</strong> a student.</span><span class="lc-ex-vi">Tôi là học sinh.</span></div>
      <div class="lc-example"><span class="lc-ex-en">He <strong>is</strong> a teacher.</span><span class="lc-ex-vi">Anh ấy là giáo viên.</span></div>
      <div class="lc-example"><span class="lc-ex-en">They <strong>are</strong> happy.</span><span class="lc-ex-vi">Họ rất vui.</span></div>
    </div>

    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.rule}</div>
      <div class="lc-tip-text">
        <strong>3.1.2. Cách sử dụng to be ở hiện tại:</strong><br>
        • <strong>To be + danh từ</strong>, mang nghĩa ‘là’. — <em>He is a teacher. (Anh ấy là giáo viên.)</em><br>
        • <strong>To be + tính từ</strong>, để mô tả tính chất, đặc điểm. — <em>He is tall. (Anh ấy cao.)</em><br>
        • <strong>To be + cụm trạng ngữ</strong>, để chỉ nơi chốn, thời gian. — <em>He is in the car. (Anh ấy đang ở trong xe ô tô.)</em>
      </div>
    </div>

    <h4 class="lc-h4">3.2. Thể phủ định (Negative)</h4>
    <div class="lc-table-wrap">
      <table class="lc-table lc-table-grammar">
        <thead><tr><th>Chủ ngữ</th><th>Dạng phủ định</th><th>Ví dụ</th></tr></thead>
        <tbody>
          <tr><td><strong>I</strong></td><td class="lc-neg">am not</td><td>I <strong>am not</strong> a student. (Tôi không phải học sinh.)</td></tr>
          <tr><td><strong>You / We / They</strong></td><td class="lc-neg">are not</td><td>They <strong>are not</strong> happy. (Họ không vui.)</td></tr>
          <tr><td><strong>She / He / It</strong></td><td class="lc-neg">is not</td><td>He <strong>is not</strong> a teacher. (Anh ấy không phải giáo viên.)</td></tr>
        </tbody>
      </table>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">I am not a student.</span><span class="lc-ex-vi">Tôi không phải học sinh.</span></div>
      <div class="lc-example"><span class="lc-ex-en">He is not a teacher.</span><span class="lc-ex-vi">Anh ấy không phải giáo viên.</span></div>
      <div class="lc-example"><span class="lc-ex-en">They are not happy.</span><span class="lc-ex-vi">Họ không vui.</span></div>
    </div>

    <h4 class="lc-h4">3.3. Dạng viết tắt (Contractions)</h4>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Dạng đầy đủ</th><th>Viết tắt khẳng định</th><th>Dạng phủ định</th><th>Viết tắt phủ định</th></tr></thead>
        <tbody>
          <tr><td>I am</td><td>I'm</td><td>I am not</td><td>I'm not</td></tr>
          <tr><td>She is</td><td>She's</td><td>She is not</td><td>She's not / isn't</td></tr>
          <tr><td>He is</td><td>He's</td><td>He is not</td><td>He's not / isn't</td></tr>
          <tr><td>It is</td><td>It's</td><td>It is not</td><td>It's not / isn't</td></tr>
          <tr><td>You are</td><td>You're</td><td>You are not</td><td>You're not / You aren't</td></tr>
          <tr><td>We are</td><td>We're</td><td>We are not</td><td>We're not / aren't</td></tr>
          <tr><td>They are</td><td>They're</td><td>They are not</td><td>They're not / aren't</td></tr>
        </tbody>
      </table>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">She is a teacher. = She's a teacher.</span><span class="lc-ex-vi">Cô ấy là giáo viên.</span></div>
      <div class="lc-example"><span class="lc-ex-en">He is not my brother. = He's not my brother. = He isn't my brother.</span><span class="lc-ex-vi">Anh ấy không phải anh trai tôi.</span></div>
    </div>

    <!-- Quiz 3 -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz 3 — Lựa chọn động từ to be phù hợp</div>
      <details class="lc-quiz-item">
        <summary>1. He _______ my father. (A. are | B. is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is</span><br>Chủ ngữ là "He" (ngôi thứ 3 số ít) nên dùng "is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. They _______ sad. (A. isn't | B. aren't)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. aren't</span><br>Chủ ngữ là "They" (số nhiều) nên dạng phủ định là "aren't".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. It _______ his car. (A. are | B. is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is</span><br>Chủ ngữ là "It" (số ít) nên dùng "is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. We _______ tall. (A. aren't | B. isn't)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. aren't</span><br>Chủ ngữ là "We" (số nhiều) nên dùng "aren't".</div>
      </details>
    </div>

    <!-- Practice Section -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Chọn dạng đúng của động từ "to be"</div>
      <details class="lc-quiz-item">
        <summary>1. He _______ a student. (A. is | B. are)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is</span><br>Chủ ngữ "He" đi với "is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. She _______ my mother. (A. am not | B. isn't)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. isn't</span><br>Chủ ngữ "She" đi với "isn't".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. They _______ tall. (A. are | B. am)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. are</span><br>Chủ ngữ "They" đi với "are".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. I _______ a woman. (A. am | B. is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. am</span><br>Chủ ngữ "I" đi với "am".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>5. She _______ sad. (A. is | B. are)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is</span><br>Chủ ngữ "She" đi với "is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>6. Her cat _______ small. (A. are | B. is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is</span><br>Chủ ngữ "Her cat" (danh từ số ít) đi với "is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>7. It _______ my book. (A. am not | B. is not)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is not</span><br>Chủ ngữ "It" đi với "is not".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>8. We _______ happy. (A. am not | B. are not)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. are not</span><br>Chủ ngữ "We" đi với "are not".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>9. I _______ his mother. (A. am not | B. are not)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. am not</span><br>Chủ ngữ "I" đi với "am not".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>10. His car _______ big. (A. is | B. am)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is</span><br>Chủ ngữ "His car" (danh từ số ít) đi với "is".</div>
      </details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card green">
        <h4>${_I.check} Khẳng định</h4>
        <p>I <strong>am</strong> ...</p>
        <p>You / We / They <strong>are</strong> ...</p>
        <p>He / She / It <strong>is</strong> ...</p>
      </div>
      <div class="lc-summary-card red">
        <h4>${_I.x} Phủ định</h4>
        <p>I <strong>am not</strong> ...</p>
        <p>You / We / They <strong>are not</strong> ...</p>
        <p>He / She / It <strong>is not</strong> ...</p>
      </div>
      <div class="lc-summary-card blue">
        <h4>${_I.info} Viết tắt</h4>
        <p>I<strong>'m</strong> / You<strong>'re</strong> / He<strong>'s</strong></p>
        <p><strong>isn't</strong> / <strong>aren't</strong></p>
        <p>${_I.warn} "am not" không viết tắt ghép</p>
      </div>
    </div>
  </div>
</div>
`,

// ─────────────────────────────────────────────────
// DAY 2: The Verb "To Be" — Interrogative
// ─────────────────────────────────────────────────
2: `
<div class="lc">

  <!-- SECTION A: VOCABULARY -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">1. Common Nouns (Danh từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">uncle</span><span class="lc-vi">chú, bác</span><span class="lc-ipa">/ˈʌŋkl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">aunt</span><span class="lc-vi">dì, cô</span><span class="lc-ipa">/ɑːnt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">parent</span><span class="lc-vi">bố / mẹ</span><span class="lc-ipa">/ˈpeərənt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">children</span><span class="lc-vi">con cái, trẻ em</span><span class="lc-ipa">/ˈtʃɪldrən/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">room</span><span class="lc-vi">phòng</span><span class="lc-ipa">/ruːm/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">kitchen</span><span class="lc-vi">bếp</span><span class="lc-ipa">/ˈkɪtʃɪn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">daughter</span><span class="lc-vi">con gái</span><span class="lc-ipa">/ˈdɔːtə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">son</span><span class="lc-vi">con trai</span><span class="lc-ipa">/sʌn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">picture</span><span class="lc-vi">bức tranh</span><span class="lc-ipa">/ˈpɪktʃə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">box</span><span class="lc-vi">cái hộp</span><span class="lc-ipa">/bɒks/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">doctor</span><span class="lc-vi">bác sĩ</span><span class="lc-ipa">/ˈdɒktə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">lawyer</span><span class="lc-vi">luật sư</span><span class="lc-ipa">/ˈlɔɪə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">firefighter</span><span class="lc-vi">lính cứu hoả</span><span class="lc-ipa">/ˈfaɪəfaɪtə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">friend</span><span class="lc-vi">bạn bè / người bạn</span><span class="lc-ipa">/frend/</span></div>
    </div>

    <h3 class="lc-h3">2. Common Adjectives (Tính từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">lovely</span><span class="lc-vi">đáng yêu, đẹp</span><span class="lc-ipa">/ˈlʌvli/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">late</span><span class="lc-vi">muộn</span><span class="lc-ipa">/leɪt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">busy</span><span class="lc-vi">bận rộn</span><span class="lc-ipa">/ˈbɪzi/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">kind</span><span class="lc-vi">tốt bụng</span><span class="lc-ipa">/kaɪnd/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">new</span><span class="lc-vi">mới</span><span class="lc-ipa">/njuː/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">old</span><span class="lc-vi">cũ</span><span class="lc-ipa">/əʊld/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <!-- Rule 1: Plural Countable Nouns -->
    <h3 class="lc-h3">1. Danh từ đếm được số nhiều (Plural Countable Nouns)</h3>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">
        • Là các danh từ có thể đếm được bằng con số 1, 2... và ở dạng số nhiều.<br>
        • Đa số các danh từ số nhiều đều thêm <strong>‘s/es’</strong> ở cuối.<br>
        • Một số danh từ ở dạng số nhiều nhưng không theo quy tắc cần học thuộc.<br>
        • Ta thêm <strong>‘es’</strong> khi danh từ tận cùng là <strong>‘x, s, sh, ch, o’</strong>, còn lại ta thêm <strong>‘s’</strong>.<br>
        • Khi danh từ tận cùng là <strong>‘y’</strong>, phía trước là 1 phụ âm, ta chuyển <strong>‘y’ thành ‘i’ rồi thêm ‘es’</strong>.
      </div>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">dog → dog<strong>s</strong></span><span class="lc-ex-vi">những chú chó</span></div>
      <div class="lc-example"><span class="lc-ex-en">box → box<strong>es</strong></span><span class="lc-ex-vi">những chiếc hộp</span></div>
      <div class="lc-example"><span class="lc-ex-en">baby → bab<strong>ies</strong></span><span class="lc-ex-vi">những đứa bé</span></div>
    </div>

    <h4 class="lc-h4">Bảng đối chiếu danh từ dạng số ít → dạng số nhiều</h4>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Danh từ dạng số ít</th><th>Danh từ dạng số nhiều</th><th>Danh từ dạng số ít</th><th>Danh từ dạng số nhiều</th></tr></thead>
        <tbody>
          <tr><td>man (người đàn ông)</td><td><strong>men</strong></td><td>woman (người phụ nữ)</td><td><strong>women</strong></td></tr>
          <tr><td>father (bố)</td><td>fathers</td><td>mother (mẹ)</td><td>mothers</td></tr>
          <tr><td>teacher (giáo viên)</td><td>teachers</td><td>student (học sinh)</td><td>students</td></tr>
          <tr><td>brother (anh trai/ em trai)</td><td>brothers</td><td>sister (chị gái/ em gái)</td><td>sisters</td></tr>
          <tr><td>baby (đứa bé)</td><td><strong>babies</strong></td><td>child (đứa trẻ)</td><td><strong>children</strong></td></tr>
          <tr><td>dog (chó)</td><td>dogs</td><td>cat (mèo)</td><td>cats</td></tr>
          <tr><td>book (sách)</td><td>books</td><td>car (ô tô)</td><td>cars</td></tr>
          <tr><td>orange (quả cam)</td><td>oranges</td><td>apple (quả táo)</td><td>apples</td></tr>
          <tr><td>uncle (chú, bác)</td><td>uncles</td><td>aunt (dì, cô)</td><td>aunts</td></tr>
          <tr><td>parent (bố/ mẹ)</td><td>parents</td><td>room (phòng)</td><td>rooms</td></tr>
          <tr><td>kitchen (bếp)</td><td>kitchens</td><td>daughter (con gái)</td><td>daughters</td></tr>
          <tr><td>son (con trai)</td><td>sons</td><td>picture (bức tranh)</td><td>pictures</td></tr>
          <tr><td>box (cái hộp)</td><td><strong>boxes</strong></td><td>doctor (bác sĩ)</td><td>doctors</td></tr>
          <tr><td>lawyer (luật sư)</td><td>lawyers</td><td>firefighter (lính cứu hoả)</td><td>firefighters</td></tr>
          <tr><td>friend (người bạn)</td><td>friends</td><td></td><td></td></tr>
        </tbody>
      </table>
    </div>

    <!-- Quiz 1 -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz 1 — Chuyển danh từ số ít thành số nhiều</div>
      <details class="lc-quiz-item">
        <summary>1. woman → _______</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: women</span><br>Danh từ bất quy tắc: woman → women (/ˈwɪmɪn/).</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. child → _______</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: children</span><br>Danh từ bất quy tắc: child → children (/ˈtʃɪldrən/).</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. lawyer → _______</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: lawyers</span><br>Danh từ theo quy tắc: thêm -s.</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. box → _______</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: boxes</span><br>Tận cùng là "x" nên thêm -es: boxes.</div>
      </details>
      <details class="lc-quiz-item">
        <summary>5. parent → _______</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: parents</span><br>Danh từ theo quy tắc: thêm -s.</div>
      </details>
    </div>

    <!-- Rule 2: This/That/These/Those -->
    <h3 class="lc-h3">2. This, that, these và those (Từ chỉ định)</h3>

    <h4 class="lc-h4">2.1. Cách dùng</h4>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">Đây là các <strong>từ hạn định</strong>, đứng trước danh từ để chỉ vị trí gần hoặc xa người nói.</div>
    </div>
    <div class="lc-table-wrap">
      <table class="lc-table lc-table-grammar">
        <thead><tr><th></th><th>Gần (Near)</th><th>Xa (Far)</th></tr></thead>
        <tbody>
          <tr><td><strong>Số ít (Singular)</strong></td><td class="lc-verb">this (này)</td><td class="lc-verb">that (đó, kia)</td></tr>
          <tr><td><strong>Số nhiều (Plural)</strong></td><td class="lc-verb">these (những... này)</td><td class="lc-verb">those (những... đó)</td></tr>
        </tbody>
      </table>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en"><strong>this</strong> man</span><span class="lc-ex-vi">người đàn ông này (gần, số ít)</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>that</strong> man</span><span class="lc-ex-vi">người đàn ông đó (xa, số ít)</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>these</strong> men</span><span class="lc-ex-vi">những người đàn ông này (gần, số nhiều)</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>those</strong> men</span><span class="lc-ex-vi">những người đàn ông đó (xa, số nhiều)</span></div>
    </div>
    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.tip}</div>
      <div class="lc-tip-text">
        This, that, these và those còn là <strong>đại từ</strong>, chúng đứng một mình mà không đi kèm với danh từ:<br>
        • <em>This is my dog.</em> (Đây là chú chó của tôi.)<br>
        • <em>These are my brothers.</em> (Đây là anh em của tôi.)
      </div>
    </div>

    <h4 class="lc-h4">2.2. Cách chia động từ to be</h4>
    <div class="lc-formula">
      <strong>This / That + is</strong> &nbsp;&nbsp;|&nbsp;&nbsp; <strong>These / Those + are</strong>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">This picture <strong>is</strong> lovely.</span><span class="lc-ex-vi">Bức tranh thật đẹp.</span></div>
      <div class="lc-example"><span class="lc-ex-en">Those men <strong>are</strong> tall.</span><span class="lc-ex-vi">Những người đàn ông đó thật cao.</span></div>
    </div>

    <!-- Quiz 2 -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz 2 — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item">
        <summary>1. _______ woman is my friend. (A. These | B. This)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. This</span><br>"woman" là danh từ số ít nên dùng "This".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. _______ cats are lovely. (A. That | B. Those)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Those</span><br>"cats" là danh từ số nhiều nên dùng "Those".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. These boxes _______ big. (A. are | B. is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. are</span><br>"These boxes" là số nhiều nên to be là "are".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. That room _______ new. (A. is | B. are)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is</span><br>"That room" là số ít nên to be là "is".</div>
      </details>
    </div>

    <!-- Rule 3: Here and There -->
    <h3 class="lc-h3">3. Here và There</h3>
    <div class="lc-formula">
      <strong>Here + to be + danh từ: đây là</strong><br>
      <strong>There + to be + danh từ: có</strong>
    </div>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">
        * <strong>Lưu ý:</strong> to be chia ra sao phụ thuộc vào danh từ phía sau. Nếu là danh từ số ít, ta dùng <strong>is</strong>, danh từ số nhiều ta dùng <strong>are</strong>.
      </div>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">Here <strong>is</strong> my <u>dog</u>.</span><span class="lc-ex-vi">Đây là chú chó của tôi.</span></div>
      <div class="lc-example"><span class="lc-ex-en">There <strong>is</strong> a <u>cat</u>.</span><span class="lc-ex-vi">Có một chú mèo.</span></div>
      <div class="lc-example"><span class="lc-ex-en">Here <strong>are</strong> her <u>books</u>.</span><span class="lc-ex-vi">Đây là những cuốn sách của cô ấy.</span></div>
      <div class="lc-example"><span class="lc-ex-en">There <strong>are</strong> new <u>boxes</u>.</span><span class="lc-ex-vi">Có những chiếc hộp mới.</span></div>
    </div>

    <!-- Quiz 3 -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz 3 — Lựa chọn đáp án đúng với Here / There</div>
      <details class="lc-quiz-item">
        <summary>1. Here _______ my friend. (A. are | B. is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is</span><br>"my friend" là danh từ số ít nên dùng "is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. There _______ books. (A. is | B. are)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. are</span><br>"books" là danh từ số nhiều nên dùng "are".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. There is a _______. (A. box | B. boxes)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. box</span><br>"There is a..." dùng với danh từ số ít đếm được, chọn "box".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. Here are his _______. (A. pictures | B. picture)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. pictures</span><br>"Here are..." dùng với danh từ số nhiều, chọn "pictures".</div>
      </details>
    </div>

    <!-- Rule 4: Interrogative Form -->
    <h3 class="lc-h3">4. Thể nghi vấn với to be ở hiện tại</h3>

    <h4 class="lc-h4">4.1. Cấu trúc</h4>
    <div class="lc-table-wrap">
      <table class="lc-table lc-table-grammar">
        <thead><tr><th>To Be</th><th>Chủ ngữ</th><th>Ví dụ câu hỏi</th></tr></thead>
        <tbody>
          <tr><td class="lc-verb">Am</td><td><strong>I?</strong></td><td><strong>Am</strong> I late? (Tôi có muộn không?)</td></tr>
          <tr><td class="lc-verb">Are</td><td><strong>you / we / they?</strong></td><td><strong>Are</strong> they friends? (Họ là bạn à?)</td></tr>
          <tr><td class="lc-verb">Is</td><td><strong>she / he / it?</strong></td><td><strong>Is</strong> he a doctor? (Anh ấy là bác sĩ à?)</td></tr>
        </tbody>
      </table>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">Am I late?</span><span class="lc-ex-vi">Tôi có muộn không?</span></div>
      <div class="lc-example"><span class="lc-ex-en">Is he a doctor?</span><span class="lc-ex-vi">Anh ấy là bác sĩ à?</span></div>
      <div class="lc-example"><span class="lc-ex-en">Are they friends?</span><span class="lc-ex-vi">Họ là bạn à?</span></div>
    </div>

    <h4 class="lc-h4">4.2. Thể nghi vấn của this, that, these, those và there</h4>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">Thể nghi vấn của các <strong>this, that, these, those và there</strong>, ta cũng chỉ cần đảo <strong>to be</strong> lên trước chủ ngữ.</div>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">This is his dog. → <strong>Is this</strong> his dog?</span><span class="lc-ex-vi">Đây có phải chó của anh ấy không?</span></div>
      <div class="lc-example"><span class="lc-ex-en">There are dogs. → <strong>Are there</strong> dogs?</span><span class="lc-ex-vi">Có chó không?</span></div>
    </div>

    <h4 class="lc-h4">4.3. Cách trả lời</h4>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">
        Để trả lời cho câu nghi vấn với động từ to be ở hiện tại, ta có 2 cách trả lời:<br>
        1. <strong>Yes, ngôi + to be</strong> (khẳng định)<br>
        2. <strong>No, ngôi + to be not</strong> (phủ định)
      </div>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">Is she your mother? – Yes, she is.</span><span class="lc-ex-vi">Bà ấy có phải mẹ bạn không? – Đúng vậy.</span></div>
      <div class="lc-example"><span class="lc-ex-en">Is this your dog? – No, it isn't.</span><span class="lc-ex-vi">Đây có phải chó của bạn không? – Không phải.</span></div>
    </div>
    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.warn}</div>
      <div class="lc-tip-text">
        <strong>Lưu ý viết tắt:</strong><br>
        • Câu trả lời ngắn <strong>Yes</strong> không viết tắt (${_I.check} <em>Yes, he is.</em> | ${_I.x} <em>Yes, he's.</em>)<br>
        • Câu trả lời ngắn <strong>No</strong> được viết tắt (${_I.check} <em>No, it isn't.</em>)
      </div>
    </div>

    <!-- Quiz 4 -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz 4 — Lựa chọn động từ to be cho câu nghi vấn</div>
      <details class="lc-quiz-item">
        <summary>1. _______ he a doctor? (A. Are | B. Is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Is</span><br>Chủ ngữ "he" đi với "Is" ở câu hỏi.</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. _______ they late? (A. Are | B. Is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. Are</span><br>Chủ ngữ "they" đi với "Are" ở câu hỏi.</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. Is Johnny your son? – No, he _______. (A. aren't | B. isn't)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. isn't</span><br>Chủ ngữ "he" phủ định là "isn't".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. Are they your parents? – Yes, they _______. (A. aren't | B. are)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. are</span><br>Trả lời khẳng định "Yes, they are."</div>
      </details>
    </div>

    <!-- Practice Section -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Luyện tập tổng hợp câu nghi vấn</div>
      <details class="lc-quiz-item">
        <summary>1. _______ he your uncle? (A. Is | B. Are)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. Is</span><br>"he" đi với "Is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. _______ they your parents? (A. Am | B. Are)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Are</span><br>"they" đi với "Are".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. _______ this your room? (A. Are | B. Is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Is</span><br>"this" (số ít) đi với "Is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. Is their daughter tall? – Yes, she _______. (A. is | B. are)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is</span><br>Khẳng định với "she" dùng "is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>5. Is this picture lovely? – Yes, it _______. (A. isn't | B. is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is</span><br>Khẳng định với "it" dùng "is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>6. _______ that a firefighter? (A. Is | B. Am)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. Is</span><br>"that" (số ít) đi với "Is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>7. Is she a lawyer? – No, she _______. (A. am not | B. isn't)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. isn't</span><br>Phủ định với "she" dùng "isn't".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>8. _______ these your children? – Yes, they are. (A. Is | B. Are)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Are</span><br>"these" (số nhiều) đi với "Are".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>9. Is his son busy? – No, _______. (A. he isn't | B. he is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. he isn't</span><br>Trả lời phủ định "No" với "his son" (he) dùng "he isn't".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>10. _______ your kitchen old? – No, it isn't. (A. Are | B. Is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Is</span><br>"your kitchen" (danh từ số ít) đi với "Is".</div>
      </details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card green">
        <h4>${_I.rule} Danh từ số nhiều</h4>
        <p>• Thường: thêm <strong>-s</strong></p>
        <p>• Tận cùng x, s, sh, ch, o: thêm <strong>-es</strong></p>
        <p>• Phụ âm + y: đổi thành <strong>-ies</strong></p>
        <p>• Bất quy tắc: man→men, child→children</p>
      </div>
      <div class="lc-summary-card blue">
        <h4>${_I.info} This / That / These / Those</h4>
        <p>• Gần: <strong>this</strong> (ít) / <strong>these</strong> (nhiều)</p>
        <p>• Xa: <strong>that</strong> (ít) / <strong>those</strong> (nhiều)</p>
        <p>• This/That + <strong>is</strong> | These/Those + <strong>are</strong></p>
        <p>• Here/There + <strong>is/are</strong> tuỳ danh từ sau</p>
      </div>
      <div class="lc-summary-card red">
        <h4>${_I.help} Thể nghi vấn To Be</h4>
        <p>• <strong>Am / Is / Are + S + ...?</strong></p>
        <p>• Yes, S + <strong>is/are/am</strong>. (không viết tắt)</p>
        <p>• No, S + <strong>isn't/aren't</strong>. (được viết tắt)</p>
      </div>
    </div>
  </div>
</div>
`,

// ─────────────────────────────────────────────────
// DAY 3: Wh-Questions: "Who" & "What"
// ─────────────────────────────────────────────────
3: `
<div class="lc">

  <!-- SECTION A: VOCABULARY & PRONUNCIATION -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">Common Nouns (Một số danh từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">grandfather</span><span class="lc-vi">ông</span><span class="lc-ipa">/ˈɡrænfɑːðə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">grandmother</span><span class="lc-vi">bà</span><span class="lc-ipa">/ˈɡrænmʌðə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">cousin</span><span class="lc-vi">anh/chị/em họ</span><span class="lc-ipa">/ˈkʌzn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">classmate</span><span class="lc-vi">bạn cùng lớp</span><span class="lc-ipa">/ˈklɑːsmeɪt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">banana</span><span class="lc-vi">quả chuối</span><span class="lc-ipa">/bəˈnɑːnə/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">cake</span><span class="lc-vi">bánh</span><span class="lc-ipa">/keɪk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">bag</span><span class="lc-vi">cái túi, cái cặp</span><span class="lc-ipa">/bæɡ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">desk</span><span class="lc-vi">cái bàn</span><span class="lc-ipa">/desk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">chair</span><span class="lc-vi">cái ghế</span><span class="lc-ipa">/tʃeə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">shirt</span><span class="lc-vi">áo sơ mi</span><span class="lc-ipa">/ʃɜːt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">hat</span><span class="lc-vi">cái mũ</span><span class="lc-ipa">/hæt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">jeans</span><span class="lc-vi">quần bò</span><span class="lc-ipa">/dʒiːnz/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">pillow</span><span class="lc-vi">cái gối</span><span class="lc-ipa">/ˈpɪləʊ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">sock</span><span class="lc-vi">cái tất</span><span class="lc-ipa">/sɒk/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <!-- Rule 1: Who -->
    <h3 class="lc-h3">1. Từ để hỏi "Who" (Ai)</h3>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">Từ để hỏi <strong>who</strong> được dùng để bắt đầu câu hỏi về <strong>ai, người nào đó</strong>.</div>
    </div>

    <h4 class="lc-h4">1.1. Cấu trúc từ để hỏi "who" với "to be" khi chủ ngữ là các ngôi</h4>
    <div class="lc-formula">
      <strong>Hỏi:</strong> Who + to be + ngôi?<br>
      <strong>Trả lời:</strong> Ngôi + to be + tên / danh từ số ít.
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en"><strong>Who is she?</strong> — She is my cousin.</span><span class="lc-ex-vi">Cô ấy là ai? – Cô ấy là chị họ tôi.</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>Who is he?</strong> — He is Nam.</span><span class="lc-ex-vi">Anh ấy là ai? – Anh ấy là Nam.</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>Who are they?</strong></span><span class="lc-ex-vi">Họ là ai?</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>Who are you?</strong></span><span class="lc-ex-vi">Bạn là ai?</span></div>
    </div>

    <h4 class="lc-h4">1.2. Cấu trúc từ để hỏi "who" với "to be" khi dùng với "this" và "that"</h4>
    <div class="lc-formula">
      <strong>Who is this?</strong> (Đây là ai?) &nbsp;|&nbsp; <strong>Who is that?</strong> (Kia là ai?)<br>
      <strong>Cách trả lời:</strong> It is + tên / danh từ số ít.
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en"><strong>Who is this?</strong> — It is Tuan.</span><span class="lc-ex-vi">Đây là ai? – Đây là Tuấn.</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>Who is that?</strong> — It's my grandmother.</span><span class="lc-ex-vi">Đó là ai? – Đó là bà tôi.</span></div>
    </div>

    <h4 class="lc-h4">1.3. Cấu trúc từ để hỏi "who" với "to be" khi dùng với "these" và "those"</h4>
    <div class="lc-formula">
      <strong>Who are these?</strong> (Đây là những ai?) &nbsp;|&nbsp; <strong>Who are those?</strong> (Kia là những ai?)<br>
      <strong>Cách trả lời:</strong> They are + tên / danh từ số nhiều.
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en"><strong>Who are these?</strong> — They are Mai and Lan.</span><span class="lc-ex-vi">Đây là những ai? – Đây là Mai và Lan.</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>Who are those?</strong> — They are my friends.</span><span class="lc-ex-vi">Kia là những ai? – Đó là những người bạn của tôi.</span></div>
    </div>

    <!-- Quiz 1 -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz 1 — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item">
        <summary>1. Who _______ she? – She is my aunt. (A. are | B. is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is</span><br>Chủ ngữ "she" là ngôi thứ 3 số ít nên dùng "is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. Who is this? – It _______ my daughter. (A. is | B. are)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is</span><br>Chủ ngữ "It" đi với "is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. Who are _______? – They are our classmates. (A. this | B. those)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. those</span><br>Động từ to be là "are" (số nhiều) nên chọn "those".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. Who is _______? – It is Trang. (A. that | B. these)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. that</span><br>Động từ to be là "is" (số ít) nên chọn "that".</div>
      </details>
    </div>

    <!-- Rule 2: What -->
    <h3 class="lc-h3">2. Từ để hỏi "What" (Cái gì)</h3>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">Từ để hỏi <strong>what</strong> được dùng để bắt đầu câu hỏi về <strong>thứ gì, cái gì</strong>.</div>
    </div>

    <h4 class="lc-h4">2.1. Cấu trúc từ để hỏi "what" với "to be" khi chủ ngữ là các ngôi "it" và "they"</h4>
    <div class="lc-formula">
      <strong>What is it?</strong> → It is + danh từ số ít.<br>
      <strong>What are they?</strong> → They are + danh từ số nhiều.
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en"><strong>What is it?</strong> — It is my bag.</span><span class="lc-ex-vi">Nó là cái gì vậy? – Nó là cặp sách của tôi.</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>What are they?</strong> — They are my cats.</span><span class="lc-ex-vi">Chúng là gì vậy? – Chúng là mấy con mèo của tôi.</span></div>
    </div>

    <h4 class="lc-h4">2.2. Cấu trúc từ để hỏi "what" với "to be" khi dùng với "this" và "that"</h4>
    <div class="lc-formula">
      <strong>What is this?</strong> (Đây là cái gì?) / <strong>What is that?</strong> (Kia là cái gì?)<br>
      <strong>Cách trả lời:</strong> It is + danh từ số ít.
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en"><strong>What is this?</strong> — It's a desk.</span><span class="lc-ex-vi">Đây là gì vậy? – Đây là một chiếc bàn.</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>What is that?</strong> — It's a banana.</span><span class="lc-ex-vi">Đó là gì vậy? – Đó là một quả chuối.</span></div>
    </div>

    <h4 class="lc-h4">2.3. Cấu trúc từ để hỏi "what" với "to be" khi dùng với "these" và "those"</h4>
    <div class="lc-formula">
      <strong>What are these?</strong> (Đây là những cái gì?) / <strong>What are those?</strong> (Kia là những cái gì?)<br>
      <strong>Cách trả lời:</strong> They are + danh từ số nhiều.
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en"><strong>What are these?</strong> — They are shirts.</span><span class="lc-ex-vi">Đây là những cái gì vậy? – Chúng là áo sơ mi.</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>What are those?</strong> — They are her dogs.</span><span class="lc-ex-vi">Kia là những cái gì vậy? – Chúng là chó của cô ấy.</span></div>
    </div>

    <!-- Quiz 2 -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz 2 — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item">
        <summary>1. What _______ this? – It's my hat. (A. are | B. is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is</span><br>"this" (số ít) đi với "is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. What is that? – It _______ a cake. (A. is | B. are)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is</span><br>"It" (số ít) đi với "is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. What are these? – _______ are my bags. (A. They | B. It)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. They</span><br>Hỏi với "these" (số nhiều) → trả lời bằng "They".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. What are those? – _______ are his jeans. (A. It | B. They)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. They</span><br>Hỏi với "those" (số nhiều) → trả lời bằng "They".</div>
      </details>
    </div>

    <!-- Practice -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Chọn đáp án đúng</div>
      <details class="lc-quiz-item">
        <summary>1. Who _______ they? (A. are | B. am)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. are</span><br>Chủ ngữ "they" đi với "are".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. What _______ that? (A. are | B. is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is</span><br>"that" (số ít) đi với "is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. _______ is this? – It's my grandfather. (A. What | B. Who)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Who</span><br>"my grandfather" là người → dùng "Who".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. _______ are those? – They are pillows. (A. What | B. Who)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. What</span><br>"pillows" là đồ vật → dùng "What".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>5. What is that? – _______ is a chair. (A. They | B. It)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. It</span><br>Hỏi "that" (số ít) → trả lời "It".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>6. Who are these? – _______ are my cousins. (A. They | B. It)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. They</span><br>Hỏi "these" (số nhiều) → trả lời "They".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>7. Who are those? – They _______ our classmates. (A. are | B. is)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. are</span><br>Chủ ngữ "They" đi với "are".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>8. What is that? – It _______ a hat. (A. is | B. are)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is</span><br>Chủ ngữ "It" đi với "is".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>9. _______ is this? – It's his son. (A. What | B. Who)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Who</span><br>"his son" là người → dùng "Who".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>10. _______ are those? – They are her socks. (A. Who | B. What)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. What</span><br>"socks" là đồ vật → dùng "What".</div>
      </details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card blue">
        <h4>${_I.info} Who (Hỏi người)</h4>
        <p>• Who is this/that? → <strong>It is ...</strong></p>
        <p>• Who are these/those? → <strong>They are ...</strong></p>
        <p>• Who is he/she? → <strong>He/She is ...</strong></p>
      </div>
      <div class="lc-summary-card green">
        <h4>${_I.rule} What (Hỏi vật)</h4>
        <p>• What is this/that/it? → <strong>It is ...</strong></p>
        <p>• What are these/those/they? → <strong>They are ...</strong></p>
      </div>
      <div class="lc-summary-card red">
        <h4>${_I.tip} Quy tắc trả lời</h4>
        <p>• Hỏi <strong>this / that</strong> → trả lời <strong>It is</strong></p>
        <p>• Hỏi <strong>these / those</strong> → trả lời <strong>They are</strong></p>
      </div>
    </div>
  </div>
</div>
`,

// ─────────────────────────────────────────────────
// DAY 4: Wh-Questions: "Where" & "When"
// ─────────────────────────────────────────────────
4: `
<div class="lc">

  <!-- SECTION A: VOCABULARY & PRONUNCIATION -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">1. Common Words (Từ vựng thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">park</span><span class="lc-vi">công viên</span><span class="lc-ipa">/pɑːk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">garden</span><span class="lc-vi">vườn</span><span class="lc-ipa">/ˈɡɑːdn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">wardrobe</span><span class="lc-vi">tủ quần áo</span><span class="lc-ipa">/ˈwɔːdrəʊb/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">shopping centre</span><span class="lc-vi">trung tâm mua sắm</span><span class="lc-ipa">/ˈʃɒpɪŋ sentə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">table</span><span class="lc-vi">cái bàn</span><span class="lc-ipa">/ˈteɪbl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">wall</span><span class="lc-vi">tường</span><span class="lc-ipa">/wɔːl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">floor</span><span class="lc-vi">sàn nhà</span><span class="lc-ipa">/flɔː(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">sofa</span><span class="lc-vi">ghế sô pha</span><span class="lc-ipa">/ˈsəʊfə/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">school</span><span class="lc-vi">trường học</span><span class="lc-ipa">/skuːl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">work</span><span class="lc-vi">nơi làm việc</span><span class="lc-ipa">/wɜːk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">home</span><span class="lc-vi">nhà</span><span class="lc-ipa">/həʊm/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">supermarket</span><span class="lc-vi">siêu thị</span><span class="lc-ipa">/ˈsuːpəmɑːkɪt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">party</span><span class="lc-vi">bữa tiệc</span><span class="lc-ipa">/ˈpɑːti/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">airport</span><span class="lc-vi">sân bay</span><span class="lc-ipa">/ˈeəpɔːt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">train station</span><span class="lc-vi">nhà ga tàu</span><span class="lc-ipa">/treɪn ˈsteɪʃn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">clock</span><span class="lc-vi">đồng hồ</span><span class="lc-ipa">/klɒk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">class</span><span class="lc-vi">lớp học</span><span class="lc-ipa">/klɑːs/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">English</span><span class="lc-vi">tiếng Anh</span><span class="lc-ipa">/ˈɪŋɡlɪʃ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">maths</span><span class="lc-vi">toán</span><span class="lc-ipa">/mæθs/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">exam</span><span class="lc-vi">kỳ thi</span><span class="lc-ipa">/ɪɡˈzæm/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">birthday</span><span class="lc-vi">ngày sinh nhật</span><span class="lc-ipa">/ˈbɜːθdeɪ/</span></div>
    </div>

    <h3 class="lc-h3">2. Parts & Times of Day (Các buổi và thời gian trong ngày)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">morning</span><span class="lc-vi">buổi sáng</span><span class="lc-ipa">/ˈmɔːnɪŋ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">afternoon</span><span class="lc-vi">buổi chiều</span><span class="lc-ipa">/ˌɑːftəˈnuːn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">evening</span><span class="lc-vi">buổi tối</span><span class="lc-ipa">/ˈiːvnɪŋ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">lunchtime</span><span class="lc-vi">giờ ăn trưa</span><span class="lc-ipa">/ˈlʌntʃtaɪm/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">noon</span><span class="lc-vi">12 giờ trưa</span><span class="lc-ipa">/nuːn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">midday</span><span class="lc-vi">12 giờ trưa</span><span class="lc-ipa">/ˌmɪdˈdeɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">night</span><span class="lc-vi">ban đêm</span><span class="lc-ipa">/naɪt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">midnight</span><span class="lc-vi">nửa đêm</span><span class="lc-ipa">/ˈmɪdnaɪt/</span></div>
    </div>

    <h3 class="lc-h3">3. Days of the Week (Các thứ trong tuần)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">Monday</span><span class="lc-vi">thứ 2</span><span class="lc-ipa">/ˈmʌndeɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">Tuesday</span><span class="lc-vi">thứ 3</span><span class="lc-ipa">/ˈtjuːzdeɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">Wednesday</span><span class="lc-vi">thứ 4</span><span class="lc-ipa">/ˈwenzdeɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">Thursday</span><span class="lc-vi">thứ 5</span><span class="lc-ipa">/ˈθɜːzdeɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">Friday</span><span class="lc-vi">thứ 6</span><span class="lc-ipa">/ˈfraɪdeɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">Saturday</span><span class="lc-vi">thứ 7</span><span class="lc-ipa">/ˈsætədeɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">Sunday</span><span class="lc-vi">chủ nhật</span><span class="lc-ipa">/ˈsʌndeɪ/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <!-- Rule 1: Prepositions in / on / at -->
    <h3 class="lc-h3">1. Giới từ in / on / at</h3>

    <h4 class="lc-h4">1.1. Giới từ in / on / at dùng để chỉ địa điểm</h4>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Giới từ</th><th>Quy tắc</th><th>Cụm từ chuẩn trong bài</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>in</strong></td>
            <td>Địa điểm nằm bên trong một không gian lớn hơn</td>
            <td><strong>in the park</strong> (trong công viên), <strong>in the kitchen</strong> (trong bếp), <strong>in the garden</strong> (trong vườn), <strong>in the wardrobe</strong> (trong tủ quần áo), <strong>in the shopping centre</strong> (trong trung tâm mua sắm)</td>
          </tr>
          <tr>
            <td><strong>on</strong></td>
            <td>Chỉ vị trí trên bề mặt</td>
            <td><strong>on the desk</strong> (trên bàn), <strong>on the table</strong> (trên bàn), <strong>on the wall</strong> (trên tường), <strong>on the floor</strong> (trên sàn nhà), <strong>on the sofa</strong> (trên ghế sô pha)</td>
          </tr>
          <tr>
            <td><strong>at</strong></td>
            <td>Chỉ các địa điểm nhỏ</td>
            <td><strong>at school</strong> (ở trường), <strong>at work</strong> (ở nơi làm việc), <strong>at home</strong> (ở nhà), <strong>at the supermarket</strong> (ở siêu thị), <strong>at a party</strong> (ở một bữa tiệc), <strong>at the airport</strong> (ở sân bay), <strong>at the train station</strong> (ở nhà ga tàu)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h4 class="lc-h4">1.2. Giới từ in / on / at dùng để chỉ thời gian</h4>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Giới từ</th><th>Quy tắc</th><th>Cụm từ chuẩn trong bài</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>in</strong></td>
            <td>Trước các buổi trong ngày</td>
            <td><strong>in the morning</strong> (vào buổi sáng), <strong>in the afternoon</strong> (vào buổi chiều), <strong>in the evening</strong> (vào buổi tối)</td>
          </tr>
          <tr>
            <td><strong>on</strong></td>
            <td>Trước các thứ trong tuần</td>
            <td><strong>on Monday</strong> (vào thứ 2), <strong>on Tuesday</strong> (vào thứ 3), <strong>on Wednesday</strong> (vào thứ 4), <strong>on Thursday</strong> (vào thứ 5), <strong>on Friday</strong> (vào thứ 6), <strong>on Saturday</strong> (vào thứ 7), <strong>on Sunday</strong> (vào chủ Nhật)</td>
          </tr>
          <tr>
            <td><strong>at</strong></td>
            <td>Trước giờ và thời gian khác trong ngày</td>
            <td><strong>at 10.30</strong> (vào lúc 10 giờ 30), <strong>at 2.00</strong> (vào lúc 2 giờ), <strong>at lunchtime</strong> (vào giờ ăn trưa), <strong>at noon = at midday</strong> (vào lúc 12 giờ trưa), <strong>at night</strong> (vào buổi đêm), <strong>at midnight</strong> (vào nửa đêm)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Rule 2: Where & When -->
    <h3 class="lc-h3">2. Câu hỏi "Where" và "When" với động từ "To Be"</h3>

    <h4 class="lc-h4">2.1. Câu hỏi "Where" (Ở đâu)</h4>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">Sử dụng từ để hỏi <strong>where</strong> để hỏi thông tin về <strong>nơi chốn, địa điểm</strong>.</div>
    </div>
    <div class="lc-formula">
      <strong>Hỏi:</strong> Where + to be + ngôi / danh từ?<br>
      <strong>Trả lời:</strong> Ngôi + to be + trạng ngữ chỉ nơi chốn.
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en"><strong>Where is she?</strong> — She is in the kitchen.</span><span class="lc-ex-vi">Cô ấy đang ở đâu? – Cô ấy đang ở trong bếp.</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>Where are they?</strong> — They are at home.</span><span class="lc-ex-vi">Họ đang ở đâu? – Họ đang ở nhà.</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>Where is your bag?</strong> — It's on the table.</span><span class="lc-ex-vi">Cặp của con đâu? – Dạ ở trên bàn.</span></div>
    </div>

    <h4 class="lc-h4">2.2. Câu hỏi "When" (Khi nào)</h4>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">Sử dụng từ để hỏi <strong>when</strong> để hỏi thông tin về <strong>thời gian</strong>.</div>
    </div>
    <div class="lc-formula">
      <strong>Hỏi:</strong> When + to be + cụm danh từ?<br>
      <strong>Trả lời:</strong> It / They + to be + trạng ngữ chỉ thời gian.
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en"><strong>When is the English class?</strong> — It's at 3.00 in the afternoon.</span><span class="lc-ex-vi">Khi nào có lớp học tiếng Anh vậy? – Vào lúc 3 giờ chiều.</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>When is your exam?</strong> — It's on Monday.</span><span class="lc-ex-vi">Khi nào kỳ thi của bạn sẽ diễn ra? – Vào thứ 2.</span></div>
    </div>

    <!-- Inline Quiz -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item">
        <summary>1. Where is his book? – It's ______ the sofa. (A. in | B. on)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. on</span><br>"on the sofa" (trên bề mặt ghế sô pha).</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. When is your birthday? – It's ______ Thursday. (A. at | B. on)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. on</span><br>Trước thứ trong tuần dùng "on" (on Thursday).</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. ______ are they? – They are at the airport. (A. Where | B. When)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. Where</span><br>Câu trả lời chỉ địa điểm (at the airport) → hỏi bằng "Where".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. ______ is the party? – It's at 2.00 in the afternoon. (A. When | B. Where)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. When</span><br>Câu trả lời chỉ thời gian (at 2.00 in the afternoon) → hỏi bằng "When".</div>
      </details>
    </div>

    <!-- Practice -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Chọn đáp án đúng</div>
      <details class="lc-quiz-item">
        <summary>1. When is the maths class? – It's at 9.00 ______ the morning. (A. on | B. in)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. in</span><br>Buổi trong ngày dùng "in" → in the morning.</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. Where is he? – He's ______ work. (A. at | B. in)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. at</span><br>Cụm cố định: at work (ở nơi làm việc).</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. Where are my jeans? – They are ______ the wardrobe. (A. at | B. in)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. in</span><br>Bên trong tủ quần áo → in the wardrobe.</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. When is your exam? – It's ______ Friday. (A. on | B. at)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. on</span><br>Trước thứ trong tuần dùng "on" → on Friday.</div>
      </details>
      <details class="lc-quiz-item">
        <summary>5. When is her birthday? – It's ______ Tuesday. (A. on | B. at)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. on</span><br>Trước thứ trong tuần dùng "on" → on Tuesday.</div>
      </details>
      <details class="lc-quiz-item">
        <summary>6. Where is her pillow? – It's ______ the floor. (A. in | B. on)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. on</span><br>Trên bề mặt sàn nhà → on the floor.</div>
      </details>
      <details class="lc-quiz-item">
        <summary>7. ______ is the clock? – It's on the wall. (A. When | B. Where)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Where</span><br>"on the wall" là nơi chốn → dùng "Where".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>8. ______ are they? – They are at the supermarket. (A. Where | B. When)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. Where</span><br>"at the supermarket" là nơi chốn → dùng "Where".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>9. ______ is the English class? – It's at noon. (A. When | B. Where)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. When</span><br>"at noon" là thời gian → dùng "When".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>10. ______ is his party? – It's at 8.00 in the evening. (A. When | B. Where)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. When</span><br>"at 8.00 in the evening" là thời gian → dùng "When".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>11. ______ is her exam? – It's at 2.30 in the afternoon. (A. When | B. Where)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. When</span><br>"at 2.30 in the afternoon" là thời gian → dùng "When".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>12. ______ are your hats? – They are on the table. (A. When | B. Where)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Where</span><br>"on the table" là nơi chốn → dùng "Where".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>13. ______ are his socks? – They are on the floor. (A. Where | B. When)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. Where</span><br>"on the floor" là nơi chốn → dùng "Where".</div>
      </details>
      <details class="lc-quiz-item">
        <summary>14. Where is your mother? – She's ______ the shopping centre. (A. on | B. in)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. in</span><br>Trong không gian lớn (trung tâm mua sắm) → in the shopping centre.</div>
      </details>
      <details class="lc-quiz-item">
        <summary>15. Where are his cousins? – They are ______ the train station. (A. on | B. at)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. at</span><br>Địa điểm cụ thể → at the train station.</div>
      </details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card blue">
        <h4>${_I.info} Giới từ địa điểm</h4>
        <p>• <strong>in</strong>: bên trong không gian (park, garden, wardrobe)</p>
        <p>• <strong>on</strong>: trên bề mặt (table, wall, floor, sofa)</p>
        <p>• <strong>at</strong>: điểm cụ thể (home, school, work, station)</p>
      </div>
      <div class="lc-summary-card green">
        <h4>${_I.clock} Giới từ thời gian</h4>
        <p>• <strong>in</strong> + buổi (morning, afternoon, evening)</p>
        <p>• <strong>on</strong> + thứ (Monday → Sunday)</p>
        <p>• <strong>at</strong> + giờ / noon / night / midnight</p>
      </div>
      <div class="lc-summary-card red">
        <h4>${_I.help} Where & When</h4>
        <p>• <strong>Where</strong> + to be + S? (nơi chốn)</p>
        <p>• <strong>When</strong> + to be + S? (thời gian)</p>
      </div>
    </div>
  </div>
</div>
`,

// ─────────────────────────────────────────────────
// DAY 5: Action Verbs in the Present Tense
// ─────────────────────────────────────────────────
5: `
<div class="lc">

  <!-- SECTION A: VOCABULARY & PRONUNCIATION -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">1. Common Verbs (Một số động từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">play</span><span class="lc-vi">chơi</span><span class="lc-ipa">/pleɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">watch</span><span class="lc-vi">xem</span><span class="lc-ipa">/wɒtʃ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">read</span><span class="lc-vi">đọc</span><span class="lc-ipa">/riːd/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">write</span><span class="lc-vi">viết</span><span class="lc-ipa">/raɪt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">listen</span><span class="lc-vi">nghe</span><span class="lc-ipa">/ˈlɪsn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">speak</span><span class="lc-vi">nói</span><span class="lc-ipa">/spiːk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">ride</span><span class="lc-vi">đạp, cưỡi</span><span class="lc-ipa">/raɪd/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">live</span><span class="lc-vi">sống</span><span class="lc-ipa">/lɪv/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">like</span><span class="lc-vi">thích</span><span class="lc-ipa">/laɪk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">enjoy</span><span class="lc-vi">thích</span><span class="lc-ipa">/ɪnˈdʒɔɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">sing</span><span class="lc-vi">hát</span><span class="lc-ipa">/sɪŋ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">dance</span><span class="lc-vi">nhảy</span><span class="lc-ipa">/dɑːns/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">walk</span><span class="lc-vi">đi bộ</span><span class="lc-ipa">/wɔːk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">learn</span><span class="lc-vi">học</span><span class="lc-ipa">/lɜːn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">visit</span><span class="lc-vi">ghé thăm</span><span class="lc-ipa">/ˈvɪzɪt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">wash</span><span class="lc-vi">rửa</span><span class="lc-ipa">/wɒʃ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">study</span><span class="lc-vi">học</span><span class="lc-ipa">/ˈstʌdi/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">have</span><span class="lc-vi">có</span><span class="lc-ipa">/hæv/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">do</span><span class="lc-vi">làm</span><span class="lc-ipa">/duː/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">eat</span><span class="lc-vi">ăn</span><span class="lc-ipa">/iːt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">go</span><span class="lc-vi">đi</span><span class="lc-ipa">/ɡəʊ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">travel</span><span class="lc-vi">đi lại, du lịch</span><span class="lc-ipa">/ˈtrævl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">help</span><span class="lc-vi">giúp đỡ</span><span class="lc-ipa">/help/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">drink</span><span class="lc-vi">uống</span><span class="lc-ipa">/drɪŋk/</span></div>
    </div>

    <h3 class="lc-h3">2. Common Nouns (Một số danh từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">chess</span><span class="lc-vi">cờ vua</span><span class="lc-ipa">/tʃes/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">candy</span><span class="lc-vi">kẹo</span><span class="lc-ipa">/ˈkændi/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">football</span><span class="lc-vi">bóng đá</span><span class="lc-ipa">/ˈfʊtbɔːl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">volleyball</span><span class="lc-vi">bóng chuyền</span><span class="lc-ipa">/ˈvɒlibɔːl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">badminton</span><span class="lc-vi">cầu lông</span><span class="lc-ipa">/ˈbædmɪntən/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">tennis</span><span class="lc-vi">quần vợt</span><span class="lc-ipa">/ˈtenɪs/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">guitar</span><span class="lc-vi">đàn ghi-ta</span><span class="lc-ipa">/ɡɪˈtɑː(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">dishes</span><span class="lc-vi">bát đĩa</span><span class="lc-ipa">/dɪʃɪz/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">homework</span><span class="lc-vi">bài tập về nhà</span><span class="lc-ipa">/ˈhəʊmwɜːk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">housework</span><span class="lc-vi">công việc nhà / việc nhà</span><span class="lc-ipa">/ˈhaʊswɜːk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">bike</span><span class="lc-vi">xe đạp</span><span class="lc-ipa">/baɪk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">bus</span><span class="lc-vi">xe buýt</span><span class="lc-ipa">/bʌs/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">coffee</span><span class="lc-vi">cà phê</span><span class="lc-ipa">/ˈkɒfi/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">university</span><span class="lc-vi">đại học</span><span class="lc-ipa">/ˌjuːnɪˈvɜːsəti/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <h3 class="lc-h3">1. Động từ thường (Action Verbs)</h3>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">
        <strong>Động từ thường</strong> là động từ diễn tả hành động của người hoặc vật.<br>
        Ví dụ: <em>read</em> (đọc), <em>write</em> (viết), <em>ride</em> (đạp, cưỡi).
      </div>
    </div>

    <h3 class="lc-h3">2. Cách chia động từ thường ở hiện tại thể khẳng định</h3>

    <h4 class="lc-h4">2.1. Cấu trúc chung</h4>
    <div class="lc-table-wrap">
      <table class="lc-table lc-table-grammar">
        <thead><tr><th>Chủ ngữ</th><th>Động từ (V = Verb)</th><th>Ví dụ</th></tr></thead>
        <tbody>
          <tr><td><strong>I / You / We / They / Chủ ngữ số nhiều</strong></td><td class="lc-verb">V (giữ nguyên)</td><td>I <strong>like</strong> English. (Tôi thích tiếng Anh.)<br>My parents <strong>visit</strong> me on Tuesdays. (Bố mẹ tôi ghé thăm tôi vào các ngày thứ 3.)</td></tr>
          <tr><td><strong>She / He / It / Tên riêng / Chủ ngữ số ít</strong></td><td class="lc-verb">V (s / es)</td><td>He <strong>plays</strong> football in the afternoon. (Anh ấy thường chơi bóng đá vào buổi chiều.)<br>My classmate <strong>studies</strong> English in the evening. (Bạn cùng lớp của tôi học tiếng Anh vào buổi tối.)</td></tr>
        </tbody>
      </table>
    </div>

    <h4 class="lc-h4">2.2. Quy tắc thêm -s / -es</h4>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Quy tắc</th><th>Ví dụ</th></tr></thead>
        <tbody>
          <tr><td>Hầu hết các động từ: thêm <strong>-s</strong> vào cuối</td><td>He <strong>likes</strong> candy. (Anh ấy thích kẹo.)</td></tr>
          <tr><td>Kết thúc bằng <strong>-ss, -ch, -sh, -x</strong>: thêm <strong>-es</strong></td><td>He <strong>watches</strong> TV at 7.00 in the evening. (Cậu xem TV vào lúc 7h tối.)</td></tr>
          <tr><td>Động từ bất quy tắc: <strong>go, do, have</strong></td><td>go → <strong>goes</strong> | do → <strong>does</strong> | have → <strong>has</strong><br><em>He <strong>goes</strong> to school by bike.</em> (Anh ấy đi tới trường bằng xe đạp.)</td></tr>
          <tr><td>Kết thúc bằng <strong>phụ âm + y</strong>: đổi <strong>y → i</strong> rồi thêm <strong>-es</strong></td><td>study → <strong>studies</strong><br><em>He <strong>studies</strong> at home.</em> (Anh ấy học ở nhà.)</td></tr>
          <tr><td>Kết thúc bằng <strong>nguyên âm + y</strong>: giữ nguyên <strong>y</strong> + <strong>-s</strong></td><td>play → <strong>plays</strong><br><em>He <strong>plays</strong> chess with his friends.</em> (Anh ấy chơi cờ với bạn mình.)</td></tr>
        </tbody>
      </table>
    </div>

    <!-- Inline Quiz -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item">
        <summary>1. They _____ to school by bus. (A. goes | B. go)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. go</span><br>"They" là chủ ngữ số nhiều → động từ giữ nguyên.</div>
      </details>
      <details class="lc-quiz-item">
        <summary>2. Trang _____ playing the guitar. (A. likes | B. like)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. likes</span><br>"Trang" là tên riêng (ngôi thứ 3 số ít) → thêm -s.</div>
      </details>
      <details class="lc-quiz-item">
        <summary>3. Her cousins _____ in Da Nang. (A. live | B. lives)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. live</span><br>"Her cousins" là danh từ số nhiều → động từ giữ nguyên.</div>
      </details>
      <details class="lc-quiz-item">
        <summary>4. He _____ two brothers. (A. has | B. have)</summary>
        <div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. has</span><br>"He" (số ít) → "have" đổi thành "has".</div>
      </details>
    </div>

    <!-- Practice -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. We _____ to school. (A. walks | B. walk)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. walk</span><br>"We" số nhiều → giữ nguyên động từ.</div></details>
      <details class="lc-quiz-item"><summary>2. Hung _____ in Ha Noi. (A. lives | B. live)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. lives</span><br>"Hung" tên riêng số ít → thêm -s.</div></details>
      <details class="lc-quiz-item"><summary>3. Tom _____ to the supermarket by bike. (A. go | B. goes)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. goes</span><br>"Tom" số ít → go thành goes.</div></details>
      <details class="lc-quiz-item"><summary>4. My sister _____ at university. (A. study | B. studies)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. studies</span><br>"My sister" số ít, tận cùng phụ âm + y → đổi thành studies.</div></details>
      <details class="lc-quiz-item"><summary>5. I _____ dancing. (A. likes | B. like)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. like</span><br>Chủ ngữ "I" → động từ giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>6. He _____ his mother wash the dishes. (A. help | B. helps)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. helps</span><br>"He" số ít → thêm -s.</div></details>
      <details class="lc-quiz-item"><summary>7. We _____ coffee at work. (A. drink | B. drinks)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. drink</span><br>"We" số nhiều → giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>8. My grandmother _____ a big dog. (A. has | B. have)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. has</span><br>"My grandmother" số ít → have thành has.</div></details>
      <details class="lc-quiz-item"><summary>9. Jane _____ homework after lunchtime. (A. does | B. do)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. does</span><br>"Jane" tên riêng số ít → do thành does.</div></details>
      <details class="lc-quiz-item"><summary>10. They _____ to play the guitar. (A. learn | B. learns)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. learn</span><br>"They" số nhiều → giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>11. My brother _____ at noon. (A. eats | B. eat)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. eats</span><br>"My brother" số ít → thêm -s.</div></details>
      <details class="lc-quiz-item"><summary>12. Her sister _____ singing. (A. enjoys | B. enjoy)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. enjoys</span><br>"Her sister" số ít; nguyên âm + y → giữ nguyên y + s.</div></details>
      <details class="lc-quiz-item"><summary>13. Tuan _____ to work by bus. (A. travel | B. travels)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. travels</span><br>"Tuan" tên riêng số ít → thêm -s.</div></details>
      <details class="lc-quiz-item"><summary>14. Our son _____ his bike to school. (A. rides | B. ride)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. rides</span><br>"Our son" số ít → thêm -s.</div></details>
      <details class="lc-quiz-item"><summary>15. My daughter _____ badminton with her friends in the afternoon. (A. plays | B. play)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. plays</span><br>"My daughter" số ít; nguyên âm + y → giữ nguyên y + s.</div></details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card green">
        <h4>${_I.check} Giữ nguyên (V)</h4>
        <p>Chủ ngữ: <strong>I / You / We / They / Số nhiều</strong></p>
        <p>Ví dụ: They <strong>go</strong>, We <strong>study</strong></p>
      </div>
      <div class="lc-summary-card blue">
        <h4>${_I.info} Thêm -s / -es</h4>
        <p>Chủ ngữ: <strong>He / She / It / Tên riêng / Số ít</strong></p>
        <p>• ss, ch, sh, x → <strong>+es</strong></p>
        <p>• Phụ âm + y → <strong>-ies</strong> | go/do/have → <strong>goes/does/has</strong></p>
      </div>
    </div>
  </div>
</div>
`,

// ─────────────────────────────────────────────────
// DAY 6: Action Verbs — Negative Statements
// ─────────────────────────────────────────────────
6: `
<div class="lc">

  <!-- SECTION A: VOCABULARY & PRONUNCIATION -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">1. Common Verbs (Một số động từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">work</span><span class="lc-vi">làm việc</span><span class="lc-ipa">/wɜːk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">swim</span><span class="lc-vi">bơi lội</span><span class="lc-ipa">/swɪm/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">drive</span><span class="lc-vi">lái xe</span><span class="lc-ipa">/draɪv/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">share</span><span class="lc-vi">dùng chung, ở chung</span><span class="lc-ipa">/ʃeə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">phone</span><span class="lc-vi">gọi điện</span><span class="lc-ipa">/fəʊn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">get up</span><span class="lc-vi">thức dậy</span><span class="lc-ipa">/ɡet ʌp/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">teach</span><span class="lc-vi">dạy học</span><span class="lc-ipa">/tiːtʃ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">jog</span><span class="lc-vi">chạy bộ</span><span class="lc-ipa">/dʒɒɡ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">buy</span><span class="lc-vi">mua</span><span class="lc-ipa">/baɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">water</span><span class="lc-vi">tưới nước</span><span class="lc-ipa">/ˈwɔːtə(r)/</span></div>
    </div>

    <h3 class="lc-h3">2. Common Nouns (Một số danh từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">meat</span><span class="lc-vi">thịt</span><span class="lc-ipa">/miːt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">plant</span><span class="lc-vi">cây trồng</span><span class="lc-ipa">/plɑːnt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">weekend</span><span class="lc-vi">cuối tuần</span><span class="lc-ipa">/ˌwiːkˈend/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">flat</span><span class="lc-vi">căn hộ</span><span class="lc-ipa">/flæt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">café</span><span class="lc-vi">quán cà phê</span><span class="lc-ipa">/ˈkæfeɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">free time</span><span class="lc-vi">thời gian rảnh</span><span class="lc-ipa">/friː taɪm/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">ice cream</span><span class="lc-vi">kem</span><span class="lc-ipa">/ˈaɪs kriːm/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">gym</span><span class="lc-vi">phòng tập thể hình</span><span class="lc-ipa">/dʒɪm/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">food</span><span class="lc-vi">đồ ăn</span><span class="lc-ipa">/fuːd/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">hospital</span><span class="lc-vi">bệnh viện</span><span class="lc-ipa">/ˈhɒspɪtl/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <h3 class="lc-h3">Cách chia động từ thường ở hiện tại thể phủ định</h3>
    <div class="lc-table-wrap">
      <table class="lc-table lc-table-grammar">
        <thead><tr><th>Chủ ngữ</th><th>Cấu trúc phủ định (V = Verb)</th><th>Viết tắt</th></tr></thead>
        <tbody>
          <tr><td><strong>I / You / We / They / Chủ ngữ số nhiều</strong></td><td class="lc-neg">do not + V (giữ nguyên)</td><td><strong>don't + V</strong></td></tr>
          <tr><td><strong>She / He / It / Tên riêng / Chủ ngữ số ít</strong></td><td class="lc-neg">does not + V (giữ nguyên)</td><td><strong>doesn't + V</strong></td></tr>
        </tbody>
      </table>
    </div>

    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.warn}</div>
      <div class="lc-tip-text">
        <strong>Lưu ý:</strong><br>
        • Có thể viết tắt: <code>do not</code> → <strong>don't</strong> và <code>does not</code> → <strong>doesn't</strong>.<br>
        • Khi đã có trợ động từ <strong>do not / does not</strong> (hoặc <strong>don't / doesn't</strong>), động từ chính theo sau <strong>LUÔN GIỮ NGUYÊN</strong> (không thêm -s/-es, <em>has</em> phải đổi về <em>have</em>).
      </div>
    </div>

    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">I <strong>don't eat</strong> meat.</span><span class="lc-ex-vi">Tôi không ăn thịt.</span></div>
      <div class="lc-example"><span class="lc-ex-en">He <strong>doesn't work</strong> at the weekend.</span><span class="lc-ex-vi">Anh ấy không làm việc vào ngày cuối tuần.</span></div>
    </div>

    <!-- Inline Quiz -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. Luke _____ live with his parents. (A. doesn't | B. don't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. doesn't</span><br>"Luke" là tên riêng số ít → dùng "doesn't".</div></details>
      <details class="lc-quiz-item"><summary>2. I _____ like swimming. (A. does not | B. do not)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. do not</span><br>Chủ ngữ "I" → dùng "do not".</div></details>
      <details class="lc-quiz-item"><summary>3. His grandfather _____ in his flat. (A. doesn't live | B. doesn't lives)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. doesn't live</span><br>Sau "doesn't", động từ "live" giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>4. They _____ to school by train. (A. doesn't go | B. don't go)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. don't go</span><br>"They" số nhiều → dùng "don't go".</div></details>
    </div>

    <!-- Practice 1 -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Bài tập 1: Chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. John _____ like swimming. (A. doesn't | B. don't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. doesn't</span><br>"John" số ít → doesn't.</div></details>
      <details class="lc-quiz-item"><summary>2. They _____ drive to work. (A. don't | B. doesn't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. don't</span><br>"They" số nhiều → don't.</div></details>
      <details class="lc-quiz-item"><summary>3. My son _____ get up at 6.30. (A. doesn't | B. don't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. doesn't</span><br>"My son" số ít → doesn't.</div></details>
      <details class="lc-quiz-item"><summary>4. Linda _____ teach English. (A. don't | B. doesn't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. doesn't</span><br>"Linda" tên riêng số ít → doesn't.</div></details>
      <details class="lc-quiz-item"><summary>5. He _____ the flat with his brother. (A. don't share | B. doesn't share)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. doesn't share</span><br>"He" số ít → doesn't share.</div></details>
      <details class="lc-quiz-item"><summary>6. They _____ in the morning. (A. don't jog | B. doesn't jog)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. don't jog</span><br>"They" số nhiều → don't jog.</div></details>
      <details class="lc-quiz-item"><summary>7. His daughter _____ at that café. (A. doesn't work | B. doesn't works)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. doesn't work</span><br>Sau doesn't, động từ "work" giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>8. My father _____ these plants. (A. doesn't waters | B. doesn't water)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. doesn't water</span><br>Sau doesn't, động từ "water" giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>9. His cousin _____ free time. (A. doesn't has | B. doesn't have)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. doesn't have</span><br>Sau doesn't, "has" chuyển về nguyên thể "have".</div></details>
      <details class="lc-quiz-item"><summary>10. We _____ at the weekend. (A. don't work | B. doesn't work)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. don't work</span><br>"We" số nhiều → don't work.</div></details>
    </div>

    <!-- Practice 2 -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.quiz} PRACTICE — Bài tập 2: Chuyển sang thể phủ định (viết tắt)</div>
      <p style="font-size:13px;color:var(--txt-sub);margin-bottom:10px"><em>Mẫu: I play tennis. → I don't play tennis.</em></p>
      <details class="lc-quiz-item"><summary>11. My mother buys food at the supermarket.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">My mother doesn't buy food at the supermarket.</span><br>"My mother" số ít → doesn't + buy (nguyên thể).</div></details>
      <details class="lc-quiz-item"><summary>12. They work at this hospital.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">They don't work at this hospital.</span><br>"They" số nhiều → don't + work.</div></details>
      <details class="lc-quiz-item"><summary>13. Trung likes ice cream.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Trung doesn't like ice cream.</span><br>"Trung" tên riêng → doesn't + like (nguyên thể).</div></details>
      <details class="lc-quiz-item"><summary>14. I go to the gym.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">I don't go to the gym.</span><br>"I" → don't + go.</div></details>
      <details class="lc-quiz-item"><summary>15. My grandfather eats meat.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">My grandfather doesn't eat meat.</span><br>"My grandfather" số ít → doesn't + eat (nguyên thể).</div></details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card red">
        <h4>${_I.x} don't + V</h4>
        <p>I / You / We / They / Số nhiều</p>
        <p>Ví dụ: They <strong>don't jog</strong>.</p>
      </div>
      <div class="lc-summary-card blue">
        <h4>${_I.x} doesn't + V</h4>
        <p>He / She / It / Tên riêng / Số ít</p>
        <p>Ví dụ: He <strong>doesn't have</strong> free time.</p>
      </div>
    </div>
  </div>
</div>
`,

// ─────────────────────────────────────────────────
// DAY 7: Action Verbs — Interrogative Statements
// ─────────────────────────────────────────────────
7: `
<div class="lc">

  <!-- SECTION A: VOCABULARY & PRONUNCIATION -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">1. Common Verbs (Một số động từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">rain</span><span class="lc-vi">mưa</span><span class="lc-ipa">/reɪn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">snow</span><span class="lc-vi">rơi tuyết / tuyết rơi</span><span class="lc-ipa">/snəʊ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">wear</span><span class="lc-vi">mặc, đội</span><span class="lc-ipa">/weə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">finish</span><span class="lc-vi">hoàn thành</span><span class="lc-ipa">/ˈfɪnɪʃ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">sleep</span><span class="lc-vi">ngủ</span><span class="lc-ipa">/sliːp/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">understand</span><span class="lc-vi">hiểu</span><span class="lc-ipa">/ˌʌndəˈstænd/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">rent</span><span class="lc-vi">thuê</span><span class="lc-ipa">/rent/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">clean</span><span class="lc-vi">lau dọn / dọn dẹp</span><span class="lc-ipa">/kliːn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">feed</span><span class="lc-vi">cho ăn</span><span class="lc-ipa">/fiːd/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">want</span><span class="lc-vi">muốn</span><span class="lc-ipa">/wɒnt/</span></div>
    </div>

    <h3 class="lc-h3">2. Common Nouns (Một số danh từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">bank</span><span class="lc-vi">ngân hàng</span><span class="lc-ipa">/bæŋk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">fruit</span><span class="lc-vi">quả</span><span class="lc-ipa">/fruːt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">vegetable</span><span class="lc-vi">rau củ</span><span class="lc-ipa">/ˈvedʒtəbl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">tea</span><span class="lc-vi">trà</span><span class="lc-ipa">/tiː/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">cinema</span><span class="lc-vi">rạp chiếu phim</span><span class="lc-ipa">/ˈsɪnəmə/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">question</span><span class="lc-vi">câu hỏi</span><span class="lc-ipa">/ˈkwestʃən/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">pie</span><span class="lc-vi">bánh</span><span class="lc-ipa">/paɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">toy</span><span class="lc-vi">đồ chơi</span><span class="lc-ipa">/tɔɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">violin</span><span class="lc-vi">vi-ô-lông</span><span class="lc-ipa">/ˌvaɪəˈlɪn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">window</span><span class="lc-vi">cửa sổ</span><span class="lc-ipa">/ˈwɪndəʊ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">summer</span><span class="lc-vi">mùa hè</span><span class="lc-ipa">/ˈsʌmə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">winter</span><span class="lc-vi">mùa đông</span><span class="lc-ipa">/ˈwɪntə(r)/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <h3 class="lc-h3">1. Cấu trúc chung thể nghi vấn động từ thường</h3>
    <div class="lc-table-wrap">
      <table class="lc-table lc-table-grammar">
        <thead><tr><th>Trợ động từ</th><th>Chủ ngữ</th><th>Động từ (V = Verb)</th></tr></thead>
        <tbody>
          <tr><td class="lc-verb">Do</td><td><strong>I / you / we / they / chủ ngữ số nhiều</strong></td><td><strong>V (giữ nguyên)?</strong></td></tr>
          <tr><td class="lc-verb">Does</td><td><strong>she / he / it / tên riêng / chủ ngữ số ít</strong></td><td><strong>V (giữ nguyên)?</strong></td></tr>
        </tbody>
      </table>
    </div>
    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.tip}</div>
      <div class="lc-tip-text">
        • Trong thể nghi vấn, ta đảo trợ động từ <strong>do / does</strong> lên trước chủ ngữ.<br>
        • Khi đã có trợ động từ <strong>do / does</strong>, động từ phía sau <strong>giữ nguyên</strong>.
      </div>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en"><strong>Do</strong> they <strong>work</strong> at this bank?</span><span class="lc-ex-vi">Họ làm việc ở ngân hàng này à?</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>Does</strong> he <strong>like</strong> cooking?</span><span class="lc-ex-vi">Anh ấy thích nấu ăn phải không?</span></div>
    </div>

    <h3 class="lc-h3">2. Cách trả lời</h3>
    <p style="font-size:13.5px;color:var(--txt-sub);margin:4px 0 10px;">Ta có 2 cách trả lời cho câu hỏi nghi vấn với động từ thường ở hiện tại.</p>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Đồng ý (Yes ${_I.check})</th><th>Phủ định (No ${_I.x})</th></tr></thead>
        <tbody>
          <tr><td>Yes, I / you / we / they <strong>do</strong>.</td><td>No, I / you / we / they <strong>don't</strong>.</td></tr>
          <tr><td>Yes, she / he / it <strong>does</strong>.</td><td>No, she / he / it <strong>doesn't</strong>.</td></tr>
        </tbody>
      </table>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">Do they watch TV? — Yes, they <strong>do</strong>.</span><span class="lc-ex-vi">Họ xem TV à? – Đúng vậy.</span></div>
      <div class="lc-example"><span class="lc-ex-en">Does it rain in the winter? — No, it <strong>doesn't</strong>.</span><span class="lc-ex-vi">Trời có mưa vào mùa đông không? – Không.</span></div>
    </div>

    <!-- Quiz -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. _____ he live with his parents? (A. Do | B. Does)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Does</span><br>Chủ ngữ "he" → dùng "Does".</div></details>
      <details class="lc-quiz-item"><summary>2. _____ they work at the weekend? (A. Does | B. Do)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Do</span><br>Chủ ngữ "they" → dùng "Do".</div></details>
      <details class="lc-quiz-item"><summary>3. Do you phone your father? – No, I _____. (A. don't | B. do)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. don't</span><br>Trả lời phủ định "No, I..." → dùng "don't".</div></details>
      <details class="lc-quiz-item"><summary>4. Does he play football with his friends? – Yes, he _____. (A. doesn't | B. does)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. does</span><br>Trả lời khẳng định "Yes, he..." → dùng "does".</div></details>
    </div>

    <!-- Practice 1 -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Bài tập 1: Chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. Does David _____ this shirt? (A. wear | B. wears)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. wear</span><br>Đã có "Does" nên động từ "wear" giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>2. _____ you sleep at 9.30? (A. Does | B. Do)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Do</span><br>Chủ ngữ "you" → dùng "Do".</div></details>
      <details class="lc-quiz-item"><summary>3. Does it _____ in the summer? – No, it doesn't. (A. snow | B. snows)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. snow</span><br>Đã có "Does" nên động từ "snow" giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>4. Does your maths class _____ at 5.00? – Yes, it does. (A. finish | B. finishes)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. finish</span><br>Đã có "Does" nên động từ "finish" giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>5. _____ you understand the question? – No, I don't. (A. Does | B. Do)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Do</span><br>Chủ ngữ "you" → dùng "Do".</div></details>
      <details class="lc-quiz-item"><summary>6. _____ he share the flat with his cousins? – Yes, he does. (A. Do | B. Does)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Does</span><br>Chủ ngữ "he" → dùng "Does".</div></details>
      <details class="lc-quiz-item"><summary>7. Do you feed the cats? – No, I _____. (A. do | B. don't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. don't</span><br>Phủ định "No, I..." → don't.</div></details>
      <details class="lc-quiz-item"><summary>8. Does the baby play with his toys? – Yes, he _____. (A. does | B. doesn't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. does</span><br>Khẳng định "Yes, he..." → does.</div></details>
      <details class="lc-quiz-item"><summary>9. Does your grandmother _____ tea? (A. drink | B. drinks)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. drink</span><br>Đã có "Does" nên động từ "drink" giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>10. _____ they go to the cinema? (A. Does | B. Do)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Do</span><br>Chủ ngữ "they" → dùng "Do".</div></details>
    </div>

    <!-- Practice 2 -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.quiz} PRACTICE — Bài tập 2: Chuyển sang thể nghi vấn</div>
      <p style="font-size:13px;color:var(--txt-sub);margin-bottom:10px"><em>Mẫu: He eats meat. → Does he eat meat?</em></p>
      <details class="lc-quiz-item"><summary>11. His father cleans the window.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Does his father clean the window?</span><br>"His father" số ít → Does + clean (nguyên thể).</div></details>
      <details class="lc-quiz-item"><summary>12. They rent a flat.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Do they rent a flat?</span><br>"They" số nhiều → Do + rent (nguyên thể).</div></details>
      <details class="lc-quiz-item"><summary>13. She wants an apple pie.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Does she want an apple pie?</span><br>"She" số ít → Does + want (nguyên thể).</div></details>
      <details class="lc-quiz-item"><summary>14. It rains in the summer.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Does it rain in the summer?</span><br>"It" số ít → Does + rain (nguyên thể).</div></details>
      <details class="lc-quiz-item"><summary>15. Nam likes eating fruits.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Does Nam like eating fruits?</span><br>"Nam" tên riêng → Does + like (nguyên thể).</div></details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card blue">
        <h4>${_I.help} Công thức hỏi</h4>
        <p>• <strong>Do</strong> + I/you/we/they + V?</p>
        <p>• <strong>Does</strong> + she/he/it + V?</p>
      </div>
      <div class="lc-summary-card green">
        <h4>${_I.info} Trả lời ngắn</h4>
        <p>• Yes, S + <strong>do / does</strong>.</p>
        <p>• No, S + <strong>don't / doesn't</strong>.</p>
      </div>
    </div>
  </div>
</div>
`,

// ─────────────────────────────────────────────────
// DAY 8: The Present Simple Tense
// ─────────────────────────────────────────────────
8: `
<div class="lc">

  <!-- SECTION A: VOCABULARY & PRONUNCIATION -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">1. Common Verbs (Một số động từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">rise</span><span class="lc-vi">mọc</span><span class="lc-ipa">/raɪz/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">set</span><span class="lc-vi">lặn</span><span class="lc-ipa">/set/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">leave</span><span class="lc-vi">rời / rời đi</span><span class="lc-ipa">/liːv/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">start</span><span class="lc-vi">bắt đầu</span><span class="lc-ipa">/stɑːt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">boil</span><span class="lc-vi">sôi</span><span class="lc-ipa">/bɔɪl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">see</span><span class="lc-vi">ghé thăm</span><span class="lc-ipa">/siː/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">hate</span><span class="lc-vi">ghét</span><span class="lc-ipa">/heɪt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">have</span><span class="lc-vi">ăn sáng / trưa / tối</span><span class="lc-ipa">/hæv/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">tidy</span><span class="lc-vi">dọn dẹp</span><span class="lc-ipa">/ˈtaɪdi/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">meet</span><span class="lc-vi">gặp gỡ</span><span class="lc-ipa">/miːt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">cycle</span><span class="lc-vi">đạp xe</span><span class="lc-ipa">/ˈsaɪkl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">run</span><span class="lc-vi">chạy</span><span class="lc-ipa">/rʌn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">turn</span><span class="lc-vi">biến thành</span><span class="lc-ipa">/tɜːn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">cry</span><span class="lc-vi">khóc</span><span class="lc-ipa">/kraɪ/</span></div>
    </div>

    <h3 class="lc-h3">2. Common Nouns (Một số danh từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">Sun</span><span class="lc-vi">mặt trời</span><span class="lc-ipa">/sʌn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">world</span><span class="lc-vi">thế giới</span><span class="lc-ipa">/wɜːld/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">East</span><span class="lc-vi">phía Đông</span><span class="lc-ipa">/iːst/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">West</span><span class="lc-vi">phía Tây</span><span class="lc-ipa">/west/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">spring</span><span class="lc-vi">mùa xuân</span><span class="lc-ipa">/sprɪŋ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">autumn / fall</span><span class="lc-vi">mùa thu</span><span class="lc-ipa">/ˈɔːtəm/ · /fɔːl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">people</span><span class="lc-vi">mọi người</span><span class="lc-ipa">/ˈpiːpl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">park</span><span class="lc-vi">công viên</span><span class="lc-ipa">/pɑːk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">student</span><span class="lc-vi">học sinh, sinh viên</span><span class="lc-ipa">/ˈstjuːdnt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">water</span><span class="lc-vi">nước</span><span class="lc-ipa">/ˈwɔːtə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">brother-in-law</span><span class="lc-vi">anh / em rể</span><span class="lc-ipa">/ˈbrʌðər ɪn lɔː/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">sister-in-law</span><span class="lc-vi">chị / em dâu</span><span class="lc-ipa">/ˈsɪstər ɪn lɔː/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">breakfast</span><span class="lc-vi">bữa sáng</span><span class="lc-ipa">/ˈbrekfəst/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">dinner</span><span class="lc-vi">bữa tối</span><span class="lc-ipa">/ˈdɪnə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">bedroom</span><span class="lc-vi">phòng ngủ</span><span class="lc-ipa">/ˈbedruːm/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">cartoon</span><span class="lc-vi">hoạt hình</span><span class="lc-ipa">/kɑːˈtuːn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">novel</span><span class="lc-vi">tiểu thuyết</span><span class="lc-ipa">/ˈnɒvl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">tree</span><span class="lc-vi">cây cối</span><span class="lc-ipa">/triː/</span></div>
    </div>

    <h3 class="lc-h3">3. Common Adjectives (Một số tính từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">hot</span><span class="lc-vi">nóng</span><span class="lc-ipa">/hɒt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">active</span><span class="lc-vi">năng động</span><span class="lc-ipa">/ˈæktɪv/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">cute</span><span class="lc-vi">đáng yêu</span><span class="lc-ipa">/kjuːt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">clean</span><span class="lc-vi">sạch sẽ</span><span class="lc-ipa">/kliːn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">tidy</span><span class="lc-vi">gọn gàng</span><span class="lc-ipa">/ˈtaɪdi/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">neat</span><span class="lc-vi">ngăn nắp</span><span class="lc-ipa">/niːt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">yellow</span><span class="lc-vi">màu vàng</span><span class="lc-ipa">/ˈjeləʊ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">careful</span><span class="lc-vi">cẩn thận</span><span class="lc-ipa">/ˈkeəfl/</span></div>
    </div>

    <h3 class="lc-h3">4. Adverbs of Frequency (Trạng từ chỉ tần suất)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">always</span><span class="lc-vi">luôn luôn</span><span class="lc-ipa">/ˈɔːlweɪz/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">usually</span><span class="lc-vi">thường thường</span><span class="lc-ipa">/ˈjuːʒuəli/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">often</span><span class="lc-vi">thường</span><span class="lc-ipa">/ˈɒfn/, /ˈɒftən/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">sometimes</span><span class="lc-vi">thỉnh thoảng</span><span class="lc-ipa">/ˈsʌmtaɪmz/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">hardly</span><span class="lc-vi">hiếm khi</span><span class="lc-ipa">/ˈhɑːdli/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">never</span><span class="lc-vi">không bao giờ</span><span class="lc-ipa">/ˈnevə(r)/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <h3 class="lc-h3">1. Cách dùng thì hiện tại đơn (Uses)</h3>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Cách dùng</th><th>Ví dụ</th></tr></thead>
        <tbody>
          <tr><td>Diễn tả hành động lặp đi lặp lại thành thói quen ở hiện tại</td><td><strong>I play</strong> football every weekend. (Cuối tuần nào tôi cũng chơi bóng đá.)</td></tr>
          <tr><td>Diễn tả sự việc đúng ở hiện tại</td><td><strong>I am</strong> 24 years old. (Tôi 24 tuổi.)</td></tr>
          <tr><td>Diễn tả sở thích ở hiện tại</td><td><strong>He likes</strong> watching TV. (Anh ấy thích xem TV.)</td></tr>
          <tr><td>Diễn tả chân lý, sự thật hiển nhiên</td><td><strong>The Sun rises</strong> in the East. (Mặt trời mọc ở đằng Đông.)</td></tr>
          <tr><td>Diễn tả lịch trình ấn định</td><td><strong>The bus leaves</strong> at 5.30. (Xe buýt rời lúc 5.30.)</td></tr>
        </tbody>
      </table>
    </div>

    <h3 class="lc-h3">2. Dấu hiệu nhận biết thì hiện tại đơn (Signals)</h3>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">
        <strong>2.1. Trạng ngữ chỉ thời gian:</strong> <code>every day</code> (mỗi ngày), <code>every week</code> (mỗi tuần), <code>every month</code> (mỗi tháng), <code>every year</code> (mỗi năm), <code>once a week</code> (một tuần một lần), <code>twice a month</code> (hai lần một tháng).<br>
        <strong>2.2. Trạng từ chỉ tần suất:</strong> <code>always</code> (luôn luôn), <code>usually</code> (thường thường), <code>often</code> (thường), <code>sometimes</code> (thỉnh thoảng), <code>hardly</code> (hiếm khi), <code>never</code> (không bao giờ).
      </div>
    </div>
    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.tip}</div>
      <div class="lc-tip-text">
        <strong>Vị trí trạng từ chỉ tần suất:</strong> Đứng <strong>TRƯỚC động từ thường</strong> và <strong>SAU động từ to be</strong>.<br>
        • <em>I <strong>never watch</strong> cartoon.</em> (Tôi không bao giờ xem phim hoạt hình.)<br>
        • <em>He <strong>is always</strong> late.</em> (Anh ấy lúc nào cũng đến muộn.)
      </div>
    </div>

    <h3 class="lc-h3">3. Tổng hợp công thức thì hiện tại đơn</h3>
    <div class="lc-table-wrap">
      <table class="lc-table lc-table-grammar">
        <thead><tr><th>Thể</th><th>Động từ To Be</th><th>Động từ Thường</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>Khẳng định (+)</strong></td>
            <td>I <strong>am</strong> | You/We/They <strong>are</strong> | She/He/It <strong>is</strong></td>
            <td>I/You/We/They + <strong>V (giữ nguyên)</strong><br>She/He/It + <strong>V(s/es)</strong></td>
          </tr>
          <tr>
            <td><strong>Phủ định (−)</strong></td>
            <td>I <strong>am not</strong> | You/We/They <strong>are not (aren't)</strong> | She/He/It <strong>is not (isn't)</strong></td>
            <td>I/You/We/They + <strong>do not (don't) + V (giữ nguyên)</strong><br>She/He/It + <strong>does not (doesn't) + V (giữ nguyên)</strong></td>
          </tr>
          <tr>
            <td><strong>Nghi vấn (?)</strong></td>
            <td><strong>Am</strong> I? | <strong>Are</strong> you/we/they? | <strong>Is</strong> she/he/it?</td>
            <td><strong>Do</strong> I/you/we/they + V (giữ nguyên)?<br><strong>Does</strong> she/he/it + V (giữ nguyên)?</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Quiz -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. I usually _____ up at 6.00. (A. gets | B. get)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. get</span><br>Chủ ngữ "I" → động từ giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>2. _____ he often work at the weekend? (A. Does | B. Do)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. Does</span><br>Chủ ngữ "he" → trợ động từ "Does".</div></details>
      <details class="lc-quiz-item"><summary>3. My son _____ like ice cream. (A. doesn't | B. don't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. doesn't</span><br>"My son" số ít → dùng "doesn't".</div></details>
      <details class="lc-quiz-item"><summary>4. Our children _____ active. (A. is | B. are)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. are</span><br>"Our children" là số nhiều → dùng "are".</div></details>
    </div>

    <!-- Practice -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. Water _____ at 100°C. (A. boil | B. boils)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. boils</span><br>"Water" không đếm được (số ít), sự thật hiển nhiên → boils.</div></details>
      <details class="lc-quiz-item"><summary>2. _____ your baby cry at night? (A. Does | B. Do)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. Does</span><br>"your baby" số ít → Does.</div></details>
      <details class="lc-quiz-item"><summary>3. They never _____ to work. (A. cycles | B. cycle)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. cycle</span><br>"They" số nhiều → động từ giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>4. Her cats _____ cute. (A. is | B. are)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. are</span><br>"Her cats" số nhiều → are.</div></details>
      <details class="lc-quiz-item"><summary>5. It _____ hot in summer. (A. am | B. is)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is</span><br>"It" số ít → is.</div></details>
      <details class="lc-quiz-item"><summary>6. He _____ a university student. (A. isn't | B. aren't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. isn't</span><br>"He" số ít → isn't.</div></details>
      <details class="lc-quiz-item"><summary>7. We usually _____ dinner at 7.00. (A. has | B. have)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. have</span><br>"We" số nhiều → have.</div></details>
      <details class="lc-quiz-item"><summary>8. The train _____ at 4.30. (A. leaves | B. leave)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. leaves</span><br>"The train" số ít, lịch trình → leaves.</div></details>
      <details class="lc-quiz-item"><summary>9. The Sun _____ in the West. (A. sets | B. set)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. sets</span><br>"The Sun" số ít, chân lý → sets.</div></details>
      <details class="lc-quiz-item"><summary>10. My son sometimes _____ his bedroom. (A. tidy | B. tidies)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. tidies</span><br>"My son" số ít, phụ âm + y → tidies.</div></details>
      <details class="lc-quiz-item"><summary>11. Our children often _____ around the park. (A. runs | B. run)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. run</span><br>"Our children" số nhiều → run.</div></details>
      <details class="lc-quiz-item"><summary>12. My brother-in-law doesn't _____ at a bank. (A. work | B. works)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. work</span><br>Sau "doesn't", động từ giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>13. I _____ my grandmother twice a month. (A. see | B. sees)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. see</span><br>Chủ ngữ "I" → see.</div></details>
      <details class="lc-quiz-item"><summary>14. Her bedroom _____ always tidy. (A. is | B. are)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is</span><br>"Her bedroom" số ít → is.</div></details>
      <details class="lc-quiz-item"><summary>15. _____ trees usually turn yellow in the autumn? (A. Do | B. Does)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. Do</span><br>"trees" số nhiều → Do.</div></details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card blue">
        <h4>${_I.info} Cách dùng</h4>
        <p>• Thói quen, lặp lại</p>
        <p>• Chân lý, sự thật hiển nhiên</p>
        <p>• Lịch trình cố định</p>
      </div>
      <div class="lc-summary-card green">
        <h4>${_I.search} Dấu hiệu & Vị trí</h4>
        <p>• every day, once/twice a...</p>
        <p>• always, usually, often, sometimes, hardly, never</p>
        <p>• <strong>Trước V thường / Sau to be</strong></p>
      </div>
    </div>
  </div>
</div>
`,

// ─────────────────────────────────────────────────
// DAY 9: Parts of Speech Overview
// ─────────────────────────────────────────────────
9: `
<div class="lc">

  <!-- SECTION A: VOCABULARY & PRONUNCIATION -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">1. Common Nouns (Một số danh từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">flower</span><span class="lc-vi">hoa</span><span class="lc-ipa">/ˈflaʊə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">girl</span><span class="lc-vi">cô gái</span><span class="lc-ipa">/ɡɜːl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">teacher</span><span class="lc-vi">giáo viên</span><span class="lc-ipa">/ˈtiːtʃə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">actor</span><span class="lc-vi">diễn viên</span><span class="lc-ipa">/ˈæktə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">visitor</span><span class="lc-vi">du khách</span><span class="lc-ipa">/ˈvɪzɪtə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">nation</span><span class="lc-vi">quốc gia</span><span class="lc-ipa">/ˈneɪʃn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">vision</span><span class="lc-vi">tầm nhìn</span><span class="lc-ipa">/ˈvɪʒn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">moment</span><span class="lc-vi">khoảnh khắc</span><span class="lc-ipa">/ˈməʊmənt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">appointment</span><span class="lc-vi">cuộc hẹn</span><span class="lc-ipa">/əˈpɔɪntmənt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">boy</span><span class="lc-vi">chàng trai</span><span class="lc-ipa">/bɔɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">science</span><span class="lc-vi">khoa học</span><span class="lc-ipa">/ˈsaɪəns/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">distance</span><span class="lc-vi">khoảng cách</span><span class="lc-ipa">/ˈdɪstəns/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">happiness</span><span class="lc-vi">niềm vui</span><span class="lc-ipa">/ˈhæpinəs/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">city</span><span class="lc-vi">thành phố</span><span class="lc-ipa">/ˈsɪti/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">quality</span><span class="lc-vi">chất lượng</span><span class="lc-ipa">/ˈkwɒləti/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">safety</span><span class="lc-vi">sự an toàn</span><span class="lc-ipa">/ˈseɪfti/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">artist</span><span class="lc-vi">nghệ sĩ</span><span class="lc-ipa">/ˈɑːtɪst/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">scientist</span><span class="lc-vi">nhà khoa học</span><span class="lc-ipa">/ˈsaɪəntɪst/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">friendship</span><span class="lc-vi">tình bạn</span><span class="lc-ipa">/ˈfrendʃɪp/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">weather</span><span class="lc-vi">thời tiết</span><span class="lc-ipa">/ˈweðə(r)/</span></div>
    </div>

    <h3 class="lc-h3">2. Common Adjectives (Một số tính từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">nice</span><span class="lc-vi">tốt, đẹp</span><span class="lc-ipa">/naɪs/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">good</span><span class="lc-vi">tốt, khoẻ</span><span class="lc-ipa">/ɡʊd/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">great</span><span class="lc-vi">tuyệt vời</span><span class="lc-ipa">/ɡreɪt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">happy</span><span class="lc-vi">vui vẻ</span><span class="lc-ipa">/ˈhæpi/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">angry</span><span class="lc-vi">tức giận</span><span class="lc-ipa">/ˈæŋɡri/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">easy</span><span class="lc-vi">dễ dàng</span><span class="lc-ipa">/ˈiːzi/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">beautiful</span><span class="lc-vi">đẹp</span><span class="lc-ipa">/ˈbjuːtɪfl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">careful</span><span class="lc-vi">cẩn thận</span><span class="lc-ipa">/ˈkeəfl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">suitable</span><span class="lc-vi">phù hợp</span><span class="lc-ipa">/ˈsuːtəbl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">terrible</span><span class="lc-vi">tồi tệ</span><span class="lc-ipa">/ˈterəbl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">active</span><span class="lc-vi">năng động</span><span class="lc-ipa">/ˈæktɪv/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">absent</span><span class="lc-vi">vắng mặt</span><span class="lc-ipa">/ˈæbsənt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">careless</span><span class="lc-vi">bất cẩn</span><span class="lc-ipa">/ˈkeələs/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">important</span><span class="lc-vi">quan trọng</span><span class="lc-ipa">/ɪmˈpɔːtnt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">dangerous</span><span class="lc-vi">nguy hiểm</span><span class="lc-ipa">/ˈdeɪndʒərəs/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">toxic</span><span class="lc-vi">độc hại</span><span class="lc-ipa">/ˈtɒksɪk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">friendly</span><span class="lc-vi">thân thiện</span><span class="lc-ipa">/ˈfrendli/</span></div>
    </div>

    <h3 class="lc-h3">3. Common Adverbs (Một số trạng từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">happily</span><span class="lc-vi">hạnh phúc</span><span class="lc-ipa">/ˈhæpili/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">quickly</span><span class="lc-vi">nhanh chóng</span><span class="lc-ipa">/ˈkwɪkli/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">beautifully</span><span class="lc-vi">đẹp đẽ, hay</span><span class="lc-ipa">/ˈbjuːtɪfli/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">carefully</span><span class="lc-vi">đầy cẩn thận</span><span class="lc-ipa">/ˈkeəfəli/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">carelessly</span><span class="lc-vi">đầy bất cẩn</span><span class="lc-ipa">/ˈkeələsli/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">slowly</span><span class="lc-vi">một cách chậm rãi</span><span class="lc-ipa">/ˈsləʊli/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">fast</span><span class="lc-vi">nhanh</span><span class="lc-ipa">/fɑːst/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">well</span><span class="lc-vi">tốt, giỏi</span><span class="lc-ipa">/wel/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">hard</span><span class="lc-vi">chăm chỉ</span><span class="lc-ipa">/hɑːd/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">very</span><span class="lc-vi">rất</span><span class="lc-ipa">/ˈveri/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">quite</span><span class="lc-vi">khá</span><span class="lc-ipa">/kwaɪt/</span></div>
    </div>

    <h3 class="lc-h3">4. Common Verbs (Một số động từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">smile</span><span class="lc-vi">mỉm cười</span><span class="lc-ipa">/smaɪl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">open</span><span class="lc-vi">mở ra</span><span class="lc-ipa">/ˈəʊpən/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">feel</span><span class="lc-vi">cảm thấy</span><span class="lc-ipa">/fiːl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">become</span><span class="lc-vi">trở nên</span><span class="lc-ipa">/bɪˈkʌm/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <!-- 1. Nouns -->
    <h3 class="lc-h3">1. Danh từ (Nouns)</h3>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">
        <strong>1.1. Định nghĩa:</strong> Danh từ là những từ chỉ con người, sự vật hoặc hiện tượng. (Ví dụ: <em>classmate (bạn cùng lớp), flower (hoa), weather (thời tiết)</em>)<br><br>
        <strong>1.2. Vị trí:</strong><br>
        • <strong>His house is big. (Nhà của anh ấy lớn.)</strong><br>
        &nbsp;&nbsp;- His: tính từ sở hữu | house: danh từ | is: động từ to be | big: tính từ → <em>Danh từ đứng sau tính từ sở hữu.</em><br>
        • <strong>He has a cute cat. (Anh ấy có một chú mèo đáng yêu.)</strong><br>
        &nbsp;&nbsp;- He: đại từ | has: động từ thường | a: mạo từ | cute: tính từ | cat: danh từ → <em>Danh từ đứng sau tính từ.</em><br>
        • <strong>She has a hat. (Cô ấy có một chiếc mũ.)</strong><br>
        &nbsp;&nbsp;- She: đại từ | has: động từ thường | a: mạo từ | hat: danh từ → <em>Danh từ đứng sau mạo từ.</em>
      </div>
    </div>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Hậu tố Danh từ</th><th>Ví dụ</th></tr></thead>
        <tbody>
          <tr><td><strong>-er / -or</strong></td><td>teacher (giáo viên), visitor (du khách)</td></tr>
          <tr><td><strong>-tion</strong></td><td>question (câu hỏi)</td></tr>
          <tr><td><strong>-ment</strong></td><td>moment (khoảnh khắc)</td></tr>
          <tr><td><strong>-ness</strong></td><td>happiness (niềm vui)</td></tr>
          <tr><td><strong>-ity / -ty</strong></td><td>city (thành phố)</td></tr>
          <tr><td><strong>-ist</strong></td><td>artist (nghệ sĩ)</td></tr>
        </tbody>
      </table>
    </div>

    <!-- 2. Adjectives -->
    <h3 class="lc-h3">2. Tính từ (Adjectives)</h3>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">
        <strong>2.1. Định nghĩa:</strong> Tính từ là những từ chỉ đặc điểm, cảm xúc, trạng thái. (Ví dụ: <em>happy (vui vẻ), good (tốt, khoẻ), big (lớn)</em>)<br><br>
        <strong>2.2. Vị trí:</strong><br>
        • <strong>I have a small bedroom. (Tôi có một phòng ngủ nhỏ.)</strong><br>
        &nbsp;&nbsp;- I: đại từ | have: động từ thường | a: mạo từ | small: tính từ | bedroom: danh từ → <em>Tính từ đứng trước danh từ.</em><br>
        • <strong>He is tall. (Anh ấy cao.)</strong><br>
        &nbsp;&nbsp;- He: đại từ | is: động từ to be | tall: tính từ → <em>Tính từ đứng sau động từ to be.</em><br>
        • <strong>The house is very big. (Ngôi nhà rất lớn.)</strong><br>
        &nbsp;&nbsp;- The: mạo từ | house: danh từ | is: động từ to be | very: trạng từ | big: tính từ → <em>Tính từ đứng sau trạng từ.</em>
      </div>
    </div>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Hậu tố Tính từ</th><th>Ví dụ</th></tr></thead>
        <tbody>
          <tr><td><strong>-y</strong></td><td>happy (vui vẻ), easy (dễ dàng)</td></tr>
          <tr><td><strong>-ful</strong></td><td>beautiful (đẹp), careful (cẩn thận)</td></tr>
          <tr><td><strong>-able</strong></td><td>suitable (phù hợp)</td></tr>
          <tr><td><strong>-less</strong></td><td>careless (bất cẩn)</td></tr>
          <tr><td><strong>-ly</strong></td><td>lovely (đáng yêu, đẹp)</td></tr>
          <tr><td><strong>-ive</strong></td><td>active (năng động)</td></tr>
        </tbody>
      </table>
    </div>

    <!-- Quiz 3 -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz 3 — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. He sings _________. (A. beautiful | B. beautifully)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. beautifully</span><br>Trạng từ đứng sau động từ thường "sings".</div></details>
      <details class="lc-quiz-item"><summary>2. She is a great _________. (A. teacher | B. teach)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. teacher</span><br>Danh từ đứng sau tính từ "great" và mạo từ "a".</div></details>
      <details class="lc-quiz-item"><summary>3. My students are _________. (A. friendly | B. friend)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. friendly</span><br>Tính từ đứng sau động từ to be "are".</div></details>
      <details class="lc-quiz-item"><summary>4. This homework is _________. (A. easily | B. easy)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. easy</span><br>Tính từ đứng sau động từ to be "is".</div></details>
    </div>

    <!-- 3. Adverbs -->
    <h3 class="lc-h3">3. Trạng từ (Adverbs)</h3>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">
        <strong>3.1. Định nghĩa:</strong> Trạng từ là những từ dùng để bổ nghĩa cho động từ hoặc tính từ trong câu. (Ví dụ: <em>fast (đầy nhanh chóng), slowly (một cách chậm rãi)</em>)<br><br>
        <strong>3.2. Vị trí:</strong><br>
        • <strong>He runs fast. (Anh ấy chạy nhanh.)</strong><br>
        &nbsp;&nbsp;- He: đại từ | run: động từ thường | fast: trạng từ → <em>Trạng từ đứng sau động từ thường.</em><br>
        • <strong>The tree is very tall. (Cái cây rất cao.)</strong><br>
        &nbsp;&nbsp;- The: mạo từ | tree: danh từ | is: động từ to be | very: trạng từ | tall: tính từ → <em>Trạng từ đứng trước tính từ.</em>
      </div>
    </div>
    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.tip}</div>
      <div class="lc-tip-text">
        <strong>3.3. Dấu hiệu nhận biết:</strong><br>
        • Trạng từ thường có dạng ‘tính từ + ly’. Ví dụ: <strong>quickly</strong> (đầy nhanh chóng), <strong>carefully</strong> (một cách cẩn thận).<br>
        • Một số trạng từ không có đuôi -ly như <strong>fast</strong> (nhanh), <strong>well</strong> (tốt, giỏi), <strong>hard</strong> (chăm chỉ).<br>
        • Một số trạng từ chỉ mức độ thường gặp như <strong>very</strong> (rất), <strong>quite</strong> (khá).<br>
        <em>Ví dụ:</em> The dog is <strong>very</strong> big. (Chú chó rất lớn.)
      </div>
    </div>

    <!-- Practice -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Xác định từ loại của các từ trong câu</div>
      <details class="lc-quiz-item"><summary>1. Her mother is happy.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Phân tích:</span> Her (tính từ sở hữu), mother (danh từ), is (động từ to be), happy (tính từ).</div></details>
      <details class="lc-quiz-item"><summary>2. They have a lovely flat.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Phân tích:</span> They (đại từ), have (động từ thường), a (mạo từ), lovely (tính từ), flat (danh từ).</div></details>
      <details class="lc-quiz-item"><summary>3. He drives carefully.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Phân tích:</span> He (đại từ), drives (động từ thường), carefully (trạng từ).</div></details>
      <details class="lc-quiz-item"><summary>4. The book is very great.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Phân tích:</span> The (mạo từ), book (danh từ), is (động từ to be), very (trạng từ), great (tính từ).</div></details>
      <details class="lc-quiz-item"><summary>5. The weather is nice.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Phân tích:</span> The (mạo từ), weather (danh từ), is (động từ to be), nice (tính từ).</div></details>
      <details class="lc-quiz-item"><summary>6. His room is tidy.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Phân tích:</span> His (tính từ sở hữu), room (danh từ), is (động từ to be), tidy (tính từ).</div></details>
      <details class="lc-quiz-item"><summary>7. He sings well.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Phân tích:</span> He (đại từ), sings (động từ thường), well (trạng từ).</div></details>
      <details class="lc-quiz-item"><summary>8. The homework is easy.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Phân tích:</span> The (mạo từ), homework (danh từ), is (động từ to be), easy (tính từ).</div></details>
      <details class="lc-quiz-item"><summary>9. Her daughter is careless.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Phân tích:</span> Her (tính từ sở hữu), daughter (danh từ), is (động từ to be), careless (tính từ).</div></details>
      <details class="lc-quiz-item"><summary>10. The boy is quite active.</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Phân tích:</span> The (mạo từ), boy (danh từ), is (động từ to be), quite (trạng từ), active (tính từ).</div></details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card blue">
        <h4>${_I.rule} Danh từ (N)</h4>
        <p>• Sau tính từ sở hữu, mạo từ, tính từ</p>
        <p>• Đuôi: -er/-or, -tion, -ment, -ness, -ity, -ist</p>
      </div>
      <div class="lc-summary-card green">
        <h4>${_I.info} Tính từ (Adj)</h4>
        <p>• Trước N, sau to be, sau Adv</p>
        <p>• Đuôi: -y, -ful, -able, -less, -ly, -ive</p>
      </div>
      <div class="lc-summary-card red">
        <h4>${_I.info} Trạng từ (Adv)</h4>
        <p>• Sau V thường, trước Adj</p>
        <p>• Adj + ly | Ngoại lệ: fast, well, hard, very, quite</p>
      </div>
    </div>
  </div>
</div>
`,

// ─────────────────────────────────────────────────
// DAY 10: The Present Continuous Tense
// ─────────────────────────────────────────────────
10: `
<div class="lc">

  <!-- SECTION A: VOCABULARY & PRONUNCIATION -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">1. Common Verbs (Một số động từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">rest</span><span class="lc-vi">nghỉ ngơi</span><span class="lc-ipa">/rest/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">close</span><span class="lc-vi">đóng lại</span><span class="lc-ipa">/kləʊz/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">type</span><span class="lc-vi">gõ</span><span class="lc-ipa">/taɪp/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">give</span><span class="lc-vi">đưa cho</span><span class="lc-ipa">/ɡɪv/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">talk</span><span class="lc-vi">nói chuyện</span><span class="lc-ipa">/tɔːk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">fly</span><span class="lc-vi">bay</span><span class="lc-ipa">/flaɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">stand</span><span class="lc-vi">đứng</span><span class="lc-ipa">/stænd/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">wait</span><span class="lc-vi">đợi</span><span class="lc-ipa">/weɪt/</span></div>
    </div>

    <h3 class="lc-h3">2. Common Nouns (Một số danh từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">gate</span><span class="lc-vi">cổng</span><span class="lc-ipa">/ɡeɪt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">living room</span><span class="lc-vi">phòng khách</span><span class="lc-ipa">/ˈlɪvɪŋ ruːm/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">dentist</span><span class="lc-vi">nha sĩ</span><span class="lc-ipa">/ˈdentɪst/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">letter</span><span class="lc-vi">lá thư</span><span class="lc-ipa">/ˈletə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">keyboard</span><span class="lc-vi">bàn phím</span><span class="lc-ipa">/ˈkiːbɔːd/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">yard</span><span class="lc-vi">sân</span><span class="lc-ipa">/jɑːd/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <h3 class="lc-h3">1. Cấu trúc thì hiện tại tiếp diễn</h3>
    <div class="lc-table-wrap">
      <table class="lc-table lc-table-grammar">
        <thead><tr><th>Thể</th><th>Chủ ngữ & Công thức</th><th>Ví dụ</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>1.1. Khẳng định (+)</strong></td>
            <td class="lc-verb">I → am + V-ing<br>You/We/They → are + V-ing<br>She/He/It → is + V-ing</td>
            <td>I <strong>am reading</strong> books. (Tôi đang đọc sách.)<br>They <strong>are running</strong>. (Họ đang chạy.)<br>She <strong>is walking</strong>. (Cô ấy đang đi bộ.)</td>
          </tr>
          <tr>
            <td><strong>1.2. Phủ định (−)</strong></td>
            <td class="lc-neg">I → am not + V-ing<br>You/We/They → are not (aren't) + V-ing<br>She/He/It → is not (isn't) + V-ing</td>
            <td>I <strong>am not reading</strong> books. (Tôi không có đang đọc sách.)<br>They <strong>aren't running</strong>. (Họ không có đang chạy.)<br>She <strong>isn't walking</strong>. (Cô ấy không có đang đi bộ.)</td>
          </tr>
          <tr>
            <td><strong>1.3. Nghi vấn (?)</strong></td>
            <td class="lc-verb">Am + I + V-ing?<br>Are + you/we/they + V-ing?<br>Is + she/he/it + V-ing?</td>
            <td><strong>Are</strong> they <strong>running</strong>? (Họ đang chạy à?)<br><strong>Is</strong> she <strong>walking</strong>? (Cô ấy đang đi bộ à?)</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 class="lc-h3">2. Cách dùng thì hiện tại tiếp diễn</h3>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">
        ① Diễn tả hành động đang xảy ra ngay tại thời điểm nói: <em>They <strong>are watching</strong> TV.</em> (Họ đang xem TV.)<br>
        ② Diễn tả kế hoạch, sắp xếp trong tương lai: <em>He <strong>is seeing</strong> his dentist at 10.00 on Tuesday.</em> (Anh ấy sẽ đi gặp nha sĩ vào lúc 10 giờ hôm thứ 3.)
      </div>
    </div>
    <h3 class="lc-h3">3. Dấu hiệu nhận biết thì hiện tại tiếp diễn</h3>
    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.search}</div>
      <div class="lc-tip-text">
        <strong>3.1. Các trạng ngữ chỉ thời gian:</strong> <code>now</code> (bây giờ), <code>right now</code> (ngay lúc này), <code>at the moment</code> (bây giờ), <code>at present</code> (bây giờ).<br>
        <em>Ví dụ:</em> They <strong>are learning</strong> English now. (Lúc này họ đang học tiếng Anh.)<br><br>
        <strong>3.2. Các động từ gây chú ý:</strong> <code>Look!</code> (Nhìn kìa!), <code>Listen!</code> (Nghe kìa!).<br>
        <em>Ví dụ:</em> <strong>Look!</strong> They <strong>are running</strong>. (Nhìn kìa! Họ đang chạy.)
      </div>
    </div>

    <h3 class="lc-h3">4. Quy tắc thêm đuôi -ing</h3>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Quy tắc</th><th>Ví dụ</th></tr></thead>
        <tbody>
          <tr><td>Đối với hầu hết các động từ: ta chỉ cần thêm <strong>-ing</strong></td><td>They <strong>are waiting</strong>. (Họ đang đợi.)</td></tr>
          <tr><td>Động từ kết thúc bằng <strong>‘e’</strong>: ta bỏ ‘e’ và thêm <strong>-ing</strong></td><td>He <strong>is typing</strong>. (Anh ấy đang gõ máy.) — type → typing</td></tr>
          <tr><td>Động từ kết thúc bằng một phụ âm, trước nó là một nguyên âm duy nhất: ta nhân đôi phụ âm trước khi thêm <strong>-ing</strong></td><td>He <strong>is putting</strong> a box on the table. (Anh ấy đang đặt một chiếc hộp lên bàn.)</td></tr>
        </tbody>
      </table>
    </div>

    <!-- Quiz -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. Lam _________ now. (A. is swimming | B. are swimming)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is swimming</span><br>"Lam" số ít → dùng "is".</div></details>
      <details class="lc-quiz-item"><summary>2. They _________ to work now. (A. are driving | B. is driving)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. are driving</span><br>"They" số nhiều → dùng "are".</div></details>
      <details class="lc-quiz-item"><summary>3. My grandfather _________ tea at present. (A. are drinking | B. is drinking)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is drinking</span><br>"My grandfather" số ít → dùng "is".</div></details>
      <details class="lc-quiz-item"><summary>4. It _________ at the moment. (A. is raining | B. is rainning)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is raining</span><br>"rain" có 2 nguyên âm (ai) trước n nên không gấp đôi n.</div></details>
    </div>

    <!-- Practice -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. Her baby _________ now. (A. is sleeping | B. are sleeping)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is sleeping</span><br>"Her baby" số ít → is sleeping.</div></details>
      <details class="lc-quiz-item"><summary>2. Are they _________ breakfast at the moment? (A. having | B. haveing)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. having</span><br>"have" bỏ "e" trước khi thêm "-ing".</div></details>
      <details class="lc-quiz-item"><summary>3. Tom _________ his sister-in-law a letter. (A. are giving | B. is giving)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is giving</span><br>"Tom" tên riêng số ít → is giving.</div></details>
      <details class="lc-quiz-item"><summary>4. His daughter _________ the cats at present. (A. is feeding | B. are feeding)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is feeding</span><br>"His daughter" số ít → is feeding.</div></details>
      <details class="lc-quiz-item"><summary>5. It _________ right now. (A. are snowing | B. is snowing)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is snowing</span><br>"It" số ít → is snowing.</div></details>
      <details class="lc-quiz-item"><summary>6. My parents _________ in the living room now. (A. are talking | B. is talking)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. are talking</span><br>"My parents" số nhiều → are talking.</div></details>
      <details class="lc-quiz-item"><summary>7. Her son _________ on the sofa now. (A. isn't resting | B. aren't resting)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. isn't resting</span><br>"Her son" số ít → isn't resting.</div></details>
      <details class="lc-quiz-item"><summary>8. _________ they flying to New York on Thursday? (A. Is | B. Are)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Are</span><br>"they" số nhiều → Are.</div></details>
      <details class="lc-quiz-item"><summary>9. Listen! Henry _________. (A. is singing | B. are singing)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is singing</span><br>"Henry" số ít → is singing.</div></details>
      <details class="lc-quiz-item"><summary>10. Is her friend _________ on the keyboard now? (A. typeing | B. typing)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. typing</span><br>"type" bỏ "e" trước khi thêm "-ing".</div></details>
      <details class="lc-quiz-item"><summary>11. Look! A man _________ in the yard. (A. are standing | B. is standing)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is standing</span><br>"A man" số ít → is standing.</div></details>
      <details class="lc-quiz-item"><summary>12. Her classmates _________ now. (A. isn't listening | B. aren't listening)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. aren't listening</span><br>"Her classmates" số nhiều → aren't listening.</div></details>
      <details class="lc-quiz-item"><summary>13. My father _________ at his desk at the moment. (A. are working | B. is working)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is working</span><br>"My father" số ít → is working.</div></details>
      <details class="lc-quiz-item"><summary>14. Is David _________ the gate now? (A. closing | B. closeing)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. closing</span><br>"close" bỏ "e" trước khi thêm "-ing".</div></details>
      <details class="lc-quiz-item"><summary>15. We _________ coffee at present. (A. isn't drinking | B. aren't drinking)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. aren't drinking</span><br>"We" số nhiều → aren't drinking.</div></details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card blue">
        <h4>${_I.clock} Công thức</h4>
        <p>• S + <strong>am / is / are (+ not) + V-ing</strong></p>
        <p>• <strong>Am / Is / Are</strong> + S + V-ing?</p>
      </div>
      <div class="lc-summary-card green">
        <h4>${_I.search} Dấu hiệu & V-ing</h4>
        <p>• now, right now, at the moment, at present, Look!, Listen!</p>
        <p>• Bỏ <strong>e</strong> + ing | Gấp đôi phụ âm cuối (1V+1C)</p>
      </div>
    </div>
  </div>
</div>
`,

// ─────────────────────────────────────────────────
// DAY 11: Present Simple vs. Present Continuous
// ─────────────────────────────────────────────────
11: `
<div class="lc">

  <!-- SECTION A: VOCABULARY & PRONUNCIATION -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">1. Common Verbs (Một số động từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">attend</span><span class="lc-vi">tham dự</span><span class="lc-ipa">/əˈtend/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">make</span><span class="lc-vi">làm</span><span class="lc-ipa">/meɪk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">mop</span><span class="lc-vi">lau, chùi</span><span class="lc-ipa">/mɒp/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">shop</span><span class="lc-vi">mua sắm</span><span class="lc-ipa">/ʃɒp/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">sit</span><span class="lc-vi">ngồi</span><span class="lc-ipa">/sɪt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">build</span><span class="lc-vi">xây dựng</span><span class="lc-ipa">/bɪld/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">love</span><span class="lc-vi">yêu thích</span><span class="lc-ipa">/lʌv/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">know</span><span class="lc-vi">biết</span><span class="lc-ipa">/nəʊ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">think</span><span class="lc-vi">nghĩ rằng</span><span class="lc-ipa">/θɪŋk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">believe</span><span class="lc-vi">tin rằng</span><span class="lc-ipa">/bɪˈliːv/</span></div>
    </div>

    <h3 class="lc-h3">2. Common Nouns (Một số danh từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">radio</span><span class="lc-vi">đài phát thanh</span><span class="lc-ipa">/ˈreɪdiəʊ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">meeting</span><span class="lc-vi">cuộc họp</span><span class="lc-ipa">/ˈmiːtɪŋ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">answer</span><span class="lc-vi">câu trả lời</span><span class="lc-ipa">/ˈɑːnsə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">skirt</span><span class="lc-vi">váy</span><span class="lc-ipa">/skɜːt/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <h3 class="lc-h3">1. Tân ngữ của các ngôi trong tiếng Anh (Object Pronouns)</h3>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Chủ ngữ (Ngôi)</th><th>Tân ngữ</th><th>Nghĩa</th></tr></thead>
        <tbody>
          <tr><td><strong>I</strong></td><td><strong>me</strong></td><td>tôi</td></tr>
          <tr><td><strong>you</strong></td><td><strong>you</strong></td><td>bạn, các bạn</td></tr>
          <tr><td><strong>we</strong></td><td><strong>us</strong></td><td>chúng tôi</td></tr>
          <tr><td><strong>they</strong></td><td><strong>them</strong></td><td>họ, chúng</td></tr>
          <tr><td><strong>she</strong></td><td><strong>her</strong></td><td>cô ấy</td></tr>
          <tr><td><strong>he</strong></td><td><strong>him</strong></td><td>anh ấy</td></tr>
          <tr><td><strong>it</strong></td><td><strong>it</strong></td><td>nó</td></tr>
        </tbody>
      </table>
    </div>

    <h3 class="lc-h3">2. Phân biệt thì Hiện tại đơn và Hiện tại tiếp diễn</h3>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Tiêu chí</th><th>Hiện tại đơn (Present Simple)</th><th>Hiện tại tiếp diễn (Present Continuous)</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>Cách dùng</strong></td>
            <td>• Thói quen, hành động lặp đi lặp lại<br>• Lịch trình ấn định<br>• Sở thích, sự thật, chân lý</td>
            <td>• Hành động đang xảy ra ngay lúc nói<br>• Kế hoạch, sắp xếp trong tương lai</td>
          </tr>
          <tr>
            <td><strong>Cấu trúc</strong></td>
            <td>• To be: I <strong>am</strong> | You/We/They <strong>are</strong> | She/He/It <strong>is</strong><br>• V thường: I/You/We/They + <strong>V</strong> | She/He/It + <strong>V(s/es)</strong></td>
            <td>• I + <strong>am + V-ing</strong><br>• You/We/They + <strong>are + V-ing</strong><br>• She/He/It + <strong>is + V-ing</strong></td>
          </tr>
          <tr>
            <td><strong>Dấu hiệu</strong></td>
            <td>every day, always, usually, often, sometimes, hardly, never, twice a week...</td>
            <td>now, right now, at the moment, at present, Look!, Listen!</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 class="lc-h3">3. Động từ KHÔNG chia ở dạng tiếp diễn (Stative Verbs)</h3>
    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.warn}</div>
      <div class="lc-tip-text">
        Một số động từ chỉ trạng thái, cảm xúc, nhận thức <strong>KHÔNG chia ở thì tiếp diễn</strong>:<br>
        <strong>like</strong> (thích), <strong>enjoy</strong> (thích), <strong>love</strong> (yêu thích), <strong>hate</strong> (ghét), <strong>think</strong> (nghĩ rằng), <strong>believe</strong> (tin rằng), <strong>understand</strong> (hiểu), <strong>know</strong> (biết), <strong>want</strong> (muốn).<br>
        ${_I.check} <em>I <strong>hate</strong> reading books.</em> (Tôi ghét đọc sách.) &nbsp;&nbsp;|&nbsp;&nbsp; ${_I.x} <s>I am hating reading books.</s>
      </div>
    </div>

    <!-- Quiz -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. They ________ swimming every weekend. (A. are going | B. go)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. go</span><br>"every weekend" → Hiện tại đơn; "They" số nhiều → go.</div></details>
      <details class="lc-quiz-item"><summary>2. My grandfather ________ to the radio now. (A. is listening | B. listens)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is listening</span><br>"now" → Hiện tại tiếp diễn; "My grandfather" số ít → is listening.</div></details>
      <details class="lc-quiz-item"><summary>3. Her baby ________ at present. (A. cries | B. is crying)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is crying</span><br>"at present" → Hiện tại tiếp diễn; "Her baby" số ít → is crying.</div></details>
      <details class="lc-quiz-item"><summary>4. I ________ my bedroom twice a week. (A. am tidying | B. tidy)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. tidy</span><br>"twice a week" → Hiện tại đơn; "I" → tidy.</div></details>
    </div>

    <!-- Practice -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. We ________ a meeting at the moment. (A. attend | B. are attending)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. are attending</span><br>"at the moment" → Hiện tại tiếp diễn.</div></details>
      <details class="lc-quiz-item"><summary>2. Her mother ________ a cake in the kitchen now. (A. isn't making | B. doesn't make)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. isn't making</span><br>"now" → Hiện tại tiếp diễn.</div></details>
      <details class="lc-quiz-item"><summary>3. My son ________ to school every day. (A. cycles | B. is cycling)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. cycles</span><br>"every day" → Hiện tại đơn; "My son" số ít → cycles.</div></details>
      <details class="lc-quiz-item"><summary>4. Look! He ________ the dishes. (A. is washing | B. washes)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is washing</span><br>"Look!" → Hiện tại tiếp diễn.</div></details>
      <details class="lc-quiz-item"><summary>5. My sister ________ writing novels. (A. loves | B. is loving)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. loves</span><br>"love" không chia ở dạng tiếp diễn → loves.</div></details>
      <details class="lc-quiz-item"><summary>6. His cousin ________ the floor at the moment. (A. is mopping | B. mops)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is mopping</span><br>"at the moment" → Hiện tại tiếp diễn.</div></details>
      <details class="lc-quiz-item"><summary>7. ________ you ________ to me now? (A. Do - listen | B. Are - listening)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Are - listening</span><br>"now" → Hiện tại tiếp diễn.</div></details>
      <details class="lc-quiz-item"><summary>8. She ________ the answer. (A. doesn't know | B. isn't knowing)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. doesn't know</span><br>"know" không chia ở dạng tiếp diễn.</div></details>
      <details class="lc-quiz-item"><summary>9. ________ your mother ________ at this supermarket every day? (A. Is - shopping | B. Does - shop)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Does - shop</span><br>"every day" → Hiện tại đơn.</div></details>
      <details class="lc-quiz-item"><summary>10. My daughter ________ an ice cream. (A. wants | B. is wanting)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. wants</span><br>"want" không chia ở dạng tiếp diễn.</div></details>
      <details class="lc-quiz-item"><summary>11. Listen! The boy ________ the guitar. (A. plays | B. is playing)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. is playing</span><br>"Listen!" → Hiện tại tiếp diễn.</div></details>
      <details class="lc-quiz-item"><summary>12. Look! They ________ a new house. (A. are building | B. build)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. are building</span><br>"Look!" → Hiện tại tiếp diễn.</div></details>
      <details class="lc-quiz-item"><summary>13. Her grandfather hardly ________ tea. (A. is drinking | B. drinks)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. drinks</span><br>"hardly" (hiếm khi) → Hiện tại đơn.</div></details>
      <details class="lc-quiz-item"><summary>14. Look! Jenny ________ her new skirt. (A. is wearing | B. wears)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. is wearing</span><br>"Look!" → Hiện tại tiếp diễn.</div></details>
      <details class="lc-quiz-item"><summary>15. Nam sometimes ________ his dentist. (A. sees | B. is seeing)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. sees</span><br>"sometimes" → Hiện tại đơn.</div></details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card green">
        <h4>${_I.clock} Hiện tại đơn</h4>
        <p>• Thói quen, lặp lại, chân lý</p>
        <p>• S + V(s/es) | don't/doesn't + V</p>
      </div>
      <div class="lc-summary-card blue">
        <h4>${_I.clock} Hiện tại tiếp diễn</h4>
        <p>• Đang diễn ra lúc nói (now, Look!)</p>
        <p>• S + am/is/are + V-ing</p>
      </div>
      <div class="lc-summary-card red">
        <h4>${_I.x} Không chia V-ing</h4>
        <p>like, enjoy, love, hate, think, believe, understand, know, want</p>
      </div>
    </div>
  </div>
</div>
`,

// ─────────────────────────────────────────────────
// DAY 12: The Past Simple Tense — Affirmative
// ─────────────────────────────────────────────────
12: `
<div class="lc">

  <!-- SECTION A: VOCABULARY & PRONUNCIATION -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">1. Common Verbs (Một số động từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">begin</span><span class="lc-vi">bắt đầu</span><span class="lc-ipa">/bɪˈɡɪn/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">break</span><span class="lc-vi">làm vỡ</span><span class="lc-ipa">/breɪk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">bring</span><span class="lc-vi">mang theo</span><span class="lc-ipa">/brɪŋ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">come</span><span class="lc-vi">đến</span><span class="lc-ipa">/kʌm/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">cost</span><span class="lc-vi">trị giá</span><span class="lc-ipa">/kɒst/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">cut</span><span class="lc-vi">cắt</span><span class="lc-ipa">/kʌt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">draw</span><span class="lc-vi">vẽ</span><span class="lc-ipa">/drɔː/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">find</span><span class="lc-vi">tìm thấy</span><span class="lc-ipa">/faɪnd/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">get</span><span class="lc-vi">có được</span><span class="lc-ipa">/ɡet/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">hear</span><span class="lc-vi">nghe</span><span class="lc-ipa">/hɪə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">hold</span><span class="lc-vi">tổ chức, cầm, nắm</span><span class="lc-ipa">/həʊld/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">keep</span><span class="lc-vi">giữ</span><span class="lc-ipa">/kiːp/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">pay</span><span class="lc-vi">trả tiền</span><span class="lc-ipa">/peɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">say</span><span class="lc-vi">nói</span><span class="lc-ipa">/seɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">sell</span><span class="lc-vi">bán</span><span class="lc-ipa">/sel/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">send</span><span class="lc-vi">gửi</span><span class="lc-ipa">/send/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">spend</span><span class="lc-vi">dành thời gian, tiền bạc</span><span class="lc-ipa">/spend/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">take</span><span class="lc-vi">cầm, mang</span><span class="lc-ipa">/teɪk/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">tell</span><span class="lc-vi">kể, bảo</span><span class="lc-ipa">/tel/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">win</span><span class="lc-vi">chiến thắng / thắng</span><span class="lc-ipa">/wɪn/</span></div>
    </div>

    <h3 class="lc-h3">2. Common Nouns (Một số danh từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">hour</span><span class="lc-vi">giờ</span><span class="lc-ipa">/ˈaʊə(r)/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">day</span><span class="lc-vi">ngày</span><span class="lc-ipa">/deɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">story</span><span class="lc-vi">câu chuyện</span><span class="lc-ipa">/ˈstɔːri/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">vase</span><span class="lc-vi">cái bình</span><span class="lc-ipa">/vɑːz/, /veɪz/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">movie</span><span class="lc-vi">bộ phim</span><span class="lc-ipa">/ˈmuːvi/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <h3 class="lc-h3">1. Cấu trúc thì quá khứ đơn thể khẳng định</h3>

    <h4 class="lc-h4">1.1. Đối với động từ To Be</h4>
    <div class="lc-table-wrap">
      <table class="lc-table lc-table-grammar">
        <thead><tr><th>Chủ ngữ</th><th>To be (quá khứ)</th><th>Ví dụ</th></tr></thead>
        <tbody>
          <tr><td><strong>I / She / He / It</strong></td><td class="lc-verb">was</td><td>He <strong>was</strong> my classmate. (Trước đây anh ấy là bạn cùng lớp với tôi.)</td></tr>
          <tr><td><strong>You / We / They</strong></td><td class="lc-verb">were</td><td>They <strong>were</strong> very busy. (Trước đây họ rất bận rộn.)</td></tr>
        </tbody>
      </table>
    </div>

    <!-- Inline Quiz 1 -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz 1 — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. They ________ late this morning. (A. was | B. were)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. were</span><br>"They" số nhiều → were.</div></details>
      <details class="lc-quiz-item"><summary>2. She ________ a university student. (A. were | B. was)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. was</span><br>"She" số ít → was.</div></details>
      <details class="lc-quiz-item"><summary>3. It ________ very hot. (A. were | B. was)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. was</span><br>"It" số ít → was.</div></details>
      <details class="lc-quiz-item"><summary>4. I ________ a scientist. (A. was | B. were)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. was</span><br>"I" → was.</div></details>
    </div>

    <h4 class="lc-h4">1.2. Đối với động từ thường</h4>
    <div class="lc-formula">
      <strong>S + V (ed / cột 2)</strong>
    </div>
    <p style="font-size:13px;color:var(--txt-sub);margin:-4px 0 12px;">* <em>S</em> là viết tắt của <em>Subject</em> (chủ ngữ), <em>V</em> là viết tắt của <em>Verb</em> (động từ).</p>

    <h4 class="lc-h4">1.2.1. Quy tắc chính tả ở thì quá khứ đơn (Động từ có quy tắc)</h4>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Quy tắc</th><th>Ví dụ</th></tr></thead>
        <tbody>
          <tr><td>Ta thêm <strong>-ed</strong> vào hầu hết các động từ</td><td>I <strong>cleaned</strong> my bedroom. (Tôi đã dọn phòng ngủ của tôi.)</td></tr>
          <tr><td>Khi động từ kết thúc bằng <strong>‘e’</strong>, ta chỉ cần thêm <strong>-d</strong></td><td>He <strong>lived</strong> in Ha Noi. (Trước đây anh ta sống ở Hà Nội.)</td></tr>
          <tr><td>Khi động từ kết thúc bằng <strong>‘y’</strong> và phía trước là một phụ âm, ta chuyển ‘y’ thành ‘i’ rồi thêm <strong>-ed</strong></td><td>The baby <strong>cried</strong>. (Đứa trẻ đã khóc.) — cry → cried</td></tr>
          <tr><td>Khi động từ kết thúc bằng một phụ âm, trước nó là một nguyên âm duy nhất, ta gấp đôi phụ âm trước khi thêm <strong>-ed</strong></td><td>They <strong>stopped</strong> at midnight. (Họ đã ngừng lúc nửa đêm.)</td></tr>
        </tbody>
      </table>
    </div>

    <h4 class="lc-h4">1.2.2. Động từ bất quy tắc (V cột 2) ở thì quá khứ đơn</h4>
    <p style="font-size:13px;color:var(--txt-sub);margin:0 0 8px;">Một số động từ không theo quy tắc thêm -ed ở thì quá khứ cần phải học thuộc.</p>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>V1</th><th>V2 (Quá khứ)</th><th>Nghĩa</th><th>V1</th><th>V2 (Quá khứ)</th><th>Nghĩa</th></tr></thead>
        <tbody>
          <tr><td>begin</td><td><strong>began</strong></td><td>bắt đầu</td><td>make</td><td><strong>made</strong></td><td>làm</td></tr>
          <tr><td>break</td><td><strong>broke</strong></td><td>làm vỡ</td><td>meet</td><td><strong>met</strong></td><td>gặp gỡ</td></tr>
          <tr><td>bring</td><td><strong>brought</strong></td><td>mang theo</td><td>pay</td><td><strong>paid</strong></td><td>trả tiền</td></tr>
          <tr><td>buy</td><td><strong>bought</strong></td><td>mua</td><td>run</td><td><strong>ran</strong></td><td>chạy</td></tr>
          <tr><td>choose</td><td><strong>chose</strong></td><td>lựa chọn</td><td>say</td><td><strong>said</strong></td><td>nói</td></tr>
          <tr><td>come</td><td><strong>came</strong></td><td>đến</td><td>sell</td><td><strong>sold</strong></td><td>bán</td></tr>
          <tr><td>cost</td><td><strong>cost</strong></td><td>trị giá</td><td>send</td><td><strong>sent</strong></td><td>gửi</td></tr>
          <tr><td>cut</td><td><strong>cut</strong></td><td>cắt</td><td>see</td><td><strong>saw</strong></td><td>xem, gặp</td></tr>
          <tr><td>do</td><td><strong>did</strong></td><td>làm</td><td>sit</td><td><strong>sat</strong></td><td>ngồi</td></tr>
          <tr><td>draw</td><td><strong>drew</strong></td><td>vẽ</td><td>sleep</td><td><strong>slept</strong></td><td>ngủ</td></tr>
          <tr><td>drive</td><td><strong>drove</strong></td><td>lái xe</td><td>speak</td><td><strong>spoke</strong></td><td>nói</td></tr>
          <tr><td>eat</td><td><strong>ate</strong></td><td>ăn</td><td>spend</td><td><strong>spent</strong></td><td>dành (thời gian, tiền bạc)</td></tr>
          <tr><td>feel</td><td><strong>felt</strong></td><td>cảm thấy</td><td>stand</td><td><strong>stood</strong></td><td>đứng</td></tr>
          <tr><td>find</td><td><strong>found</strong></td><td>tìm thấy</td><td>take</td><td><strong>took</strong></td><td>mang, cầm</td></tr>
          <tr><td>get</td><td><strong>got</strong></td><td>có được</td><td>teach</td><td><strong>taught</strong></td><td>dạy</td></tr>
          <tr><td>give</td><td><strong>gave</strong></td><td>đưa cho</td><td>tell</td><td><strong>told</strong></td><td>kể, bảo</td></tr>
          <tr><td>go</td><td><strong>went</strong></td><td>đi</td><td>think</td><td><strong>thought</strong></td><td>nghĩ</td></tr>
          <tr><td>have</td><td><strong>had</strong></td><td>có</td><td>understand</td><td><strong>understood</strong></td><td>hiểu</td></tr>
          <tr><td>hear</td><td><strong>heard</strong></td><td>nghe</td><td>wear</td><td><strong>wore</strong></td><td>mặc, đội</td></tr>
          <tr><td>hold</td><td><strong>held</strong></td><td>tổ chức, cầm</td><td>win</td><td><strong>won</strong></td><td>thắng</td></tr>
          <tr><td>keep</td><td><strong>kept</strong></td><td>giữ</td><td>write</td><td><strong>wrote</strong></td><td>viết</td></tr>
          <tr><td>know</td><td><strong>knew</strong></td><td>biết</td><td>leave</td><td><strong>left</strong></td><td>rời đi</td></tr>
        </tbody>
      </table>
    </div>

    <h3 class="lc-h3">2. Cách dùng & Dấu hiệu nhận biết</h3>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">
        <strong>Cách dùng:</strong> Ta dùng thì quá khứ đơn để diễn tả hành động đã xảy ra và chấm dứt trong quá khứ, không còn liên quan gì tới hiện tại.<br>
        • <em>He <strong>called</strong> me.</em> (Anh ấy đã gọi cho tôi.) &nbsp;|&nbsp; <em>He <strong>wrote</strong> to me.</em> (Anh ấy đã viết thư cho tôi.)
      </div>
    </div>
    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.search}</div>
      <div class="lc-tip-text">
        <strong>Dấu hiệu nhận biết:</strong><br>
        • <code>yesterday</code>: ngày hôm qua<br>
        • <code>last week / month / year</code>: tuần / tháng / năm trước<br>
        • <code>last night</code>: tối qua<br>
        • <code>a week / 2 hours / 3 days ago</code>: 1 tuần / 2 giờ / 3 ngày trước<br>
        • <code>in + mốc thời gian trong quá khứ</code>: in 1999 (vào năm 1999)<br>
        <em>Ví dụ:</em><br>
        • I <strong>met</strong> him yesterday. (Hôm qua tôi gặp anh ta.)<br>
        • I <strong>called</strong> him last night. (Tối qua tôi gọi cho anh ta.)<br>
        • I <strong>visited</strong> London in 2015. (Tôi ghé thăm Luân Đôn vào năm 2015.)
      </div>
    </div>

    <!-- Inline Quiz 2 -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz 2 — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. He ________ his father last night. (A. called | B. call)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. called</span><br>"last night" → quá khứ đơn; call + ed → called.</div></details>
      <details class="lc-quiz-item"><summary>2. They ________ 2 hours ago. (A. left | B. leave)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. left</span><br>"2 hours ago" → quá khứ đơn; leave → left.</div></details>
      <details class="lc-quiz-item"><summary>3. She ________ a new car yesterday. (A. buyed | B. bought)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. bought</span><br>"yesterday" → quá khứ đơn; buy → bought (bất quy tắc).</div></details>
      <details class="lc-quiz-item"><summary>4. Our children ________ tennis last week. (A. played | B. play)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. played</span><br>"last week" → quá khứ đơn; play + ed → played.</div></details>
    </div>

    <!-- Practice -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. He ________ this letter an hour ago. (A. typed | B. types)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. typed</span><br>"an hour ago" → QKĐ; type + d → typed.</div></details>
      <details class="lc-quiz-item"><summary>2. I ________ quite busy last night. (A. were | B. was)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. was</span><br>"I" + "last night" → was.</div></details>
      <details class="lc-quiz-item"><summary>3. They ________ at home yesterday. (A. were | B. was)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. were</span><br>"They" + "yesterday" → were.</div></details>
      <details class="lc-quiz-item"><summary>4. We ________ Nha Trang in 2020. (A. visited | B. visit)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. visited</span><br>"in 2020" → QKĐ → visited.</div></details>
      <details class="lc-quiz-item"><summary>5. My grandmother ________ a lovely cake last night. (A. maked | B. made)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. made</span><br>make → made (bất quy tắc).</div></details>
      <details class="lc-quiz-item"><summary>6. They ________ their house last week. (A. sold | B. selled)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. sold</span><br>sell → sold (bất quy tắc).</div></details>
      <details class="lc-quiz-item"><summary>7. I ________ my shirt 2 weeks ago. (A. find | B. found)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. found</span><br>find → found (bất quy tắc).</div></details>
      <details class="lc-quiz-item"><summary>8. The English class ________ 2 hours ago. (A. beginned | B. began)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. began</span><br>begin → began (bất quy tắc).</div></details>
      <details class="lc-quiz-item"><summary>9. David ________ at the supermarket last night. (A. were | B. was)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. was</span><br>"David" số ít → was.</div></details>
      <details class="lc-quiz-item"><summary>10. We ________ to New York last year. (A. went | B. goed)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. went</span><br>go → went (bất quy tắc).</div></details>
      <details class="lc-quiz-item"><summary>11. The boy ________ the vase last night. (A. breaked | B. broke)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. broke</span><br>break → broke (bất quy tắc).</div></details>
      <details class="lc-quiz-item"><summary>12. His cousins ________ last week. (A. left | B. leave)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. left</span><br>leave → left (bất quy tắc).</div></details>
      <details class="lc-quiz-item"><summary>13. They _____ a movie last night. (A. see | B. saw)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. saw</span><br>see → saw (bất quy tắc).</div></details>
      <details class="lc-quiz-item"><summary>14. My mother _____ a doctor. (A. was | B. were)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. was</span><br>"My mother" số ít → was.</div></details>
      <details class="lc-quiz-item"><summary>15. He ________ his homework yesterday. (A. do | B. did)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. did</span><br>do → did (bất quy tắc).</div></details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card blue">
        <h4>${_I.clock} To Be Quá khứ</h4>
        <p>• I / She / He / It → <strong>was</strong></p>
        <p>• You / We / They → <strong>were</strong></p>
      </div>
      <div class="lc-summary-card green">
        <h4>${_I.rule} Động từ thường</h4>
        <p>• Có quy tắc: <strong>V-ed</strong></p>
        <p>• Bất quy tắc: <strong>V cột 2</strong> (went, saw, bought...)</p>
      </div>
      <div class="lc-summary-card red">
        <h4>${_I.search} Dấu hiệu</h4>
        <p>yesterday, last week/night, ... ago, in 1999/2020</p>
      </div>
    </div>
  </div>
</div>
`,

// ─────────────────────────────────────────────────
// DAY 13: The Past Simple Tense — Negative & Interrogative
// ─────────────────────────────────────────────────
13: `
<div class="lc">

  <!-- SECTION A: VOCABULARY & PRONUNCIATION -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">1. Common Nouns (Một số danh từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">bill</span><span class="lc-vi">hoá đơn</span><span class="lc-ipa">/bɪl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">suit</span><span class="lc-vi">bộ com lê</span><span class="lc-ipa">/suːt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">factory</span><span class="lc-vi">nhà máy</span><span class="lc-ipa">/ˈfæktəri/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">family</span><span class="lc-vi">gia đình</span><span class="lc-ipa">/ˈfæməli/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">shoe</span><span class="lc-vi">giày</span><span class="lc-ipa">/ʃuː/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">contest</span><span class="lc-vi">cuộc thi</span><span class="lc-ipa">/ˈkɒntest/</span></div>
    </div>

    <h3 class="lc-h3">2. Common Adjectives (Một số tính từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">cold</span><span class="lc-vi">lạnh</span><span class="lc-ipa">/kəʊld/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">fresh</span><span class="lc-vi">tươi, mới</span><span class="lc-ipa">/freʃ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">close</span><span class="lc-vi">gần, gần gũi, thân thiết</span><span class="lc-ipa">/kləʊz/</span></div>
    </div>

    <h3 class="lc-h3">3. Common Adverbs (Một số trạng từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">late</span><span class="lc-vi">muộn</span><span class="lc-ipa">/leɪt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">abroad</span><span class="lc-vi">nước ngoài</span><span class="lc-ipa">/əˈbrɔːd/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <h3 class="lc-h3">1. Thì quá khứ đơn thể phủ định</h3>

    <h4 class="lc-h4">1.1. Đối với động từ To Be</h4>
    <div class="lc-table-wrap">
      <table class="lc-table lc-table-grammar">
        <thead><tr><th>Chủ ngữ</th><th>To be phủ định</th><th>Viết tắt</th></tr></thead>
        <tbody>
          <tr><td><strong>I / She / He / It</strong></td><td class="lc-neg">was not</td><td><strong>wasn't</strong></td></tr>
          <tr><td><strong>You / We / They</strong></td><td class="lc-neg">were not</td><td><strong>weren't</strong></td></tr>
        </tbody>
      </table>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">He <strong>wasn't</strong> at home last night.</span><span class="lc-ex-vi">Tối qua anh ấy không ở nhà.</span></div>
    </div>

    <h4 class="lc-h4">1.2. Đối với động từ thường</h4>
    <div class="lc-formula">
      <strong>S + did not (didn't) + V (giữ nguyên)</strong>
    </div>
    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.warn}</div>
      <div class="lc-tip-text">
        • <em>S</em> là viết tắt của <em>Subject</em> (chủ ngữ).<br>
        • Sau trợ động từ <strong>did not / didn't</strong>, động từ chính theo sau <strong>LUÔN GIỮ NGUYÊN</strong> (không chia -ed hay cột 2).
      </div>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">I <strong>didn't meet</strong> Sam yesterday.</span><span class="lc-ex-vi">Hôm qua tôi không gặp Sam.</span></div>
      <div class="lc-example"><span class="lc-ex-en">They <strong>didn't attend</strong> the meeting.</span><span class="lc-ex-vi">Họ đã không tham dự cuộc họp.</span></div>
      <div class="lc-example"><span class="lc-ex-en">She <strong>didn't break</strong> the vase.</span><span class="lc-ex-vi">Cô ấy không làm vỡ chiếc bình.</span></div>
    </div>

    <!-- Quiz 1 -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz 1 — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. Tom ______ at school yesterday. (A. weren't | B. wasn't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. wasn't</span><br>"Tom" là ngôi thứ 3 số ít → dùng wasn't.</div></details>
      <details class="lc-quiz-item"><summary>2. It didn't ______ yesterday. (A. rain | B. rained)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. rain</span><br>Sau "didn't", động từ giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>3. They ______ at home last night. (A. weren't | B. wasn't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. weren't</span><br>"They" số nhiều → dùng weren't.</div></details>
      <details class="lc-quiz-item"><summary>4. Her children ______ go to school last Friday. (A. didn't | B. don't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. didn't</span><br>"last Friday" là dấu hiệu quá khứ đơn → didn't.</div></details>
    </div>

    <h3 class="lc-h3">2. Thì quá khứ đơn thể nghi vấn</h3>

    <h4 class="lc-h4">2.1. Đối với động từ To Be</h4>
    <div class="lc-table-wrap">
      <table class="lc-table lc-table-grammar">
        <thead><tr><th>Câu hỏi</th><th>Trả lời Yes ${_I.check}</th><th>Trả lời No ${_I.x}</th></tr></thead>
        <tbody>
          <tr><td><strong>Was</strong> I / she / he / it ...?</td><td>Yes, I / she / he / it <strong>was</strong>.</td><td>No, I / she / he / it <strong>wasn't</strong>.</td></tr>
          <tr><td><strong>Were</strong> you / we / they ...?</td><td>Yes, you / we / they <strong>were</strong>.</td><td>No, you / we / they <strong>weren't</strong>.</td></tr>
        </tbody>
      </table>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en"><strong>Was</strong> she at home last night? — Yes, she <strong>was</strong>.</span><span class="lc-ex-vi">Tối qua cô ấy có ở nhà không? – Có.</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>Were</strong> they at school yesterday? — No, they <strong>weren't</strong>.</span><span class="lc-ex-vi">Hôm qua họ có ở trường không? – Không.</span></div>
    </div>

    <h4 class="lc-h4">2.2. Đối với động từ thường</h4>
    <div class="lc-formula">
      <strong>Did + S + V (giữ nguyên)?</strong><br>
      Yes, ngôi + <strong>did</strong>. &nbsp;|&nbsp; No, ngôi + <strong>didn't</strong>.
    </div>
    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.warn}</div>
      <div class="lc-tip-text">* <strong>Lưu ý:</strong> Khi đã có trợ động từ <strong>did</strong>, động từ giữ nguyên.</div>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en"><strong>Did</strong> she <strong>sleep</strong> well last night? — Yes, she <strong>did</strong>.</span><span class="lc-ex-vi">Tối qua cô ấy có ngủ ngon không? – Có.</span></div>
      <div class="lc-example"><span class="lc-ex-en"><strong>Did</strong> they <strong>clean</strong> the kitchen yesterday? — No, they <strong>didn't</strong>.</span><span class="lc-ex-vi">Hôm qua họ đã dọn dẹp nhà bếp à? – Không.</span></div>
    </div>

    <!-- Quiz 2 -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz 2 — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. ______ Tim busy last Friday? (A. Was | B. Were)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. Was</span><br>"Tim" số ít, quá khứ đơn → Was.</div></details>
      <details class="lc-quiz-item"><summary>2. Did they ______ late last night? (A. sleep | B. slept)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. sleep</span><br>Có trợ động từ "Did" → động từ giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>3. ______ it cold last year? – No, it wasn't. (A. Were | B. Was)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Was</span><br>"it" số ít → Was.</div></details>
      <details class="lc-quiz-item"><summary>4. ______ he wear his new suit yesterday? – Yes, he did. (A. Does | B. Did)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Did</span><br>"yesterday" → quá khứ đơn; câu trả lời dùng "did".</div></details>
    </div>

    <!-- Practice -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. James ______ at the party last night. (A. weren't | B. wasn't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. wasn't</span><br>"James" số ít → wasn't.</div></details>
      <details class="lc-quiz-item"><summary>2. ______ your parents in Paris in 2000? (A. Was | B. Were)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Were</span><br>"your parents" số nhiều → Were.</div></details>
      <details class="lc-quiz-item"><summary>3. My father ______ work at this factory in 2013. (A. didn't | B. doesn't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. didn't</span><br>"in 2013" là quá khứ đơn → didn't.</div></details>
      <details class="lc-quiz-item"><summary>4. Did your family ______ abroad last summer? (A. travel | B. travelled)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. travel</span><br>Sau "Did", động từ giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>5. My mother didn't ______ fresh fruits yesterday. (A. buy | B. bought)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. buy</span><br>Sau "didn't", động từ giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>6. ______ it snow last year? – No, it didn't. (A. Does | B. Did)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. Did</span><br>"last year" + trả lời "didn't" → Did.</div></details>
      <details class="lc-quiz-item"><summary>7. My son ______ mop the floor yesterday. (A. didn't | B. doesn't)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. didn't</span><br>"yesterday" → didn't.</div></details>
      <details class="lc-quiz-item"><summary>8. ______ your cousin see his doctor last week? (A. Did | B. Does)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. Did</span><br>"last week" → Did.</div></details>
      <details class="lc-quiz-item"><summary>9. ______ your brother-in-law come last night? – No, he didn't. (A. Did | B. Does)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. Did</span><br>"last night" + trả lời "didn't" → Did.</div></details>
      <details class="lc-quiz-item"><summary>10. Their daughter didn't ______ them yesterday. (A. call | B. called)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. call</span><br>Sau "didn't", động từ giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>11. I didn't ______ Henry last Sunday. (A. met | B. meet)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. meet</span><br>Sau "didn't", động từ giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>12. Did your son ______ his shoes yesterday? – Yes, he did. (A. leave | B. left)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. leave</span><br>Sau "Did", động từ giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>13. Did he ______ the bill last night? – Yes, he did. (A. pay | B. paid)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. pay</span><br>Sau "Did", động từ giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>14. My friend didn't ______ the contest. (A. won | B. win)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. win</span><br>Sau "didn't", động từ giữ nguyên.</div></details>
      <details class="lc-quiz-item"><summary>15. Did he ______ an ice cream last night? – No, he didn't. (A. eat | B. ate)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. eat</span><br>Sau "Did", động từ giữ nguyên.</div></details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card red">
        <h4>${_I.x} Phủ định</h4>
        <p>• To be: <strong>wasn't / weren't</strong></p>
        <p>• V thường: <strong>didn't + V (nguyên thể)</strong></p>
      </div>
      <div class="lc-summary-card blue">
        <h4>${_I.help} Nghi vấn</h4>
        <p>• To be: <strong>Was / Were + S...?</strong></p>
        <p>• V thường: <strong>Did + S + V (nguyên thể)?</strong></p>
      </div>
    </div>
  </div>
</div>
`,

// ─────────────────────────────────────────────────
// DAY 14: The Past Continuous Tense
// ─────────────────────────────────────────────────
14: `
<div class="lc">

  <!-- SECTION A: VOCABULARY & PRONUNCIATION -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">1. Common Verbs (Một số động từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">chat</span><span class="lc-vi">tán gẫu</span><span class="lc-ipa">/tʃæt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">fix</span><span class="lc-vi">sửa chữa</span><span class="lc-ipa">/fɪks/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">stop</span><span class="lc-vi">dừng lại</span><span class="lc-ipa">/stɒp/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">arrive</span><span class="lc-vi">đến</span><span class="lc-ipa">/əˈraɪv/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">change</span><span class="lc-vi">thay, thay đổi</span><span class="lc-ipa">/tʃeɪndʒ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">follow</span><span class="lc-vi">lắng nghe, theo dõi</span><span class="lc-ipa">/ˈfɒləʊ/</span></div>
    </div>

    <h3 class="lc-h3">2. Common Nouns (Một số danh từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">bicycle</span><span class="lc-vi">xe đạp</span><span class="lc-ipa">/ˈbaɪsɪkl/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">accident</span><span class="lc-vi">vụ tai nạn</span><span class="lc-ipa">/ˈæksɪdənt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">police</span><span class="lc-vi">cảnh sát</span><span class="lc-ipa">/pəˈliːs/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">clothes</span><span class="lc-vi">quần áo</span><span class="lc-ipa">/kləʊðz/, /kləʊz/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">game</span><span class="lc-vi">trò chơi</span><span class="lc-ipa">/ɡeɪm/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <h3 class="lc-h3">1. Cấu trúc thì quá khứ tiếp diễn</h3>
    <div class="lc-table-wrap">
      <table class="lc-table lc-table-grammar">
        <thead><tr><th>Thể</th><th>Công thức</th><th>Ví dụ</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>1.1. Khẳng định (+)</strong></td>
            <td class="lc-verb">I/She/He/It + was + V-ing<br>You/We/They + were + V-ing</td>
            <td>I <strong>was listening</strong> to music. (Lúc đó tôi đang nghe nhạc.)<br>They <strong>were working</strong>. (Lúc đó họ đang làm việc.)</td>
          </tr>
          <tr>
            <td><strong>1.2. Phủ định (−)</strong></td>
            <td class="lc-neg">I/She/He/It + was not (wasn't) + V-ing<br>You/We/They + were not (weren't) + V-ing</td>
            <td>I <strong>wasn't listening</strong> to music. (Lúc đó tôi không có đang nghe nhạc.)<br>They <strong>weren't working</strong>. (Lúc đó họ không có đang làm việc.)</td>
          </tr>
          <tr>
            <td><strong>1.3. Nghi vấn (?)</strong></td>
            <td class="lc-verb">Was + I/she/he/it + V-ing?<br>Were + you/we/they + V-ing?</td>
            <td><strong>Was</strong> he <strong>working</strong>? (Lúc đó anh ấy có đang làm việc không?)<br><strong>Were</strong> you <strong>studying</strong>? (Lúc đó bạn đang học à?)</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="lc-tip">
      <div class="lc-tip-icon">${_I.info}</div>
      <div class="lc-tip-text">
        <strong>Cách trả lời:</strong> Yes, I/she/he/it <strong>was</strong>. / Yes, you/we/they <strong>were</strong>. &nbsp;|&nbsp; No, I/she/he/it <strong>wasn't</strong>. / No, you/we/they <strong>weren't</strong>.
      </div>
    </div>

    <h3 class="lc-h3">2. Cách dùng thì quá khứ tiếp diễn</h3>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">
        <strong>① Diễn tả hành động xảy ra chính xác tại một thời điểm trong quá khứ:</strong><br>
        Trong câu sẽ có các trạng ngữ chỉ thời gian như <code>at 8.00 yesterday</code> (vào lúc 8 giờ hôm qua), <code>at 9.30 last night</code> (vào lúc 9 giờ 30 tối qua).<br>
        <em>I <strong>was watching</strong> TV at 7.30 last night.</em> (Hôm qua lúc 7.30, tôi đang xem TV.)<br><br>
        <strong>② Diễn tả hành động đang xảy ra thì có hành động khác xen vào (thường nối với nhau bởi ‘when’ (khi mà)):</strong><br>
        • Hành động <strong>đang xảy ra</strong> chia ở thì <strong>quá khứ tiếp diễn</strong> (was/were + V-ing)<br>
        • Hành động <strong>xen vào</strong> chia ở thì <strong>quá khứ đơn</strong> (V-ed/cột 2)<br>
        <em>When I <strong>was watching</strong> TV last night, he <strong>came</strong>.</em> (Tối qua, khi tôi đang xem TV thì anh ấy đến.)<br>
        <em>We <strong>were having</strong> dinner when they <strong>called</strong>.</em> (Chúng tôi đang ăn tối thì họ gọi tới.)
      </div>
    </div>

    <!-- Quiz -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. Tom ______ at 5.30 yesterday. (A. were running | B. was running)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. was running</span><br>"Tom" số ít + thời điểm xác định trong quá khứ → was running.</div></details>
      <details class="lc-quiz-item"><summary>2. He ______ his homework at 8.30 last night. (A. wasn't doing | B. didn't do)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. wasn't doing</span><br>"at 8.30 last night" → quá khứ tiếp diễn.</div></details>
      <details class="lc-quiz-item"><summary>3. When I ______, he called me. (A. was cooking | B. were cooking)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. was cooking</span><br>"I" đi với "was", diễn tả hành động đang xảy ra.</div></details>
      <details class="lc-quiz-item"><summary>4. He ______ breakfast when his father came home. (A. is having | B. was having)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. was having</span><br>Hành động đang xảy ra trong quá khứ khi bố về → was having.</div></details>
    </div>

    <!-- Practice -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. She ______ chatting at 8.00 last night. (A. was | B. were)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. was</span><br>"She" số ít → was.</div></details>
      <details class="lc-quiz-item"><summary>2. Were they ______ at 5.00 yesterday afternoon? (A. rest | B. resting)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. resting</span><br>Cấu trúc Were + S + V-ing? → resting.</div></details>
      <details class="lc-quiz-item"><summary>3. When he was fixing the bicycle, his friend ______. (A. come | B. came)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. came</span><br>Hành động xen vào chia quá khứ đơn → came.</div></details>
      <details class="lc-quiz-item"><summary>4. I ______ to school when I saw an accident. (A. was cycling | B. cycle)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. was cycling</span><br>Hành động đang xảy ra → was cycling.</div></details>
      <details class="lc-quiz-item"><summary>5. The police stopped him when he ______ to work. (A. was driving | B. drives)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. was driving</span><br>Hành động đang xảy ra khi cảnh sát chặn lại → was driving.</div></details>
      <details class="lc-quiz-item"><summary>6. Sam ______ her dog at 4.30 yesterday. (A. wasn't feeding | B. didn't feed)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. wasn't feeding</span><br>"at 4.30 yesterday" → quá khứ tiếp diễn.</div></details>
      <details class="lc-quiz-item"><summary>7. When he ______ games, his mother called. (A. was playing | B. is playing)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. was playing</span><br>Hành động đang xảy ra trong quá khứ → was playing.</div></details>
      <details class="lc-quiz-item"><summary>8. They were playing football when it ______. (A. rained | B. rains)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. rained</span><br>Hành động xen vào chia quá khứ đơn → rained.</div></details>
      <details class="lc-quiz-item"><summary>9. He ______ these plants at 9.00 yesterday morning. (A. watered | B. was watering)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. was watering</span><br>"at 9.00 yesterday morning" → quá khứ tiếp diễn.</div></details>
      <details class="lc-quiz-item"><summary>10. ______ you making a cake at 4.30 yesterday afternoon? (A. Were | B. Did)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. Were</span><br>Cấu trúc Were + you + V-ing? → Were.</div></details>
      <details class="lc-quiz-item"><summary>11. When he ______ his clothes, his father came home. (A. changes | B. was changing)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. was changing</span><br>Hành động đang xảy ra → was changing.</div></details>
      <details class="lc-quiz-item"><summary>12. They ______ the story when she came. (A. were following | B. follow)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. were following</span><br>Hành động đang xảy ra → were following.</div></details>
      <details class="lc-quiz-item"><summary>13. The baby ______ when we were watching TV. (A. cried | B. is crying)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. cried</span><br>Hành động xen vào chia quá khứ đơn → cried.</div></details>
      <details class="lc-quiz-item"><summary>14. At 2.00 yesterday afternoon, I ______ the kitchen. (A. didn't clean | B. wasn't cleaning)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. wasn't cleaning</span><br>"At 2.00 yesterday afternoon" → quá khứ tiếp diễn.</div></details>
      <details class="lc-quiz-item"><summary>15. Last night, we ______ when they arrived. (A. were singing | B. are singing)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. were singing</span><br>Hành động đang xảy ra trong quá khứ → were singing.</div></details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card blue">
        <h4>${_I.clock} Công thức</h4>
        <p>• S + <strong>was / were (+ not) + V-ing</strong></p>
        <p>• <strong>Was / Were</strong> + S + V-ing?</p>
      </div>
      <div class="lc-summary-card green">
        <h4>${_I.clock} Cách dùng</h4>
        <p>• Tại giờ cụ thể trong QK (<em>at 8.00 yesterday</em>)</p>
        <p>• Đang diễn ra (<strong>was/were + V-ing</strong>) + hành động xen vào (<strong>V-ed/cột 2</strong>)</p>
      </div>
    </div>
  </div>
</div>
`,

// ─────────────────────────────────────────────────
// DAY 15: The Present Perfect Tense
// ─────────────────────────────────────────────────
15: `
<div class="lc">

  <!-- SECTION A: VOCABULARY & PRONUNCIATION -->
  <div class="lc-section">
    <div class="lc-section-num">A</div>
    <h2 class="lc-h2">Vocabulary & Pronunciation</h2>

    <h3 class="lc-h3">1. Common Verbs (Một số động từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">receive</span><span class="lc-vi">nhận được</span><span class="lc-ipa">/rɪˈsiːv/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">search</span><span class="lc-vi">tìm kiếm</span><span class="lc-ipa">/sɜːtʃ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">marry</span><span class="lc-vi">kết hôn</span><span class="lc-ipa">/ˈmæri/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">lose</span><span class="lc-vi">mất</span><span class="lc-ipa">/luːz/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">paint</span><span class="lc-vi">sơn</span><span class="lc-ipa">/peɪnt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">smoke</span><span class="lc-vi">hút thuốc</span><span class="lc-ipa">/sməʊk/</span></div>
    </div>

    <h3 class="lc-h3">2. Common Nouns (Một số danh từ thông dụng)</h3>
    <div class="lc-vocab-grid">
      <div class="lc-vocab-item"><span class="lc-en">match</span><span class="lc-vi">trận đấu</span><span class="lc-ipa">/mætʃ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">song</span><span class="lc-vi">bài hát</span><span class="lc-ipa">/sɒŋ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">essay</span><span class="lc-vi">bài luận</span><span class="lc-ipa">/ˈeseɪ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">minute</span><span class="lc-vi">phút</span><span class="lc-ipa">/ˈmɪnɪt/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">key</span><span class="lc-vi">chìa khoá</span><span class="lc-ipa">/kiː/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">message</span><span class="lc-vi">tin nhắn</span><span class="lc-ipa">/ˈmesɪdʒ/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">time</span><span class="lc-vi">lần</span><span class="lc-ipa">/taɪm/</span></div>
      <div class="lc-vocab-item"><span class="lc-en">watch</span><span class="lc-vi">đồng hồ</span><span class="lc-ipa">/wɒtʃ/</span></div>
    </div>
  </div>

  <!-- SECTION B: GRAMMAR -->
  <div class="lc-section">
    <div class="lc-section-num">B</div>
    <h2 class="lc-h2">Grammar Rules & Practice</h2>

    <h3 class="lc-h3">1. Cấu trúc thì hiện tại hoàn thành</h3>
    <div class="lc-table-wrap">
      <table class="lc-table lc-table-grammar">
        <thead><tr><th>Thể</th><th>Công thức</th><th>Viết tắt & Trả lời ngắn</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>1.1. Khẳng định (+)</strong></td>
            <td class="lc-verb">I/You/We/They + have + V(ed/cột 3)<br>She/He/It + has + V(ed/cột 3)</td>
            <td>* Lưu ý: Ta có thể viết <code>have</code> là <strong>‘ve</strong></td>
          </tr>
          <tr>
            <td><strong>1.2. Phủ định (−)</strong></td>
            <td class="lc-neg">I/You/We/They + have not + V(ed/cột 3)<br>She/He/It + has not + V(ed/cột 3)</td>
            <td>* Lưu ý: <code>have not</code> → <strong>haven't</strong><br><code>has not</code> → <strong>hasn't</strong></td>
          </tr>
          <tr>
            <td><strong>1.3. Nghi vấn (?)</strong></td>
            <td class="lc-verb">Have + I/you/we/they + V(ed/cột 3)?<br>Has + she/he/it + V(ed/cột 3)?</td>
            <td>Yes, I/you/we/they <strong>have</strong>. / Yes, she/he/it <strong>has</strong>.<br>No, I/you/we/they <strong>haven't</strong>. / No, she/he/it <strong>hasn't</strong>.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 class="lc-h3">2. Cách chia động từ</h3>
    <div class="lc-rule">
      <div class="lc-rule-icon">${_I.rule}</div>
      <div class="lc-rule-text">
        Trong thì hiện tại hoàn thành, với các động từ có quy tắc, ta thêm <strong>-ed</strong>. Với các động từ bất quy tắc, ta đưa về <strong>cột 3 (quá khứ phân từ)</strong>.
      </div>
    </div>
    <h4 class="lc-h4">Bảng 45 động từ bất quy tắc (V1 – V2 – V3)</h4>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>V1 (Gốc)</th><th>V2 (Quá khứ)</th><th>V3 (Quá khứ phân từ)</th><th>V1 (Gốc)</th><th>V2 (Quá khứ)</th><th>V3 (Quá khứ phân từ)</th></tr></thead>
        <tbody>
          <tr><td>be</td><td>was/were</td><td><strong>been</strong></td><td>leave</td><td>left</td><td><strong>left</strong></td></tr>
          <tr><td>begin</td><td>began</td><td><strong>begun</strong></td><td>make</td><td>made</td><td><strong>made</strong></td></tr>
          <tr><td>break</td><td>broke</td><td><strong>broken</strong></td><td>meet</td><td>met</td><td><strong>met</strong></td></tr>
          <tr><td>bring</td><td>brought</td><td><strong>brought</strong></td><td>pay</td><td>paid</td><td><strong>paid</strong></td></tr>
          <tr><td>buy</td><td>bought</td><td><strong>bought</strong></td><td>run</td><td>ran</td><td><strong>run</strong></td></tr>
          <tr><td>choose</td><td>chose</td><td><strong>chosen</strong></td><td>say</td><td>said</td><td><strong>said</strong></td></tr>
          <tr><td>come</td><td>came</td><td><strong>come</strong></td><td>sell</td><td>sold</td><td><strong>sold</strong></td></tr>
          <tr><td>cost</td><td>cost</td><td><strong>cost</strong></td><td>send</td><td>sent</td><td><strong>sent</strong></td></tr>
          <tr><td>cut</td><td>cut</td><td><strong>cut</strong></td><td>see</td><td>saw</td><td><strong>seen</strong></td></tr>
          <tr><td>do</td><td>did</td><td><strong>done</strong></td><td>sit</td><td>sat</td><td><strong>sat</strong></td></tr>
          <tr><td>draw</td><td>drew</td><td><strong>drawn</strong></td><td>sleep</td><td>slept</td><td><strong>slept</strong></td></tr>
          <tr><td>drive</td><td>drove</td><td><strong>driven</strong></td><td>speak</td><td>spoke</td><td><strong>spoken</strong></td></tr>
          <tr><td>eat</td><td>ate</td><td><strong>eaten</strong></td><td>spend</td><td>spent</td><td><strong>spent</strong></td></tr>
          <tr><td>feel</td><td>felt</td><td><strong>felt</strong></td><td>stand</td><td>stood</td><td><strong>stood</strong></td></tr>
          <tr><td>find</td><td>found</td><td><strong>found</strong></td><td>take</td><td>took</td><td><strong>taken</strong></td></tr>
          <tr><td>get</td><td>got</td><td><strong>got / gotten</strong></td><td>teach</td><td>taught</td><td><strong>taught</strong></td></tr>
          <tr><td>give</td><td>gave</td><td><strong>given</strong></td><td>tell</td><td>told</td><td><strong>told</strong></td></tr>
          <tr><td>go</td><td>went</td><td><strong>gone</strong></td><td>think</td><td>thought</td><td><strong>thought</strong></td></tr>
          <tr><td>have</td><td>had</td><td><strong>had</strong></td><td>understand</td><td>understood</td><td><strong>understood</strong></td></tr>
          <tr><td>hear</td><td>heard</td><td><strong>heard</strong></td><td>wear</td><td>wore</td><td><strong>worn</strong></td></tr>
          <tr><td>hold</td><td>held</td><td><strong>held</strong></td><td>win</td><td>won</td><td><strong>won</strong></td></tr>
          <tr><td>keep</td><td>kept</td><td><strong>kept</strong></td><td>write</td><td>wrote</td><td><strong>written</strong></td></tr>
          <tr><td>know</td><td>knew</td><td><strong>known</strong></td><td></td><td></td><td></td></tr>
        </tbody>
      </table>
    </div>
    <div class="lc-examples">
      <div class="lc-example"><span class="lc-ex-en">I <strong>have called</strong> him.</span><span class="lc-ex-vi">Tôi vừa gọi cho anh ấy.</span></div>
      <div class="lc-example"><span class="lc-ex-en">They <strong>have won</strong> the match.</span><span class="lc-ex-vi">Họ vừa giành chiến thắng trận đấu.</span></div>
      <div class="lc-example"><span class="lc-ex-en">He <strong>has done</strong> his homework.</span><span class="lc-ex-vi">Anh ấy vừa mới hoàn thành xong bài tập về nhà.</span></div>
    </div>

    <h3 class="lc-h3">3. Cách dùng thì hiện tại hoàn thành</h3>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Cách dùng</th><th>Ví dụ</th></tr></thead>
        <tbody>
          <tr><td>Diễn tả hành động xảy ra trong quá khứ và kéo dài tới hiện tại</td><td>I <strong>have lived</strong> in Ha Noi for 2 years. (Tôi sống ở Hà Nội được 2 năm rồi.)</td></tr>
          <tr><td>Diễn tả sự việc vừa mới xảy ra, không có thời gian cụ thể</td><td>I <strong>have just finished</strong> my homework. (Tôi vừa mới hoàn thành xong bài tập về nhà.)</td></tr>
          <tr><td>Diễn tả trải nghiệm cho tới hiện tại</td><td>I <strong>have seen</strong> that movie before. (Tôi đã xem bộ phim đó rồi.)</td></tr>
          <tr><td>Diễn tả sự việc xảy ra trong quá khứ nhưng kết quả vẫn còn ở hiện tại</td><td>She <strong>has broken</strong> her leg. (Cô ấy bị gãy chân.) (Tới giờ chân cô ấy vẫn chưa lành.)</td></tr>
        </tbody>
      </table>
    </div>

    <h3 class="lc-h3">4. Dấu hiệu nhận biết</h3>
    <div class="lc-table-wrap">
      <table class="lc-table">
        <thead><tr><th>Dấu hiệu</th><th>Ý nghĩa & Vị trí</th><th>Ví dụ</th></tr></thead>
        <tbody>
          <tr><td><strong>for + khoảng thời gian</strong></td><td>for 2 years (được 2 năm rồi), for one month (được 1 tháng rồi)</td><td>I <strong>have read</strong> this book for 2 weeks. (Tôi đọc cuốn sách này được 2 tuần rồi.)</td></tr>
          <tr><td><strong>since + mốc thời gian</strong></td><td>since 1999 (từ năm 1999), since 2015 (từ năm 2015)</td><td>I <strong>have lived</strong> here since 2018. (Tôi đã sống ở đây từ năm 2018.)</td></tr>
          <tr><td><strong>recently</strong></td><td>gần đây (đặt giữa have/has và V-ed/cột 3 hoặc ở cuối câu)</td><td>He <strong>has recently bought</strong> a new car. (Gần đây anh ấy đã mua một chiếc ô tô mới.)</td></tr>
          <tr><td><strong>just</strong></td><td>vừa mới (đặt giữa have/has và V-ed/cột 3)</td><td>They <strong>have just finished</strong> cooking. (Họ vừa nấu ăn xong.)</td></tr>
          <tr><td><strong>already</strong></td><td>đã (đặt giữa have/has và V-ed/cột 3)</td><td>We <strong>have already done</strong> the housework. (Chúng tôi đã làm xong công việc nhà.)</td></tr>
          <tr><td><strong>ever</strong></td><td>từng (đặt giữa have/has và V-ed/cột 3)</td><td>I <strong>have ever heard</strong> this song before. (Tôi từng nghe bài hát này rồi.)</td></tr>
          <tr><td><strong>never</strong></td><td>chưa từng (đặt giữa have/has và V-ed/cột 3)</td><td>He <strong>has never been</strong> to New York. (Anh ấy chưa từng đặt chân tới New York.)</td></tr>
          <tr><td><strong>yet</strong></td><td>chưa, vẫn chưa (dùng trong thể phủ định hoặc thể nghi vấn)</td><td>I <strong>haven't cleaned</strong> the kitchen yet. (Tôi vẫn chưa lau dọn nhà bếp.)<br><strong>Have</strong> you <strong>eaten</strong> yet? (Bạn ăn gì chưa?)</td></tr>
        </tbody>
      </table>
    </div>

    <!-- Quiz -->
    <div class="lc-quiz-group">
      <div class="lc-quiz-header">${_I.quiz} Quiz — Lựa chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. They ______ lived in Paris for 2 years. (A. have | B. has)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. have</span><br>"They" số nhiều → have.</div></details>
      <details class="lc-quiz-item"><summary>2. ______ she heard the story yet? (A. Has | B. Have)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. Has</span><br>"she" số ít → Has.</div></details>
      <details class="lc-quiz-item"><summary>3. We ______ at this factory since 2020. (A. worked | B. have worked)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. have worked</span><br>"since 2020" → thì hiện tại hoàn thành.</div></details>
      <details class="lc-quiz-item"><summary>4. I ______ dinner yet. (A. haven't had | B. didn't have)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. haven't had</span><br>"yet" → thì hiện tại hoàn thành phủ định.</div></details>
    </div>

    <!-- Practice -->
    <div class="lc-quiz-group" style="background:#fff;border-color:var(--accent);">
      <div class="lc-quiz-header" style="color:var(--accent-navy)">${_I.target} PRACTICE — Chọn đáp án đúng</div>
      <details class="lc-quiz-item"><summary>1. I ______ just read her essay. (A. have | B. has)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. have</span><br>"I" đi với "have".</div></details>
      <details class="lc-quiz-item"><summary>2. My cousin ______ stayed in my flat for 2 days. (A. has | B. have)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. has</span><br>"My cousin" số ít → has.</div></details>
      <details class="lc-quiz-item"><summary>3. They ______ since 2015. (A. married | B. have married)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. have married</span><br>"since 2015" → hiện tại hoàn thành.</div></details>
      <details class="lc-quiz-item"><summary>4. She ______ for her book for 20 minutes. (A. has searched | B. have searched)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. has searched</span><br>"She" số ít → has searched.</div></details>
      <details class="lc-quiz-item"><summary>5. He ______ her message yet. (A. haven't received | B. hasn't received)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. hasn't received</span><br>"He" số ít → hasn't received.</div></details>
      <details class="lc-quiz-item"><summary>6. I ______ my key. (A. have lost | B. has lot)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. have lost</span><br>"I" + have; cột 3 của "lose" là "lost".</div></details>
      <details class="lc-quiz-item"><summary>7. Have you ______ to Viet Nam? (A. been | B. were)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. been</span><br>Cột 3 của "be" là "been".</div></details>
      <details class="lc-quiz-item"><summary>8. Tom ______ just ______ me a message. (A. has - sent | B. have - sent)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. has - sent</span><br>"Tom" số ít → has - sent.</div></details>
      <details class="lc-quiz-item"><summary>9. My father ______ already ______ the wall. (A. have - painted | B. has - painted)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. has - painted</span><br>"My father" số ít → has - painted.</div></details>
      <details class="lc-quiz-item"><summary>10. She ______ yet. (A. hasn't slept | B. doesn't sleep)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. hasn't slept</span><br>"yet" → hiện tại hoàn thành → hasn't slept.</div></details>
      <details class="lc-quiz-item"><summary>11. My son ______ his essay for 2 hours. (A. types | B. has typed)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: B. has typed</span><br>"for 2 hours" → hiện tại hoàn thành.</div></details>
      <details class="lc-quiz-item"><summary>12. Sophia ______ in hospital 3 times this year. (A. has been | B. was)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. has been</span><br>"3 times this year" (trải nghiệm tới hiện tại) → has been.</div></details>
      <details class="lc-quiz-item"><summary>13. My uncle ______ for 30 years. (A. has smoked | B. is smoking)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. has smoked</span><br>"for 30 years" → hiện tại hoàn thành.</div></details>
      <details class="lc-quiz-item"><summary>14. My mother ______ never ______ abroad. (A. has - travelled | B. was - travelling)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. has - travelled</span><br>"never" (trải nghiệm) → hiện tại hoàn thành.</div></details>
      <details class="lc-quiz-item"><summary>15. John ______ this watch since 2017. (A. has worn | B. wore)</summary><div class="lc-quiz-ans"><span class="lc-badge-correct">Đáp án: A. has worn</span><br>"since 2017" → hiện tại hoàn thành.</div></details>
    </div>
  </div>

  <!-- SECTION C: SUMMARY -->
  <div class="lc-section">
    <div class="lc-section-num">C</div>
    <h2 class="lc-h2">Quick Summary</h2>
    <div class="lc-summary-grid">
      <div class="lc-summary-card green">
        <h4>${_I.rule} Công thức</h4>
        <p>• S + <strong>have / has (+ not) + V(ed/cột 3)</strong></p>
        <p>• <strong>Have / Has</strong> + S + V(ed/cột 3)?</p>
      </div>
      <div class="lc-summary-card blue">
        <h4>${_I.search} Dấu hiệu</h4>
        <p>• <strong>for</strong> + khoảng TG | <strong>since</strong> + mốc TG</p>
        <p>• just, already, recently, ever, never, <strong>yet</strong></p>
      </div>
    </div>
  </div>
</div>
`

};


const QUICK_OVERVIEW = {
  '1_4': `
  <div class="lc-overview">
    <div class="lc-ov-title">${_I.tip}<span>Tổng hợp nhanh — Nền tảng câu cơ bản (Days 1–4)</span></div>
    <div class="lc-summary-grid">
      <div class="lc-summary-card blue">
        <h4>${_I.check} To Be &amp; Mạo từ (Day 1–2)</h4>
        <p>• <strong>I am</strong> | <strong>You/We/They are</strong> | <strong>She/He/It is</strong></p>
        <p>• Phủ định: <code>am not</code> (không viết tắt), <code>isn't</code>, <code>aren't</code></p>
        <p>• Nghi vấn: <strong>Am/Is/Are + S...?</strong> (Yes không viết tắt)</p>
        <p>• <strong>an</strong> + nguyên âm IPA | <strong>a</strong> + phụ âm IPA</p>
        <p>• Số nhiều: <code>-s</code> | <code>x,s,sh,ch,o + es</code> | <code>phụ âm+y &rarr; ies</code> | <em>man&rarr;men, child&rarr;children</em></p>
      </div>
      <div class="lc-summary-card green">
        <h4>${_I.help} Từ để hỏi &amp; Chỉ định (Day 2–4)</h4>
        <p>• <strong>This/That + is</strong> | <strong>These/Those + are</strong> | <strong>Here/There + is/are</strong></p>
        <p>• <strong>Who</strong> (người) | <strong>What</strong> (vật) | <strong>Where</strong> (nơi chốn) | <strong>When</strong> (thời gian)</p>
        <p>• Hỏi <em>this/that</em> &rarr; <strong>It is...</strong> | Hỏi <em>these/those</em> &rarr; <strong>They are...</strong></p>
      </div>
      <div class="lc-summary-card red">
        <h4>${_I.clock} Giới từ In / On / At (Day 4)</h4>
        <p>• Địa điểm: <strong>in</strong> (bên trong: park, kitchen, garden) | <strong>on</strong> (bề mặt: table, wall, floor, sofa) | <strong>at</strong> (điểm nhỏ: home, school, work, station, airport)</p>
        <p>• Thời gian: <strong>in</strong> + buổi | <strong>on</strong> + thứ (Monday–Sunday) | <strong>at</strong> + giờ / noon / night / midnight</p>
      </div>
    </div>
  </div>`,

  '5_15': `
  <div class="lc-overview">
    <div class="lc-ov-title">${_I.tip}<span>Tổng hợp nhanh — Tất cả các Thì Hiện Tại (Days 5–8, 10–11, 15)</span></div>
    <div class="lc-summary-grid">
      <div class="lc-summary-card green">
        <h4>${_I.check} Hiện tại đơn (Days 5–8)</h4>
        <p>• To be: <strong>am / is / are (+ not)</strong> | V thường: <strong>V</strong> hoặc <strong>V(s/es)</strong></p>
        <p>• Phủ định / Hỏi: <strong>don't / doesn't + V</strong> | <strong>Do / Does + S + V?</strong></p>
        <p>• Dùng: thói quen, sự thật hiển nhiên, lịch trình, sở thích</p>
        <p>• Dấu hiệu: <em>every day/week/month, once a week, always, usually, often, sometimes, hardly, never</em></p>
      </div>
      <div class="lc-summary-card blue">
        <h4>${_I.clock} Hiện tại tiếp diễn (Days 10–11)</h4>
        <p>• Công thức: <strong>S + am / is / are (+ not) + V-ing</strong> | <strong>Am/Is/Are + S + V-ing?</strong></p>
        <p>• Dùng: đang xảy ra lúc nói hoặc kế hoạch tương lai</p>
        <p>• Dấu hiệu: <em>now, right now, at the moment, at present, Look!, Listen!</em></p>
        <p>• Không chia V-ing: <em>like, enjoy, love, hate, think, believe, understand, know, want</em></p>
      </div>
      <div class="lc-summary-card red">
        <h4>${_I.rule} Hiện tại hoàn thành (Day 15)</h4>
        <p>• Công thức: <strong>S + have / has (+ not) + V(ed / cột 3)</strong></p>
        <p>• Dùng: kéo dài tới hiện tại, vừa mới xảy ra, trải nghiệm, kết quả còn ở hiện tại</p>
        <p>• Dấu hiệu: <em>for + khoảng TG, since + mốc TG, just, already, recently, ever, never, yet</em></p>
      </div>
    </div>
  </div>`,

  '12_14': `
  <div class="lc-overview">
    <div class="lc-ov-title">${_I.tip}<span>Tổng hợp nhanh — Tất cả các Thì Quá Khứ (Days 12–14)</span></div>
    <div class="lc-summary-grid">
      <div class="lc-summary-card blue">
        <h4>${_I.check} Quá khứ đơn (Days 12–13)</h4>
        <p>• To be: <strong>was</strong> (I/She/He/It) | <strong>were</strong> (You/We/They)</p>
        <p>• V thường: <strong>V-ed / V cột 2</strong> | Phủ định: <strong>didn't + V</strong> | Hỏi: <strong>Did + S + V?</strong></p>
        <p>• Dấu hiệu: <em>yesterday, last night/week/month/year, ... ago, in + năm quá khứ</em></p>
      </div>
      <div class="lc-summary-card green">
        <h4>${_I.clock} Quá khứ tiếp diễn (Day 14)</h4>
        <p>• Công thức: <strong>S + was / were (+ not) + V-ing</strong> | <strong>Was / Were + S + V-ing?</strong></p>
        <p>• Tại giờ cụ thể trong QK: <em>at 8.00 yesterday, at 9.30 last night</em></p>
        <p>• Hành động đang xảy ra (<strong>was/were + V-ing</strong>) + hành động xen vào (<strong>V-ed/cột 2</strong>) nối bằng <code>when</code></p>
      </div>
    </div>
  </div>`,

  '16_17': `
  <div class="lc-overview">
    <div class="lc-ov-title">${_I.tip}<span>Tổng hợp nhanh — Tất cả các Thì Tương Lai (Days 16–17)</span></div>
    <div class="lc-summary-grid">
      <div class="lc-summary-card blue">
        <h4>${_I.clock} Tương lai đơn (Day 16)</h4>
        <p>• Công thức: <strong>S + will ('ll) + V</strong> | Phủ định: <strong>won't + V</strong> | Hỏi: <strong>Will + S + V?</strong></p>
        <p>• Dùng: dự đoán/niềm tin (<em>I think, I believe, I'm sure</em>) hoặc quyết định ngay lúc nói</p>
        <p>• Dấu hiệu: <em>today, tomorrow, tonight, next week/month/year, in the future, soon</em></p>
      </div>
      <div class="lc-summary-card green">
        <h4>${_I.rule} Tương lai hoàn thành (Day 17)</h4>
        <p>• Công thức: <strong>S + will have + V(ed / cột 3)</strong> | Phủ định: <strong>won't have + V3</strong></p>
        <p>• Dùng: hành động sẽ hoàn tất <strong>trước</strong> một mốc thời gian trong tương lai</p>
        <p>• Dấu hiệu: <em>by + mốc TG (by 8.00, by then, by next week)</em>, <em>next week/month + for + khoảng TG</em></p>
      </div>
    </div>
  </div>`,

  '26_28': `
  <div class="lc-overview">
    <div class="lc-ov-title">${_I.tip}<span>Tổng hợp nhanh — Bảng đối chiếu 3 Câu Điều Kiện (Days 26–28)</span></div>
    <div class="lc-summary-grid">
      <div class="lc-summary-card green">
        <h4>${_I.check} Loại 1 — Có thật ở hiện tại/tương lai (Day 26)</h4>
        <p>• <strong>If + S + V (Hiện tại đơn), S + will / can / should + V</strong></p>
        <p>• Thay <em>If</em>: <strong>Unless</strong> (= if...not), <strong>in case</strong> (phòng khi), <strong>as long as</strong> (miễn là)</p>
      </div>
      <div class="lc-summary-card blue">
        <h4>${_I.info} Loại 2 — Không có thật ở hiện tại (Day 27)</h4>
        <p>• <strong>If + S + V (Quá khứ đơn / were), S + would / could + V</strong></p>
        <p>• Lưu ý: To be ở mệnh đề If luôn chia là <strong>were</strong> với tất cả các ngôi</p>
      </div>
      <div class="lc-summary-card red">
        <h4>${_I.clock} Loại 3 — Không có thật trong quá khứ (Day 28)</h4>
        <p>• <strong>If + S + had + V(ed / cột 3), S + would / could + have + V(ed / cột 3)</strong></p>
        <p>• Diễn tả giả thiết trái với sự việc đã xảy ra trong quá khứ</p>
      </div>
    </div>
  </div>`
};
