'use strict';

// ===================================================
// DATA — Full curriculum extracted from Pink Python PDF
// ===================================================

const CHAPTERS = [
  {
    id: 0, title: 'مقدمة عن Python', desc: 'تعرف شنو هي Python وليش هي أفضل لغة تبدأ بيها', icon: '🐍',
    color: 'linear-gradient(135deg, #ff78a0, #d4547a)',
    lessons: [
      { id: 'l0-1', title: 'شنو هي Python؟', duration: '10 دقائق', difficulty: 'مبتدئ', content: `
<h3>شنو هي Python؟ 🐍</h3>
<p>Python هي لغة برمجة عالية المستوى (High-Level Programming Language) مصممة للأغراض العامة. اتعملت من Guido Van Rossum بسنة 1989 وانطلقت للعالم سنة 1991.</p>
<p>هسه لو سألتني: "ليش أتعلم Python؟" — الجواب بسيط: لأنها <span class="highlight">portable</span> (تشتغل على كل الأجهزة)، <span class="highlight">easy-to-read</span> (سهلة القراية)، و<span class="highlight">easy-to-learn</span> (سهلة التعلم).</p>
<div class="note-box"><strong>💡 معلومة:</strong> Python هسه بالمرتبة الأولى أو الثانية على Tiobe Index وGitHub — يعني أكثر لغة مطلوبة بسوق العمل!</div>
<h3>تشتغل على:</h3>
<p>Windows ✓ | Linux ✓ | iOS/Android ✓ | Online ✓</p>
<h3>تُستخدم في:</h3>
<p>Desktop Apps • Web Apps • Mobile • Web Scraping • Machine Learning & AI • Networking • Raspberry Pi</p>
<div class="code-block">
  <div class="code-block-header"><span class="cb-filename">hello.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
  <pre><span class="py-cm"># أول كود بالبايثون</span>
<span class="py-fn">print</span>(<span class="py-str">"Hello World ^_^"</span>)
<span class="py-fn">print</span>(<span class="py-str">"أهلاً بالبايثون! 🐍"</span>)</pre>
</div>` },
      { id: 'l0-2', title: 'Python 2 أم Python 3؟', duration: '5 دقائق', difficulty: 'مبتدئ', content: `
<h3>Python 2 مقابل Python 3</h3>
<p>في نوعين من Python — 2.x و 3.x. هسه السؤال: أي واحد أتعلم؟</p>
<div class="warning-box">⚠️ <strong>Python 2 انتهى رسمياً سنة 2020</strong> — لا تضيع وقتك فيه. تعلم Python 3 فقط!</div>
<p>بالاختصار: Python 2.x is legacy, Python 3.x is the present and future of the language</p>
<h3>شنو هو IDLE؟</h3>
<p>IDLE هو <span class="highlight">Integrated Development and Learning Environment</span> — البيئة المدمجة اللي تجي مع Python. يحتوي على: Code Editor + Interactive Interpreter + Debugger</p>
<div class="tip-box">💡 <strong>بديل ممتاز:</strong> VS Code مع إضافة Python — هذا اللي يستخدمه معظم المحترفين!</div>` },
      { id: 'l0-3', title: 'Interactive Mode والكود الأول', duration: '8 دقائق', difficulty: 'مبتدئ', content: `
<h3>Interactive Mode — الوضع التفاعلي</h3>
<p>Python عندها وضع تفاعلي تكتب فيه الأوامر مباشرة وتشوف النتيجة فوراً. تفتحه من CMD بكتابة <span class="highlight">python</span>.</p>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">interactive.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-fn">print</span>(<span class="py-str">"مرحبا يا عراق! 🇮🇶"</span>)
<span class="py-fn">print</span>(<span class="py-str">"بدأنا رحلة البايثون"</span>)
name = <span class="py-str">"علي"</span>
<span class="py-fn">print</span>(<span class="py-str">f"أهلاً {name}!"</span>)</pre>
</div>
<div class="note-box">📝 الملف لازم يكون بامتداد <strong>.py</strong> — هذا الامتداد الرسمي لملفات Python.</div>` }
    ]
  },
  {
    id: 1, title: 'أساسيات Python', desc: 'العمليات، أنواع البيانات، المتغيرات والأوامر الأساسية', icon: '⚙️',
    color: 'linear-gradient(135deg, #4f9cf9, #3b82f6)',
    lessons: [
      { id: 'l1-1', title: 'العمليات الحسابية', duration: '12 دقائق', difficulty: 'مبتدئ', content: `
<h3>Arithmetic Operators — العمليات الحسابية</h3>
<p>Python تشتغل مثل آلة حاسبة — تكتب العملية وتطلعلك النتيجة مباشرة.</p>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">arithmetic.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-fn">print</span>(<span class="py-num">5</span> + <span class="py-num">5</span>)    <span class="py-cm"># جمع = 10</span>
<span class="py-fn">print</span>(<span class="py-num">5</span> * <span class="py-num">5</span>)    <span class="py-cm"># ضرب = 25</span>
<span class="py-fn">print</span>(<span class="py-num">5</span> - <span class="py-num">5</span>)    <span class="py-cm"># طرح = 0</span>
<span class="py-fn">print</span>(<span class="py-num">10</span> / <span class="py-num">5</span>)   <span class="py-cm"># قسمة = 2.0</span>
<span class="py-fn">print</span>(<span class="py-num">5</span> % <span class="py-num">2</span>)    <span class="py-cm"># باقي القسمة = 1</span>
<span class="py-fn">print</span>(<span class="py-num">5</span> ** <span class="py-num">2</span>)   <span class="py-cm"># أس = 25</span>
<span class="py-fn">print</span>(<span class="py-num">3</span> + <span class="py-num">2</span> * <span class="py-num">4</span> ** <span class="py-num">2</span> - <span class="py-num">30</span> / <span class="py-num">2</span>)  <span class="py-cm"># = 20.0</span></pre>
</div>
<div class="note-box">📐 <strong>أولوية العمليات:</strong> الأقواس أولاً، ثم ** (أس)، ثم * و/، ثم + و-</div>` },
      { id: 'l1-2', title: 'عمليات المقارنة', duration: '10 دقائق', difficulty: 'مبتدئ', content: `
<h3>Comparison Operators — عمليات المقارنة</h3>
<p>هذي العمليات تقارن بين قيمتين وترجع إما <span class="highlight">True</span> أو <span class="highlight">False</span>.</p>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">comparison.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-fn">print</span>(<span class="py-num">5</span> == <span class="py-num">5</span>)   <span class="py-cm"># يساوي    → True</span>
<span class="py-fn">print</span>(<span class="py-num">5</span> != <span class="py-num">4</span>)   <span class="py-cm"># لا يساوي → True</span>
<span class="py-fn">print</span>(<span class="py-num">5</span> &lt; <span class="py-num">6</span>)    <span class="py-cm"># أقل من   → True</span>
<span class="py-fn">print</span>(<span class="py-num">5</span> &gt; <span class="py-num">7</span>)    <span class="py-cm"># أكبر من  → False</span>
<span class="py-fn">print</span>(<span class="py-num">3</span> &lt;= <span class="py-num">5</span>)   <span class="py-cm"># أقل أو يساوي → True</span>
<span class="py-fn">print</span>(<span class="py-num">2</span>*<span class="py-num">3</span>+<span class="py-num">4</span>*<span class="py-num">5</span> == <span class="py-num">15</span>*<span class="py-num">2</span>-<span class="py-num">4</span>)  <span class="py-cm"># True</span></pre>
</div>` },
      { id: 'l1-3', title: 'العمليات المنطقية', duration: '12 دقائق', difficulty: 'مبتدئ', content: `
<h3>Logical Operations — العمليات المنطقية</h3>
<p>Python عندها ثلاث عمليات منطقية: <span class="highlight">and</span>, <span class="highlight">or</span>, <span class="highlight">not</span></p>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">logical.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-fn">print</span>(<span class="py-kw">True</span> and <span class="py-kw">True</span>)    <span class="py-cm"># True</span>
<span class="py-fn">print</span>(<span class="py-kw">True</span> and <span class="py-kw">False</span>)   <span class="py-cm"># False</span>
<span class="py-fn">print</span>(<span class="py-kw">False</span> or <span class="py-kw">True</span>)    <span class="py-cm"># True</span>
<span class="py-fn">print</span>(not <span class="py-kw">True</span>)          <span class="py-cm"># False</span>

<span class="py-cm"># مثال مركب</span>
x = <span class="py-num">5</span>; y = <span class="py-str">'hello'</span>
<span class="py-fn">print</span>(x==<span class="py-num">5</span> and <span class="py-fn">len</span>(y)==<span class="py-num">5</span>)  <span class="py-cm"># True</span>
<span class="py-fn">print</span>(<span class="py-num">5</span>+<span class="py-num">3</span> &lt; <span class="py-num">4</span>-<span class="py-num">1</span> or <span class="py-num">3</span>*<span class="py-num">4</span> == <span class="py-num">2</span>*<span class="py-num">6</span>)  <span class="py-cm"># True</span></pre>
</div>` },
      { id: 'l1-4', title: 'المتغيرات (Variables)', duration: '15 دقائق', difficulty: 'مبتدئ', content: `
<h3>Variables — المتغيرات</h3>
<p>المتغير هو اسم تعطيه لقيمة معينة عشان تقدر تستخدمها لاحقاً.</p>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">variables.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre>x = <span class="py-num">5</span>; y = <span class="py-num">3</span>; name = <span class="py-str">"علي"</span>
<span class="py-fn">print</span>(x * y)
<span class="py-fn">print</span>(<span class="py-str">f"أهلاً {name}!"</span>)

<span class="py-cm"># تعيين متعدد</span>
x, y, z = <span class="py-num">1</span>, <span class="py-num">2</span>, <span class="py-num">3</span>
a = b = c = <span class="py-num">20</span>
<span class="py-fn">print</span>(x, y, z)
<span class="py-fn">print</span>(a, b, c)</pre>
</div>
<div class="note-box">📝 قواعد التسمية: يبدأ بحرف أو _ | يحتوي حروف وأرقام و_ | لا يبدأ برقم | لا رموز @#$%</div>` },
      { id: 'l1-5', title: 'أنواع البيانات (Data Types)', duration: '15 دقائق', difficulty: 'مبتدئ', content: `
<h3>Data Types — أنواع البيانات</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">datatypes.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre>x = <span class="py-num">5</span>;     <span class="py-fn">print</span>(<span class="py-fn">type</span>(x))    <span class="py-cm"># int</span>
y = <span class="py-num">5.5</span>;   <span class="py-fn">print</span>(<span class="py-fn">type</span>(y))    <span class="py-cm"># float</span>
s = <span class="py-str">"Hi"</span>;  <span class="py-fn">print</span>(<span class="py-fn">type</span>(s))    <span class="py-cm"># str</span>
b = <span class="py-kw">True</span>;  <span class="py-fn">print</span>(<span class="py-fn">type</span>(b))    <span class="py-cm"># bool</span>
z = <span class="py-num">5j</span>;    <span class="py-fn">print</span>(<span class="py-fn">type</span>(z))    <span class="py-cm"># complex</span>

<span class="py-cm"># تحويل الأنواع</span>
<span class="py-fn">print</span>(<span class="py-fn">int</span>(<span class="py-num">5.5</span>))      <span class="py-cm"># 5</span>
<span class="py-fn">print</span>(<span class="py-fn">float</span>(<span class="py-num">10</span>))    <span class="py-cm"># 10.0</span>
<span class="py-fn">print</span>(<span class="py-fn">str</span>(<span class="py-num">42</span>))      <span class="py-cm"># '42'</span>
<span class="py-fn">print</span>(<span class="py-fn">complex</span>(<span class="py-num">2</span>,<span class="py-num">4</span>)) <span class="py-cm"># (2+4j)</span></pre>
</div>` },
      { id: 'l1-6', title: 'النصوص (Strings)', duration: '20 دقائق', difficulty: 'مبتدئ', content: `
<h3>Strings — النصوص</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">strings.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre>s = <span class="py-str">"Hello Iraq"</span>
<span class="py-fn">print</span>(s.<span class="py-fn">upper</span>())
<span class="py-fn">print</span>(s.<span class="py-fn">lower</span>())
<span class="py-fn">print</span>(<span class="py-fn">len</span>(s))
<span class="py-fn">print</span>(s.<span class="py-fn">replace</span>(<span class="py-str">"Iraq"</span>, <span class="py-str">"World"</span>))
<span class="py-fn">print</span>(s[<span class="py-num">0</span>:<span class="py-num">5</span>])    <span class="py-cm"># Hello</span>
<span class="py-fn">print</span>(s[<span class="py-op">-</span><span class="py-num">1</span>])     <span class="py-cm"># آخر حرف</span>
<span class="py-fn">print</span>(<span class="py-str">"Ha"</span> * <span class="py-num">3</span>)  <span class="py-cm"># HaHaHa</span>

name = <span class="py-str">"علي"</span>; age = <span class="py-num">25</span>
<span class="py-fn">print</span>(<span class="py-str">f"أهلاً {name}! عمرك {age}"</span>)</pre>
</div>` },
      { id: 'l1-7', title: 'القوائم (Lists)', duration: '20 دقائق', difficulty: 'مبتدئ', content: `
<h3>Lists — القوائم</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">lists.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre>fruits = [<span class="py-str">"تفاح"</span>, <span class="py-str">"موز"</span>, <span class="py-str">"برتقال"</span>]
numbers = [<span class="py-num">1</span>, <span class="py-num">2</span>, <span class="py-num">3</span>, <span class="py-num">4</span>, <span class="py-num">5</span>]

<span class="py-fn">print</span>(fruits[<span class="py-num">0</span>])
<span class="py-fn">print</span>(fruits[<span class="py-op">-</span><span class="py-num">1</span>])
fruits.<span class="py-fn">append</span>(<span class="py-str">"عنب"</span>)
fruits.<span class="py-fn">remove</span>(<span class="py-str">"موز"</span>)
<span class="py-fn">print</span>(<span class="py-fn">len</span>(fruits))
<span class="py-fn">print</span>(<span class="py-fn">sum</span>(numbers))
<span class="py-fn">print</span>(<span class="py-fn">max</span>(numbers))
<span class="py-fn">print</span>(<span class="py-fn">sorted</span>(numbers, reverse=<span class="py-kw">True</span>))
<span class="py-fn">print</span>(fruits)</pre>
</div>` },
      { id: 'l1-8', title: 'القواميس (Dictionaries)', duration: '18 دقائق', difficulty: 'مبتدئ', content: `
<h3>Dictionary — القاموس</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">dict.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre>person = {
    <span class="py-str">"name"</span>: <span class="py-str">"علي"</span>,
    <span class="py-str">"age"</span>: <span class="py-num">25</span>,
    <span class="py-str">"city"</span>: <span class="py-str">"بغداد"</span>
}
<span class="py-fn">print</span>(person[<span class="py-str">"name"</span>])
<span class="py-fn">print</span>(person.<span class="py-fn">get</span>(<span class="py-str">"age"</span>))
person[<span class="py-str">"job"</span>] = <span class="py-str">"مبرمج"</span>
<span class="py-fn">print</span>(person.<span class="py-fn">keys</span>())
<span class="py-fn">print</span>(person.<span class="py-fn">values</span>())
<span class="py-fn">print</span>(person)</pre>
</div>` }
    ]
  },
  {
    id: 2, title: 'التحكم بالتدفق والحلقات', desc: 'If/Else، حلقات For وWhile وكيف تتحكم بسير البرنامج', icon: '🔄',
    color: 'linear-gradient(135deg, #a78bfa, #7c3aed)',
    lessons: [
      { id: 'l2-1', title: 'شرط If / Else', duration: '15 دقائق', difficulty: 'مبتدئ', content: `
<h3>If Statement — الشرط</h3>
<p>الشرط يسمح للبرنامج يخذ قرارات — مثل "لو كان كذا, اعمل كذا".</p>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">if_else.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre>score = <span class="py-num">75</span>
<span class="py-kw">if</span> score >= <span class="py-num">90</span>:
    <span class="py-fn">print</span>(<span class="py-str">"ممتاز A ⭐"</span>)
<span class="py-kw">elif</span> score >= <span class="py-num">70</span>:
    <span class="py-fn">print</span>(<span class="py-str">"جيد جداً B 👍"</span>)
<span class="py-kw">elif</span> score >= <span class="py-num">60</span>:
    <span class="py-fn">print</span>(<span class="py-str">"جيد C"</span>)
<span class="py-kw">else</span>:
    <span class="py-fn">print</span>(<span class="py-str">"راسب ❌"</span>)

num = <span class="py-num">7</span>
<span class="py-kw">if</span> num % <span class="py-num">2</span> == <span class="py-num">0</span>:
    <span class="py-fn">print</span>(<span class="py-str">"زوجي"</span>)
<span class="py-kw">else</span>:
    <span class="py-fn">print</span>(<span class="py-str">"فردي"</span>)</pre>
</div>
<div class="warning-box">⚠️ <strong>مهم:</strong> Python تعتمد على Indentation (مسافات بادئة) — الكود داخل الشرط لازم يكون ببادئة 4 spaces أو Tab.</div>` },
      { id: 'l2-2', title: 'حلقة For', duration: '18 دقائق', difficulty: 'مبتدئ', content: `
<h3>For Loop</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">for_loop.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-kw">for</span> i <span class="py-op">in</span> <span class="py-fn">range</span>(<span class="py-num">5</span>):
    <span class="py-fn">print</span>(<span class="py-str">f"رقم: {i}"</span>)

<span class="py-kw">for</span> i <span class="py-op">in</span> <span class="py-fn">range</span>(<span class="py-num">1</span>, <span class="py-num">10</span>, <span class="py-num">2</span>):
    <span class="py-fn">print</span>(i, end=<span class="py-str">" "</span>)
<span class="py-fn">print</span>()

fruits = [<span class="py-str">"تفاح"</span>, <span class="py-str">"موز"</span>, <span class="py-str">"عنب"</span>]
<span class="py-kw">for</span> fruit <span class="py-op">in</span> fruits:
    <span class="py-fn">print</span>(<span class="py-str">f"🍎 {fruit}"</span>)

<span class="py-kw">for</span> char <span class="py-op">in</span> <span class="py-str">"Python"</span>:
    <span class="py-fn">print</span>(char, end=<span class="py-str">"-"</span>)</pre>
</div>` },
      { id: 'l2-3', title: 'حلقة While وBreak/Continue', duration: '15 دقائق', difficulty: 'مبتدئ', content: `
<h3>While Loop</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">while.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre>count = <span class="py-num">0</span>
<span class="py-kw">while</span> count < <span class="py-num">5</span>:
    <span class="py-fn">print</span>(<span class="py-str">f"العدد: {count}"</span>)
    count += <span class="py-num">1</span>

<span class="py-cm"># break — وقف الحلقة</span>
<span class="py-kw">for</span> i <span class="py-op">in</span> <span class="py-fn">range</span>(<span class="py-num">10</span>):
    <span class="py-kw">if</span> i == <span class="py-num">5</span>: <span class="py-kw">break</span>
    <span class="py-fn">print</span>(i, end=<span class="py-str">" "</span>)
<span class="py-fn">print</span>()

<span class="py-cm"># continue — تجاوز</span>
<span class="py-kw">for</span> i <span class="py-op">in</span> <span class="py-fn">range</span>(<span class="py-num">10</span>):
    <span class="py-kw">if</span> i % <span class="py-num">2</span> == <span class="py-num">0</span>: <span class="py-kw">continue</span>
    <span class="py-fn">print</span>(i, end=<span class="py-str">" "</span>)</pre>
</div>` }
    ]
  },
  {
    id: 3, title: 'الدوال والـ OOP', desc: 'Functions، Classes، Inheritance وكيف تكتب كود منظم', icon: '🧩',
    color: 'linear-gradient(135deg, #34d399, #059669)',
    lessons: [
      { id: 'l3-1', title: 'الدوال (Functions)', duration: '20 دقائق', difficulty: 'متوسط', content: `
<h3>Functions — الدوال</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">functions.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-kw">def</span> <span class="py-fn">greet</span>(name, city=<span class="py-str">"بغداد"</span>):
    <span class="py-fn">print</span>(<span class="py-str">f"أهلاً {name} من {city}!"</span>)

<span class="py-kw">def</span> <span class="py-fn">add</span>(a, b):
    <span class="py-kw">return</span> a + b

<span class="py-kw">def</span> <span class="py-fn">total</span>(*nums):
    <span class="py-kw">return</span> <span class="py-fn">sum</span>(nums)

<span class="py-fn">greet</span>(<span class="py-str">"علي"</span>)
<span class="py-fn">greet</span>(<span class="py-str">"حسين"</span>, <span class="py-str">"البصرة"</span>)
<span class="py-fn">print</span>(<span class="py-fn">add</span>(<span class="py-num">10</span>, <span class="py-num">20</span>))
<span class="py-fn">print</span>(<span class="py-fn">total</span>(<span class="py-num">1</span>,<span class="py-num">2</span>,<span class="py-num">3</span>,<span class="py-num">4</span>,<span class="py-num">5</span>))</pre>
</div>` },
      { id: 'l3-2', title: 'البرمجة الكائنية (OOP)', duration: '25 دقائق', difficulty: 'متوسط', content: `
<h3>Object Oriented Programming</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">oop.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-kw">class</span> <span class="py-cls">Animal</span>:
    <span class="py-kw">def</span> <span class="py-fn">__init__</span>(self, name, pet, prey, talent):
        self.name = name
        self.pet = pet
        self.prey = prey
        self.talent = talent

    <span class="py-kw">def</span> <span class="py-fn">info</span>(self):
        <span class="py-fn">print</span>(<span class="py-str">f"الاسم: {self.name} | أليف: {self.pet}"</span>)

    <span class="py-kw">def</span> <span class="py-fn">on_danger</span>(self):
        <span class="py-fn">print</span>(<span class="py-str">f"لما تخاف: {self.talent}!"</span>)

cat = <span class="py-cls">Animal</span>(<span class="py-str">"قطة"</span>, <span class="py-kw">True</span>, <span class="py-str">"فأر"</span>, <span class="py-str">"تجري بسرعة"</span>)
lion = <span class="py-cls">Animal</span>(<span class="py-str">"أسد"</span>, <span class="py-kw">False</span>, <span class="py-str">"حيوانات"</span>, <span class="py-str">"يزأر بقوة"</span>)

cat.<span class="py-fn">info</span>()
cat.<span class="py-fn">on_danger</span>()
lion.<span class="py-fn">info</span>()</pre>
</div>` },
      { id: 'l3-3', title: 'الوراثة (Inheritance)', duration: '20 دقائق', difficulty: 'متوسط', content: `
<h3>Inheritance — الوراثة</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">inheritance.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-kw">class</span> <span class="py-cls">Father</span>:
    father_name = <span class="py-str">"أحمد باشا"</span>
    profession = <span class="py-str">"ضابط شرطة"</span>
    <span class="py-kw">def</span> <span class="py-fn">job</span>(self): <span class="py-fn">print</span>(self.profession)

<span class="py-kw">class</span> <span class="py-cls">Son</span>(<span class="py-cls">Father</span>):
    <span class="py-kw">def</span> <span class="py-fn">__init__</span>(self, name):
        <span class="py-fn">print</span>(<span class="py-str">f"الاسم: {name}"</span>)
        <span class="py-fn">print</span>(<span class="py-str">f"اسم الأب: {self.father_name}"</span>)

tamer = <span class="py-cls">Son</span>(<span class="py-str">"تامر"</span>)
tamer.<span class="py-fn">job</span>()

<span class="py-cm"># Override المنهج</span>
<span class="py-kw">class</span> <span class="py-cls">Daughter</span>(<span class="py-cls">Father</span>):
    <span class="py-kw">def</span> <span class="py-fn">job</span>(self): <span class="py-fn">print</span>(<span class="py-str">"طبيبة 👩‍⚕️"</span>)

sara = <span class="py-cls">Daughter</span>()
sara.<span class="py-fn">job</span>()</pre>
</div>` },
      { id: 'l3-4', title: 'معالجة الأخطاء (Try/Except)', duration: '15 دقائق', difficulty: 'متوسط', content: `
<h3>Errors and Exceptions</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">errors.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-kw">try</span>:
    x = <span class="py-fn">int</span>(<span class="py-str">"abc"</span>)
<span class="py-kw">except</span> ValueError:
    <span class="py-fn">print</span>(<span class="py-str">"قيمة خاطئة!"</span>)

<span class="py-kw">try</span>:
    result = <span class="py-num">10</span> / <span class="py-num">0</span>
<span class="py-kw">except</span> ZeroDivisionError:
    <span class="py-fn">print</span>(<span class="py-str">"لا تقسم على صفر!"</span>)
<span class="py-kw">finally</span>:
    <span class="py-fn">print</span>(<span class="py-str">"انتهى البلوك دائماً"</span>)

<span class="py-cm"># raise — رمي خطأ</span>
<span class="py-kw">def</span> <span class="py-fn">check_age</span>(age):
    <span class="py-kw">if</span> age < <span class="py-num">0</span>:
        <span class="py-kw">raise</span> ValueError(<span class="py-str">"العمر لا يكون سالب!"</span>)
    <span class="py-fn">print</span>(<span class="py-str">f"العمر: {age}"</span>)

<span class="py-kw">try</span>: <span class="py-fn">check_age</span>(<span class="py-op">-</span><span class="py-num">5</span>)
<span class="py-kw">except</span> ValueError <span class="py-kw">as</span> e: <span class="py-fn">print</span>(e)</pre>
</div>` }
    ]
  },
  {
    id: 4, title: 'المكتبات والوحدات', desc: 'math, os, datetime, random والمكتبات الجاهزة', icon: '📦',
    color: 'linear-gradient(135deg, #fbbf24, #d97706)',
    lessons: [
      { id: 'l4-1', title: 'مكتبة math', duration: '15 دقائق', difficulty: 'متوسط', content: `
<h3>مكتبة math</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">math_module.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-kw">import</span> math
<span class="py-fn">print</span>(math.<span class="py-fn">sqrt</span>(<span class="py-num">16</span>))      <span class="py-cm"># 4.0</span>
<span class="py-fn">print</span>(math.<span class="py-fn">floor</span>(<span class="py-num">4.7</span>))    <span class="py-cm"># 4</span>
<span class="py-fn">print</span>(math.<span class="py-fn">ceil</span>(<span class="py-num">4.2</span>))     <span class="py-cm"># 5</span>
<span class="py-fn">print</span>(math.<span class="py-fn">pow</span>(<span class="py-num">2</span>, <span class="py-num">10</span>))   <span class="py-cm"># 1024.0</span>
<span class="py-fn">print</span>(math.pi)            <span class="py-cm"># 3.14159...</span>
<span class="py-fn">print</span>(math.<span class="py-fn">factorial</span>(<span class="py-num">5</span>)) <span class="py-cm"># 120</span>
<span class="py-fn">print</span>(math.<span class="py-fn">log</span>(<span class="py-num">100</span>, <span class="py-num">10</span>))  <span class="py-cm"># 2.0</span></pre>
</div>` },
      { id: 'l4-2', title: 'مكتبة random', duration: '12 دقائق', difficulty: 'متوسط', content: `
<h3>مكتبة random</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">random_module.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-kw">import</span> random
<span class="py-fn">print</span>(random.<span class="py-fn">randint</span>(<span class="py-num">1</span>, <span class="py-num">100</span>))
<span class="py-fn">print</span>(random.<span class="py-fn">random</span>())
fruits = [<span class="py-str">"تفاح"</span>, <span class="py-str">"موز"</span>, <span class="py-str">"عنب"</span>]
<span class="py-fn">print</span>(random.<span class="py-fn">choice</span>(fruits))
random.<span class="py-fn">shuffle</span>(fruits)
<span class="py-fn">print</span>(fruits)
<span class="py-fn">print</span>(random.<span class="py-fn">sample</span>(<span class="py-fn">range</span>(<span class="py-num">100</span>), <span class="py-num">5</span>))</pre>
</div>` },
      { id: 'l4-3', title: 'التعامل مع الملفات', duration: '18 دقائق', difficulty: 'متوسط', content: `
<h3>File Handling</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">files.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-cm"># الكتابة</span>
<span class="py-kw">with</span> <span class="py-fn">open</span>(<span class="py-str">"test.txt"</span>, <span class="py-str">"w"</span>, encoding=<span class="py-str">"utf-8"</span>) <span class="py-kw">as</span> f:
    f.<span class="py-fn">write</span>(<span class="py-str">"أهلاً بالعراق!\n"</span>)
    f.<span class="py-fn">write</span>(<span class="py-str">"Python رائعة!\n"</span>)

<span class="py-cm"># القراءة</span>
<span class="py-kw">with</span> <span class="py-fn">open</span>(<span class="py-str">"test.txt"</span>, <span class="py-str">"r"</span>, encoding=<span class="py-str">"utf-8"</span>) <span class="py-kw">as</span> f:
    content = f.<span class="py-fn">read</span>()
    <span class="py-fn">print</span>(content)

<span class="py-cm"># قراءة سطر بسطر</span>
<span class="py-kw">with</span> <span class="py-fn">open</span>(<span class="py-str">"test.txt"</span>, <span class="py-str">"r"</span>, encoding=<span class="py-str">"utf-8"</span>) <span class="py-kw">as</span> f:
    <span class="py-kw">for</span> line <span class="py-op">in</span> f:
        <span class="py-fn">print</span>(<span class="py-str">f"السطر: {line.strip()}"</span>)</pre>
</div>` }
    ]
  },
  {
    id: 5, title: 'تخزين البيانات', desc: 'SQLite، JSON، CSV والتعامل مع قواعد البيانات', icon: '🗄️',
    color: 'linear-gradient(135deg, #22d3ee, #0891b2)',
    lessons: [
      { id: 'l5-1', title: 'SQLite مع Python', duration: '25 دقائق', difficulty: 'متقدم', content: `
<h3>SQLite — قاعدة بيانات بدون Server</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">sqlite_demo.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-kw">import</span> sqlite3
con = sqlite3.<span class="py-fn">connect</span>(<span class="py-str">":memory:"</span>)
cur = con.<span class="py-fn">cursor</span>()

cur.<span class="py-fn">execute</span>(<span class="py-str">"""CREATE TABLE students(
    id INTEGER PRIMARY KEY,
    name VARCHAR(20),
    grade INTEGER)"""</span>)

cur.<span class="py-fn">execute</span>(<span class="py-str">"INSERT INTO students(name,grade) VALUES('علي', 90)"</span>)
cur.<span class="py-fn">execute</span>(<span class="py-str">"INSERT INTO students(name,grade) VALUES('سارة', 95)"</span>)
cur.<span class="py-fn">execute</span>(<span class="py-str">"INSERT INTO students(name,grade) VALUES('حسين', 85)"</span>)
con.<span class="py-fn">commit</span>()

rows = cur.<span class="py-fn">execute</span>(<span class="py-str">"SELECT * FROM students"</span>).<span class="py-fn">fetchall</span>()
<span class="py-kw">for</span> r <span class="py-op">in</span> rows:
    <span class="py-fn">print</span>(<span class="py-str">f"ID:{r[0]} | {r[1]} | درجة:{r[2]}"</span>)
con.<span class="py-fn">close</span>()</pre>
</div>` },
      { id: 'l5-2', title: 'JSON والتعامل مع البيانات', duration: '15 دقائق', difficulty: 'متوسط', content: `
<h3>JSON</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">json_demo.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-kw">import</span> json
data = {<span class="py-str">"name"</span>: <span class="py-str">"علي"</span>, <span class="py-str">"age"</span>: <span class="py-num">25</span>, <span class="py-str">"skills"</span>: [<span class="py-str">"Python"</span>, <span class="py-str">"AI"</span>]}
json_str = json.<span class="py-fn">dumps</span>(data, ensure_ascii=<span class="py-kw">False</span>, indent=<span class="py-num">2</span>)
<span class="py-fn">print</span>(json_str)

parsed = json.<span class="py-fn">loads</span>(json_str)
<span class="py-fn">print</span>(<span class="py-str">f"الاسم: {parsed['name']}"</span>)
<span class="py-fn">print</span>(<span class="py-str">f"المهارات: {', '.join(parsed['skills'])}"</span>)</pre>
</div>` }
    ]
  },
  {
    id: 6, title: 'تطبيقات الويب', desc: 'CGI، Flask Framework وبناء مواقع ويب بـ Python', icon: '🌐',
    color: 'linear-gradient(135deg, #f87171, #dc2626)',
    lessons: [
      { id: 'l6-1', title: 'مقدمة Flask', duration: '20 دقائق', difficulty: 'متقدم', content: `
<h3>Flask — إطار الويب الخفيف</h3>
<p>Flask هو Framework خفيف لبناء تطبيقات الويب. تنصبه بـ: <span class="highlight">pip install Flask</span></p>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">app.py</span></div>
<pre><span class="py-kw">from</span> flask <span class="py-kw">import</span> Flask, render_template
app = <span class="py-cls">Flask</span>(__name__)

@app.<span class="py-fn">route</span>(<span class="py-str">"/"</span>)
@app.<span class="py-fn">route</span>(<span class="py-str">"/home/"</span>)
<span class="py-kw">def</span> <span class="py-fn">home</span>():
    <span class="py-kw">return</span> <span class="py-str">"&lt;h1&gt;أهلاً بالموقع!&lt;/h1&gt;"</span>

@app.<span class="py-fn">route</span>(<span class="py-str">"/about/&lt;name&gt;/&lt;age&gt;/"</span>)
<span class="py-kw">def</span> <span class="py-fn">about</span>(name=<span class="py-str">""</span>, age=<span class="py-str">""</span>):
    <span class="py-kw">return</span> render_template(<span class="py-str">"about.html"</span>, name=name, age=age)

<span class="py-kw">if</span> __name__ == <span class="py-str">"__main__"</span>:
    app.<span class="py-fn">run</span>(debug=<span class="py-kw">True</span>)</pre>
</div>
<h3>Jinja2 Template</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">templates/about.html</span></div>
<pre>&lt;h1&gt;أهلاً {{ name }}!&lt;/h1&gt;
{% if age %}
  &lt;p&gt;عمرك: {{ age }}&lt;/p&gt;
{% endif %}
{% for color in colors %}
  &lt;div style="color:{{ color }}"&gt;{{ color }}&lt;/div&gt;
{% endfor %}</pre>
</div>` }
    ]
  },
  {
    id: 7, title: 'مكتبات متقدمة', desc: 'OpenCV، NumPy، youtube-dl، ffmpeg والأدوات الاحترافية', icon: '🔬',
    color: 'linear-gradient(135deg, #fb923c, #ea580c)',
    lessons: [
      { id: 'l7-1', title: 'NumPy — المصفوفات العلمية', duration: '20 دقائق', difficulty: 'متقدم', content: `
<h3>NumPy</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">numpy_demo.py</span><button class="cb-run-btn" onclick="runInlineCode(this)">▶ جرب</button></div>
<pre><span class="py-kw">import</span> numpy <span class="py-kw">as</span> np
arr = np.<span class="py-fn">array</span>([<span class="py-num">1</span>,<span class="py-num">2</span>,<span class="py-num">3</span>,<span class="py-num">4</span>,<span class="py-num">5</span>])
zeros = np.<span class="py-fn">zeros</span>((<span class="py-num">3</span>,<span class="py-num">3</span>), <span class="py-fn">int</span>)
ones = np.<span class="py-fn">ones</span>((<span class="py-num">2</span>,<span class="py-num">2</span>), <span class="py-fn">int</span>)
<span class="py-fn">print</span>(<span class="py-str">"Array:"</span>, arr)
<span class="py-fn">print</span>(<span class="py-str">"Zeros:\n"</span>, zeros)
<span class="py-fn">print</span>(<span class="py-str">"Ones:\n"</span>, ones)
<span class="py-fn">print</span>(<span class="py-str">"Sum:"</span>, np.<span class="py-fn">sum</span>(arr))
<span class="py-fn">print</span>(<span class="py-str">"Mean:"</span>, np.<span class="py-fn">mean</span>(arr))
<span class="py-fn">print</span>(<span class="py-str">"Std:"</span>, np.<span class="py-fn">std</span>(arr))</pre>
</div>` },
      { id: 'l7-2', title: 'youtube-dl وffmpeg', duration: '15 دقائق', difficulty: 'متقدم', content: `
<h3>youtube-dl — تحميل فيديوهات</h3>
<p>تنصبه بـ: <span class="highlight">pip install youtube-dl</span></p>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">youtube_dl_demo.py</span></div>
<pre><span class="py-kw">import</span> youtube_dl
ydl_opts = {<span class="py-str">'format'</span>: <span class="py-str">'bestaudio'</span>}
ydl = youtube_dl.<span class="py-cls">YoutubeDL</span>(ydl_opts)
url = <span class="py-fn">input</span>(<span class="py-str">'ضع رابط الفيديو: '</span>)
ydl.<span class="py-fn">download</span>([url])</pre>
</div>
<h3>ffmpeg-python — معالجة الفيديو</h3>
<div class="code-block">
<div class="code-block-header"><span class="cb-filename">ffmpeg_demo.py</span></div>
<pre><span class="py-kw">import</span> ffmpeg
inp = ffmpeg.<span class="py-fn">input</span>(<span class="py-str">'video.mp4'</span>)
<span class="py-cm"># تحويل MP4 لـ GIF</span>
ffmpeg.<span class="py-fn">run</span>(ffmpeg.<span class="py-fn">output</span>(inp, <span class="py-str">'output.gif'</span>))
<span class="py-cm"># قلب الفيديو أفقياً</span>
hflip = inp.<span class="py-fn">hflip</span>()
ffmpeg.<span class="py-fn">run</span>(ffmpeg.<span class="py-fn">output</span>(hflip, <span class="py-str">'flipped.mp4'</span>))</pre>
</div>` }
    ]
  }
];

const CHALLENGES = [
  { id:1, title:'Hello Iraq!', desc:'اكتب برنامج يطبع "أهلاً يا عراق!"', difficulty:'easy', xp:10, expected:'أهلاً يا عراق!', hint:'استخدم print()', starter:'# اكتب الكود هنا\n' },
  { id:2, title:'جمع عددين', desc:'اجمع 25 و 37 وطبع النتيجة', difficulty:'easy', xp:15, expected:'62', hint:'استخدم +', starter:'print(25 + 37)' },
  { id:3, title:'زوجي أم فردي؟', desc:'افحص إذا العدد 42 زوجي أم فردي', difficulty:'easy', xp:20, expected:'زوجي', hint:'استخدم % 2', starter:'num = 42\nif num % 2 == 0:\n    print("زوجي")\nelse:\n    print("فردي")' },
  { id:4, title:'مجموع القائمة', desc:'احسب مجموع: [10, 20, 30, 40, 50]', difficulty:'easy', xp:20, expected:'150', hint:'استخدم sum()', starter:'nums = [10, 20, 30, 40, 50]\nprint(sum(nums))' },
  { id:5, title:'عكس النص', desc:'اعكس كلمة "Python"', difficulty:'easy', xp:25, expected:'nohtyP', hint:'استخدم [::-1]', starter:'text = "Python"\nprint(text[::-1])' },
  { id:6, title:'جدول الضرب', desc:'اطبع جدول ضرب 5 من 1 إلى 10 بصيغة "5 x 1 = 5"', difficulty:'medium', xp:30, expected:'5 x 1 = 5', hint:'استخدم for range(1,11)', starter:'for i in range(1, 11):\n    print(f"5 x {i} = {5*i}")' },
  { id:7, title:'العدد الأكبر', desc:'أوجد أكبر عدد في [3, 17, 42, 8, 29]', difficulty:'medium', xp:35, expected:'42', hint:'استخدم max()', starter:'nums = [3, 17, 42, 8, 29]\nprint(max(nums))' },
  { id:8, title:'عد الحروف', desc:'عد كم مرة "a" موجودة في "abracadabra"', difficulty:'medium', xp:35, expected:'5', hint:'استخدم .count()', starter:'text = "abracadabra"\nprint(text.count("a"))' },
  { id:9, title:'مجموع الأعداد الفردية', desc:'اطبع مجموع الأعداد الفردية من 1 إلى 20', difficulty:'medium', xp:45, expected:'100', hint:'استخدم for وif', starter:'total = 0\nfor i in range(1, 21):\n    if i % 2 != 0:\n        total += i\nprint(total)' },
  { id:10, title:'Fibonacci', desc:'اطبع أول 8 أعداد في متتالية فيبوناتشي (مفصولة بمسافة)', difficulty:'hard', xp:75, expected:'0 1 1 2 3 5 8 13', hint:'كل عدد = مجموع العددين السابقين', starter:'a, b = 0, 1\nfor i in range(8):\n    print(a, end=" ")\n    a, b = b, a + b' },
  { id:11, title:'قلب الجملة', desc:'اعكس ترتيب كلمات "Hello World Iraq"', difficulty:'medium', xp:40, expected:'Iraq World Hello', hint:'split() ثم reverse() ثم join()', starter:'s = "Hello World Iraq"\nwords = s.split()\nwords.reverse()\nprint(" ".join(words))' },
  { id:12, title:'مولد كلمات المرور', desc:'اكتب برنامج يولد كلمة مرور عشوائية من 8 حروف وأرقام', difficulty:'hard', xp:80, expected:'random', hint:'استخدم random وstring', starter:'import random, string\nchars = string.ascii_letters + string.digits\npassword = "".join(random.choice(chars) for _ in range(8))\nprint(password)' }
];

const PROJECTS = [
  { id:1, title:'آلة حاسبة', desc:'ابني آلة حاسبة تسوي العمليات الأربعة', icon:'🧮', bg:'linear-gradient(135deg,#ff78a0,#d4547a)', difficulty:'سهل', dColor:'rgba(52,211,153,.15)', dText:'#34d399',
    steps:[
      {title:'الخطوة 1: عرض القائمة', desc:'اطبع خيارات العمليات', code:'print("=== آلة حاسبة ===")\nprint("1. جمع | 2. طرح | 3. ضرب | 4. قسمة")'},
      {title:'الخطوة 2: أخذ المدخلات', desc:'اطلب من المستخدم الاختيار والأرقام', code:'choice = input("اختر: ")\nnum1 = float(input("الرقم الأول: "))\nnum2 = float(input("الرقم الثاني: "))'},
      {title:'الخطوة 3: الحساب', desc:'نفّذ العملية المختارة', code:'if choice=="1": print(num1+num2)\nelif choice=="2": print(num1-num2)\nelif choice=="3": print(num1*num2)\nelif choice=="4":\n    if num2!=0: print(num1/num2)\n    else: print("لا تقسم على صفر!")'},
      {title:'الكود الكامل', desc:'كل شيء مجتمع في دالة', code:'def calculator():\n    print("=== آلة حاسبة Python ===")\n    ops = {"1":"+","2":"-","3":"*","4":"/"}\n    for k,v in ops.items(): print(f"{k}. {v}")\n    c = input("اختر: ")\n    a = float(input("أول رقم: "))\n    b = float(input("ثاني رقم: "))\n    if c=="1": print(f"= {a+b}")\n    elif c=="2": print(f"= {a-b}")\n    elif c=="3": print(f"= {a*b}")\n    elif c=="4": print(f"= {a/b}" if b else "لا قسمة على صفر!")\ncalculator()'}
    ]},
  { id:2, title:'لعبة تخمين الرقم', desc:'الكمبيوتر يختار رقم وانت تخمنه', icon:'🎲', bg:'linear-gradient(135deg,#a78bfa,#7c3aed)', difficulty:'متوسط', dColor:'rgba(251,191,36,.15)', dText:'#fbbf24',
    steps:[
      {title:'الخطوة 1: توليد رقم عشوائي', desc:'استخدم random', code:'import random\nsecret = random.randint(1, 100)\nprint("فكرت برقم بين 1 و100")'},
      {title:'الخطوة 2: حلقة التخمين', desc:'while حتى يخمن الصح', code:'attempts = 0\nwhile True:\n    guess = int(input("خمّن: "))\n    attempts += 1\n    if guess < secret: print("أكبر! 📈")\n    elif guess > secret: print("أصغر! 📉")\n    else: break'},
      {title:'الكود الكامل', desc:'اللعبة كاملة', code:'import random\ndef game():\n    secret = random.randint(1,100)\n    attempts = 0\n    print("=== لعبة التخمين ===")\n    while True:\n        try:\n            g = int(input("خمّن (1-100): "))\n            attempts += 1\n            if g < secret: print("أكبر 📈")\n            elif g > secret: print("أصغر 📉")\n            else:\n                print(f"🎉 صح! الرقم {secret} | محاولات: {attempts}")\n                break\n        except: print("رقم صحيح فقط!")\ngame()'}
    ]},
  { id:3, title:'مدير المهام', desc:'أضف وعرض واحذف مهامك', icon:'📋', bg:'linear-gradient(135deg,#34d399,#059669)', difficulty:'متوسط', dColor:'rgba(251,191,36,.15)', dText:'#fbbf24',
    steps:[
      {title:'الخطوة 1: هيكل البرنامج', desc:'قائمة المهام والقائمة الرئيسية', code:'tasks = []\ndef menu():\n    print("\\n1.إضافة  2.عرض  3.حذف  4.خروج")'},
      {title:'الخطوة 2: الدوال الأساسية', desc:'add/show/delete', code:'def add():\n    t=input("المهمة: ")\n    tasks.append(t)\n    print("✅ تمت الإضافة")\ndef show():\n    if not tasks: print("لا مهام!")\n    else:\n        for i,t in enumerate(tasks,1): print(f"{i}. {t}")\ndef delete():\n    show(); n=int(input("رقم المهمة: "))-1\n    print(f"حُذف: {tasks.pop(n)}")'},
      {title:'الكود الكامل', desc:'البرنامج الكامل', code:'tasks = []\nwhile True:\n    print("\\n=== مدير المهام ===")\n    print("1.إضافة  2.عرض  3.حذف  4.خروج")\n    c = input("اختر: ")\n    if c=="1":\n        t=input("المهمة: "); tasks.append(t); print("✅")\n    elif c=="2":\n        [print(f"{i+1}. {t}") for i,t in enumerate(tasks)] or print("لا مهام!")\n    elif c=="3":\n        n=int(input("رقم: "))-1; print(f"حُذف: {tasks.pop(n)}")\n    elif c=="4": print("وداعاً!"); break'}
    ]},
  { id:4, title:'مولد كلمات المرور', desc:'يولد كلمات مرور قوية وعشوائية', icon:'🔐', bg:'linear-gradient(135deg,#fbbf24,#d97706)', difficulty:'سهل', dColor:'rgba(52,211,153,.15)', dText:'#34d399',
    steps:[
      {title:'الكود الكامل', desc:'مولد كلمات مرور قوية', code:'import random, string\ndef gen(length=12, symbols=True):\n    chars = string.ascii_letters + string.digits\n    if symbols: chars += "!@#$%^&*"\n    return "".join(random.choice(chars) for _ in range(length))\n\nprint("=== مولد كلمات المرور ===")\nfor i in range(5):\n    print(f"{i+1}: {gen()}")\nprint(f"\\nطويلة (16): {gen(16)})")}
    ]},
  { id:5, title:'حجر ورقة مقص', desc:'العب مع الكمبيوتر 3 جولات', icon:'✂️', bg:'linear-gradient(135deg,#22d3ee,#0891b2)', difficulty:'سهل', dColor:'rgba(52,211,153,.15)', dText:'#34d399',
    steps:[
      {title:'الكود الكامل', desc:'لعبة كاملة', code:'import random\ndef rps():\n    choices = ["حجر","ورقة","مقص"]\n    sp=sc=0\n    for r in range(1,4):\n        print(f"\\nالجولة {r}")\n        p = input("اختر (حجر/ورقة/مقص): ")\n        if p not in choices: print("غلط!"); continue\n        c = random.choice(choices)\n        print(f"الكمبيوتر: {c}")\n        if p==c: print("تعادل!")\n        elif (p=="حجر" and c=="مقص") or (p=="ورقة" and c=="حجر") or (p=="مقص" and c=="ورقة"):\n            print("انت ربحت! 🎉"); sp+=1\n        else: print("الكمبيوتر ربح! 😅"); sc+=1\n    print(f"\\nأنت:{sp} | كمبيوتر:{sc}")\n    print("🏆 ربحت!" if sp>sc else "خسرت!" if sc>sp else "تعادل!")\nrps()'}
    ]}
];

const DICTIONARY = [
  {cmd:'print()',cat:'إدخال/إخراج',desc:'يطبع قيمة على الشاشة',example:'print("Hello!")\nprint(42)\nprint(f"Name: {name}")'},
  {cmd:'input()',cat:'إدخال/إخراج',desc:'يأخذ إدخال من المستخدم',example:'name = input("اسمك؟ ")\nage = int(input("عمرك؟ "))'},
  {cmd:'len()',cat:'دوال مدمجة',desc:'يرجع طول قائمة أو نص',example:'len("Hello")  # 5\nlen([1,2,3]) # 3'},
  {cmd:'type()',cat:'دوال مدمجة',desc:'يرجع نوع القيمة',example:'type(5)     # int\ntype("Hi")  # str'},
  {cmd:'range()',cat:'دوال مدمجة',desc:'ينشئ تسلسل من الأرقام',example:'range(5)      # 0-4\nrange(1,10,2) # 1,3,5,7,9'},
  {cmd:'int()',cat:'تحويل',desc:'يحول لعدد صحيح',example:'int("5")  # 5\nint(3.7)  # 3'},
  {cmd:'float()',cat:'تحويل',desc:'يحول لعدد عشري',example:'float(5)     # 5.0\nfloat("3.14") # 3.14'},
  {cmd:'str()',cat:'تحويل',desc:'يحول لنص',example:'str(42)   # "42"\nstr(True) # "True"'},
  {cmd:'list()',cat:'تحويل',desc:'ينشئ قائمة',example:'list("Hi")    # ["H","i"]\nlist(range(3)) # [0,1,2]'},
  {cmd:'sum()',cat:'دوال مدمجة',desc:'يجمع عناصر قائمة',example:'sum([1,2,3,4,5]) # 15'},
  {cmd:'max()',cat:'دوال مدمجة',desc:'يرجع أكبر قيمة',example:'max([3,1,4,5])  # 5\nmax(10,20,30)   # 30'},
  {cmd:'min()',cat:'دوال مدمجة',desc:'يرجع أصغر قيمة',example:'min([3,1,4,5])  # 1'},
  {cmd:'sorted()',cat:'دوال مدمجة',desc:'يرجع قائمة مرتبة',example:'sorted([3,1,4]) # [1,3,4]\nsorted("dcba")  # ["a","b","c","d"]'},
  {cmd:'abs()',cat:'دوال مدمجة',desc:'يرجع القيمة المطلقة',example:'abs(-5)   # 5\nabs(-3.7) # 3.7'},
  {cmd:'round()',cat:'دوال مدمجة',desc:'يقرب رقم عشري',example:'round(3.7)       # 4\nround(3.14159,2) # 3.14'},
  {cmd:'enumerate()',cat:'دوال مدمجة',desc:'يرجع فهرس وقيمة',example:'for i,v in enumerate(["a","b"]):\n    print(i,v)'},
  {cmd:'zip()',cat:'دوال مدمجة',desc:'يدمج عدة قوائم',example:'for x,y in zip([1,2],["a","b"]):\n    print(x,y)'},
  {cmd:'.append()',cat:'القوائم',desc:'يضيف عنصر للنهاية',example:'lst=[1,2]\nlst.append(3) # [1,2,3]'},
  {cmd:'.remove()',cat:'القوائم',desc:'يحذف عنصر',example:'lst=[1,2,3]\nlst.remove(2) # [1,3]'},
  {cmd:'.sort()',cat:'القوائم',desc:'يرتب القائمة',example:'lst=[3,1,4]\nlst.sort() # [1,3,4]'},
  {cmd:'.upper()',cat:'النصوص',desc:'حروف كبيرة',example:'"hello".upper() # "HELLO"'},
  {cmd:'.lower()',cat:'النصوص',desc:'حروف صغيرة',example:'"HELLO".lower() # "hello"'},
  {cmd:'.split()',cat:'النصوص',desc:'يقسم النص',example:'"a b c".split()  # ["a","b","c"]'},
  {cmd:'.join()',cat:'النصوص',desc:'يدمج قائمة لنص',example:'"-".join(["a","b","c"]) # "a-b-c"'},
  {cmd:'.strip()',cat:'النصوص',desc:'يحذف المسافات',example:'"  hi  ".strip() # "hi"'},
  {cmd:'.replace()',cat:'النصوص',desc:'يستبدل نص',example:'"hello".replace("l","r") # "herro"'},
  {cmd:'import',cat:'الوحدات',desc:'يستورد مكتبة',example:'import math\nimport random\nfrom os import path'},
  {cmd:'def',cat:'الدوال',desc:'يعرف دالة',example:'def greet(name):\n    return f"Hi {name}"'},
  {cmd:'class',cat:'OOP',desc:'يعرف كلاس',example:'class Dog:\n    def __init__(self,name):\n        self.name=name'},
  {cmd:'try/except',cat:'الأخطاء',desc:'يعالج الأخطاء',example:'try:\n    x=int("abc")\nexcept ValueError:\n    print("خطأ!")'},
  {cmd:'with open()',cat:'الملفات',desc:'يفتح ملف بأمان',example:'with open("f.txt","r") as f:\n    data=f.read()'}
];

const QUIZZES = [
  { id:1, chapter:0, title:'اختبار مقدمة Python', icon:'🐍', questions:[
    {q:'متى أُنشئت لغة Python؟',options:['1985','1989','1995','2000'],correct:1,exp:'Python أنشأها Guido Van Rossum سنة 1989.'},
    {q:'Python لغة:',options:['Compiled','Interpreted','Assembly','Machine Code'],correct:1,exp:'Python هي Interpreted تشتغل مباشرة.'},
    {q:'أي إصدار تتعلم؟',options:['Python 1.x','Python 2.x','Python 3.x','كلها سواء'],correct:2,exp:'Python 2 انتهى 2020 — تعلم Python 3 دائماً.'},
    {q:'IDLE تعني:',options:['Integrated Data Loop Engine','Integrated Development and Learning Environment','Interactive Data Language Editor','Intelligent Debug Logic Engine'],correct:1,exp:'IDLE = Integrated Development and Learning Environment.'}
  ]},
  { id:2, chapter:1, title:'اختبار الأساسيات', icon:'⚙️', questions:[
    {q:'ناتج: print(5 ** 2)',options:['10','25','7','52'],correct:1,exp:'** تعني الأس — 5²=25.'},
    {q:'نوع: x = 3.14',options:['int','str','float','complex'],correct:2,exp:'الأرقام العشرية نوعها float.'},
    {q:'كيف تحصل على طول قائمة؟',options:['size(lst)','lst.length','len(lst)','count(lst)'],correct:2,exp:'len() الدالة الصحيحة.'},
    {q:'ناتج: "Hi" * 3',options:['6','Hi3','HiHiHi','خطأ'],correct:2,exp:'ضرب النص يكرره.'},
    {q:'علامة التعليق بـ Python:',options:['//','/* */','#','--'],correct:2,exp:'# هي علامة التعليق.'}
  ]},
  { id:3, chapter:2, title:'اختبار التحكم والحلقات', icon:'🔄', questions:[
    {q:'تقطع حلقة for/while:',options:['stop','exit','break','end'],correct:2,exp:'break تقطع الحلقة.'},
    {q:'تتجاوز التكرار الحالي:',options:['skip','next','pass','continue'],correct:3,exp:'continue تتجاوز وتنتقل للتالي.'},
    {q:'range(1,10,2) يرجع:',options:['1,3,5,7,9','2,4,6,8,10','1,2,3,4,5','0,2,4,6,8'],correct:0,exp:'من 1 بخطوة 2 حتى 9.'},
    {q:'elif تعني:',options:['else','else if','end if','elif condition'],correct:1,exp:'elif = else if — شرط بديل.'}
  ]},
  { id:4, chapter:3, title:'اختبار الدوال والـ OOP', icon:'🧩', questions:[
    {q:'الكلمة المفتاحية لتعريف دالة:',options:['function','def','func','define'],correct:1,exp:'def هي الكلمة الصحيحة.'},
    {q:'self في الكلاس يشير إلى:',options:['الكلاس','الكائن الحالي','الدالة','المتغير'],correct:1,exp:'self = الكائن الحالي (object).'},
    {q:'__init__ هو:',options:['دالة عادية','المدمر','Constructor','خاصية'],correct:2,exp:'__init__ = constructor ينفذ عند إنشاء الكائن.'},
    {q:'Inheritance تعني:',options:['التغليف','الوراثة','التجاوز','التعدد'],correct:1,exp:'Inheritance = الوراثة.'}
  ]}
];

const COMMUNITY_POSTS_INIT = [
  {id:1,author:'🧑 علي محمد',title:'شلون أفرق بين list وtuple؟',body:'مرحبا، عندي سؤال — شنو الفرق بين list وtuple ومتى أستخدم كل واحد؟',time:'قبل ساعة',likes:12,answers:5},
  {id:2,author:'👩 سارة أحمد',title:'خطأ IndentationError',body:'أكتب كود وطالع خطأ IndentationError — شلون أصلحه؟',time:'قبل 3 ساعات',likes:8,answers:3},
  {id:3,author:'🧑 حسين كريم',title:'كيف أتعلم Flask؟',body:'خلصت الأساسيات وأبي أبدأ Flask — شنو أفضل ترتيب؟',time:'قبل يوم',likes:25,answers:8},
  {id:4,author:'🧑 زيد عمر',title:'شرح OOP بالبسيط',body:'OOP صعبة الفهم — أحد يشرحها بمثال من الحياة؟',time:'قبل يومين',likes:31,answers:12}
];

const ACHIEVEMENTS = [
  {id:'first_lesson',icon:'🌟',title:'البداية',desc:'أكملت أول درس',condition:s=>s.lessons>=1},
  {id:'five_lessons',icon:'📚',title:'متعلم نشيط',desc:'أكملت 5 دروس',condition:s=>s.lessons>=5},
  {id:'ten_lessons',icon:'🎓',title:'طالب جاد',desc:'أكملت 10 دروس',condition:s=>s.lessons>=10},
  {id:'first_challenge',icon:'⚡',title:'أول تحدي',desc:'حللت أول تحدي',condition:s=>s.challenges>=1},
  {id:'five_challenges',icon:'🔥',title:'محترف التحديات',desc:'حللت 5 تحديات',condition:s=>s.challenges>=5},
  {id:'first_quiz',icon:'🎯',title:'ناجح',desc:'اجتزت أول اختبار',condition:s=>s.quizzes>=1},
  {id:'xp_100',icon:'⭐',title:'Python Beginner',desc:'جمعت 100 XP',condition:s=>s.xp>=100},
  {id:'xp_500',icon:'💫',title:'Loop Master',desc:'جمعت 500 XP',condition:s=>s.xp>=500},
  {id:'xp_1000',icon:'🚀',title:'Function Ninja',desc:'جمعت 1000 XP',condition:s=>s.xp>=1000},
  {id:'streak_3',icon:'🔥',title:'ثابت على التعلم',desc:'3 أيام متتالية',condition:s=>s.streak>=3}
];

const LEVELS=[
  {min:0,max:199,name:'Python Beginner',badge:'🐣'},
  {min:200,max:499,name:'Loop Master',badge:'🔄'},
  {min:500,max:999,name:'Function Ninja',badge:'⚡'},
  {min:1000,max:1999,name:'Class Wizard',badge:'🧙'},
  {min:2000,max:4999,name:'Module Guru',badge:'📦'},
  {min:5000,max:Infinity,name:'Python Master',badge:'🏆'}
];

// ===================================================
// STATE
// ===================================================
let state = {
  xp:0, level:1, streak:0,
  completedLessons: new Set(),
  completedChallenges: new Set(),
  passedQuizzes: new Set(),
  unlockedAchievements: new Set(),
  currentLessonChapter:null, currentLessonIndex:null,
  currentChallengeId:null, currentQuizId:null,
  currentQuizQ:0, currentQuizScore:0,
  communityPosts:[...COMMUNITY_POSTS_INIT],
  userName:'Python Learner'
};

function saveState(){
  try{
    const s={...state,completedLessons:[...state.completedLessons],completedChallenges:[...state.completedChallenges],passedQuizzes:[...state.passedQuizzes],unlockedAchievements:[...state.unlockedAchievements]};
    localStorage.setItem('ppState',JSON.stringify(s));
  }catch(e){}
}

function loadState(){
  try{
    const s=JSON.parse(localStorage.getItem('ppState')||'{}');
    if(s.xp!==undefined){
      state.xp=s.xp||0; state.level=s.level||1; state.streak=s.streak||0;
      state.completedLessons=new Set(s.completedLessons||[]);
      state.completedChallenges=new Set(s.completedChallenges||[]);
      state.passedQuizzes=new Set(s.passedQuizzes||[]);
      state.unlockedAchievements=new Set(s.unlockedAchievements||[]);
      state.userName=s.userName||'Python Learner';
      state.communityPosts=s.communityPosts||[...COMMUNITY_POSTS_INIT];
    }
  }catch(e){}
}

// ===================================================
// NAVIGATION
// ===================================================
function navigateTo(page){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const t=document.getElementById('page-'+page);
  if(t)t.classList.add('active');
  const n=document.querySelector(`[data-page="${page}"]`);
  if(n)n.classList.add('active');
  document.getElementById('sidebar').classList.remove('open');
  updateDynamicContent(page);
}

document.querySelectorAll('.nav-item').forEach(item=>{
  item.addEventListener('click',e=>{e.preventDefault();navigateTo(item.dataset.page);});
});
document.getElementById('mobileToggle').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));

function updateDynamicContent(page){
  if(page==='courses') renderChapters();
  if(page==='challenges') renderChallenges();
  if(page==='projects') renderProjects();
  if(page==='dictionary') renderDictionary();
  if(page==='quizzes') renderQuizzes();
  if(page==='community') renderCommunity();
  if(page==='profile') { renderAchievements(); updateStatsUI(); }
  if(page==='home') { renderAchievements(); updateStatsUI(); }
}

// ===================================================
// XP / STATS
// ===================================================
function getCurrentLevel(){return LEVELS.find(l=>state.xp>=l.min&&state.xp<=l.max)||LEVELS[0];}

function addXP(amount){
  const oldLvl=getCurrentLevel();
  state.xp+=amount;
  const newLvl=getCurrentLevel();
  updateStatsUI(); checkAchievements(); saveState();
  if(newLvl.name!==oldLvl.name) showLevelUp(newLvl);
}

function updateStatsUI(){
  const lvl=getCurrentLevel();
  const lvlIdx=LEVELS.indexOf(lvl)+1;
  document.getElementById('xpCount').textContent=state.xp;
  document.getElementById('levelCount').textContent=lvlIdx;
  document.getElementById('sidebar-level').textContent=lvlIdx;
  const next=LEVELS[LEVELS.indexOf(lvl)+1];
  const pct=next?Math.round((state.xp-lvl.min)/(next.min-lvl.min)*100):100;
  document.getElementById('sidebar-xp').style.width=Math.min(pct,100)+'%';
  document.getElementById('streakCount').textContent=state.streak;

  const lp=Math.round(state.completedLessons.size/50*100);
  const cp=Math.round(state.completedChallenges.size/30*100);
  const ap=Math.round(state.unlockedAchievements.size/10*100);
  const qp=Math.round(state.passedQuizzes.size/8*100);

  ['lessonsCompleted','challengesDone','achievementsDone','quizzesPassed'].forEach((id,i)=>{
    const el=document.getElementById(id);
    if(el) el.textContent=[state.completedLessons.size,state.completedChallenges.size,state.unlockedAchievements.size,state.passedQuizzes.size][i];
  });
  ['lessonsRing','challengesRing','achievementsRing','quizzesRing'].forEach((id,i)=>{
    const el=document.getElementById(id);
    if(el) el.setAttribute('stroke-dasharray',[lp,cp,ap,qp][i]+', 100');
  });

  const p=document.getElementById('p-lessons');if(p)p.textContent=state.completedLessons.size;
  const pc=document.getElementById('p-challenges');if(pc)pc.textContent=state.completedChallenges.size;
  const ps=document.getElementById('p-streak');if(ps)ps.textContent=state.streak;
  const px=document.getElementById('p-xp');if(px)px.textContent=state.xp;
  const pn=document.getElementById('profileName');if(pn)pn.textContent=state.userName;
  const pb=document.getElementById('profileBadge');if(pb)pb.textContent=lvl.badge+' '+lvl.name;
  const nextMin=next?next.min:lvl.min+1;
  const pt=document.getElementById('profileXpText');if(pt)pt.textContent=`${state.xp} / ${nextMin} XP`;
  const pxb=document.getElementById('profileXpBar');if(pxb)pxb.style.width=Math.min(pct,100)+'%';
}

function showLevelUp(lvl){
  document.getElementById('luLevel').textContent=lvl.name;
  document.getElementById('luBadge').textContent=lvl.badge;
  document.getElementById('levelUpOverlay').style.display='flex';
}
function closeLevelUp(){document.getElementById('levelUpOverlay').style.display='none';}

function showNotification(icon,text,dur=3000){
  const n=document.getElementById('notification');
  document.getElementById('notifIcon').textContent=icon;
  document.getElementById('notifText').textContent=text;
  n.classList.add('show');
  setTimeout(()=>n.classList.remove('show'),dur);
}

// ===================================================
// ACHIEVEMENTS
// ===================================================
function checkAchievements(){
  const s={xp:state.xp,lessons:state.completedLessons.size,challenges:state.completedChallenges.size,quizzes:state.passedQuizzes.size,streak:state.streak};
  ACHIEVEMENTS.forEach(a=>{
    if(!state.unlockedAchievements.has(a.id)&&a.condition(s)){
      state.unlockedAchievements.add(a.id);
      showNotification('🏆','إنجاز جديد: '+a.title+'!',4000);
    }
  });
  renderAchievements();
}

function renderAchievements(){
  ['achievementsGrid','profileAchievements'].forEach(id=>{
    const g=document.getElementById(id); if(!g)return;
    g.innerHTML=ACHIEVEMENTS.map(a=>`
      <div class="achievement-card ${state.unlockedAchievements.has(a.id)?'unlocked':''}">
        <div class="ach-icon">${a.icon}</div>
        <div class="ach-title">${a.title}</div>
        <div class="ach-desc">${a.desc}</div>
        ${!state.unlockedAchievements.has(a.id)?'<div class="ach-locked">🔒</div>':''}
      </div>`).join('');
  });
}

// ===================================================
// CHAPTERS / LESSONS
// ===================================================
function renderChapters(){
  const g=document.getElementById('chaptersGrid'); if(!g)return;
  g.innerHTML=CHAPTERS.map((ch,ci)=>{
    const done=ch.lessons.filter(l=>state.completedLessons.has(l.id)).length;
    const pct=Math.round(done/ch.lessons.length*100);
    return `<div class="chapter-card">
      <div class="chapter-color-bar" style="background:${ch.color}"></div>
      <div class="chapter-body">
        <div class="chapter-num">الفصل ${ci+1}</div>
        <div class="chapter-title">${ch.icon} ${ch.title}</div>
        <div class="chapter-desc">${ch.desc}</div>
        <div class="chapter-lessons">
          ${ch.lessons.slice(0,4).map(l=>`
            <div class="chapter-lesson-item" onclick="openLesson(${ci},'${l.id}')">
              <div class="cli-icon ${state.completedLessons.has(l.id)?'done':''}">${state.completedLessons.has(l.id)?'✓':''}</div>
              <span>${l.title}</span>
              <span style="margin-right:auto;font-size:11px;color:var(--text-dim)">${l.duration}</span>
            </div>`).join('')}
          ${ch.lessons.length>4?`<div style="font-size:12px;color:var(--text-dim);text-align:center;padding:6px">+${ch.lessons.length-4} دروس</div>`:''}
        </div>
      </div>
      <div class="chapter-footer">
        <span style="font-size:12px;color:var(--text-secondary)">${done}/${ch.lessons.length}</span>
        <div class="chapter-progress-bar"><div class="chapter-progress-fill" style="width:${pct}%"></div></div>
        <span class="chapter-pct">${pct}%</span>
      </div>
    </div>`;
  }).join('');
}

function openLesson(ci,lid){
  const ch=CHAPTERS[ci];
  const li=ch.lessons.findIndex(l=>l.id===lid);
  if(li===-1)return;
  state.currentLessonChapter=ci; state.currentLessonIndex=li;
  renderLessonView();
  document.getElementById('chaptersGrid').style.display='none';
  document.getElementById('lessonView').style.display='block';
}

function renderLessonView(){
  const ch=CHAPTERS[state.currentLessonChapter];
  const lesson=ch.lessons[state.currentLessonIndex];
  document.getElementById('lessonTitle').textContent=lesson.title;
  document.getElementById('lessonBreadcrumb').textContent=ch.title+' / '+lesson.title;
  document.getElementById('lessonMeta').innerHTML=`<span class="lm-tag">⏱ ${lesson.duration}</span><span class="lm-tag">📊 ${lesson.difficulty}</span><span class="lm-tag">${state.completedLessons.has(lesson.id)?'✅ مكتمل':'📖 جديد'}</span>`;
  document.getElementById('lessonContent').innerHTML=lesson.content;
  document.getElementById('completeLessonBtn').textContent=state.completedLessons.has(lesson.id)?'✅ مكتمل بالفعل':'إكمال الدرس ✅';
  document.getElementById('lessonTOC').innerHTML=`<div class="toc-title">دروس الفصل</div>`+ch.lessons.map((l,i)=>`
    <div class="toc-item ${i===state.currentLessonIndex?'active':''}" onclick="openLesson(${state.currentLessonChapter},'${l.id}')">
      <div class="toc-dot"></div><span>${l.title}</span>
      ${state.completedLessons.has(l.id)?'<span style="margin-right:auto">✅</span>':''}
    </div>`).join('');
  document.getElementById('prevLessonBtn').style.visibility=state.currentLessonIndex>0?'visible':'hidden';
  document.getElementById('nextLessonBtn').style.visibility=state.currentLessonIndex<ch.lessons.length-1?'visible':'hidden';
}

function closeLessonView(){
  document.getElementById('lessonView').style.display='none';
  document.getElementById('chaptersGrid').style.display='grid';
  renderChapters();
}

function completeLesson(){
  const lesson=CHAPTERS[state.currentLessonChapter].lessons[state.currentLessonIndex];
  if(!state.completedLessons.has(lesson.id)){
    state.completedLessons.add(lesson.id);
    addXP(25); state.streak=Math.max(state.streak,1);
    showNotification('⭐','أكملت: '+lesson.title+' (+25 XP)!');
    saveState(); renderLessonView(); updateStatsUI();
  }
}

function navigateLesson(dir){
  const ch=CHAPTERS[state.currentLessonChapter];
  const ni=state.currentLessonIndex+dir;
  if(ni>=0&&ni<ch.lessons.length){state.currentLessonIndex=ni;renderLessonView();}
}

// ===================================================
// PYODIDE
// ===================================================
let pyodide=null, pyodideLoading=false, pyodideReady=false;

async function ensurePyodide(){
  if(pyodideReady)return true;
  if(pyodideLoading){await new Promise(r=>setTimeout(r,500));return pyodideReady;}
  pyodideLoading=true;
  addTerminalLine('⏳ جاري تحميل Python... لحظة واحدة','info');
  try{
    pyodide=await loadPyodide({indexURL:'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/'});
    pyodideReady=true;
    addTerminalLine('✅ Python جاهز! 🐍','success');
    return true;
  }catch(e){
    addTerminalLine('❌ فشل تحميل Python — تأكد من الإنترنت','error');
    pyodideLoading=false;return false;
  }
}

function addTerminalLine(text,type='output'){
  const term=document.getElementById('terminalOutput');
  const line=document.createElement('div');
  line.className='terminal-line '+type;
  line.textContent=text;
  term.appendChild(line);
  term.scrollTop=term.scrollHeight;
}

async function runCode(){
  const code=document.getElementById('codeEditor').value;
  if(!code.trim())return;
  const btn=document.getElementById('runBtn');
  btn.disabled=true; btn.textContent='⏳ تشغيل...';
  addTerminalLine('$ python main.py','cmd');
  const ready=await ensurePyodide();
  if(!ready){btn.disabled=false;btn.textContent='▶ تشغيل';return;}
  try{
    pyodide.setStdout({batched:t=>addTerminalLine(t,'output')});
    pyodide.setStderr({batched:t=>addTerminalLine(t,'error')});
    await pyodide.runPythonAsync(code);
    addTerminalLine('── انتهى التشغيل ──','info');
  }catch(e){addTerminalLine('❌ '+e.message,'error');}
  btn.disabled=false; btn.textContent='▶ تشغيل';
}

function clearEditor(){document.getElementById('codeEditor').value='';updateLineNumbers();}
function clearTerminal(){document.getElementById('terminalOutput').innerHTML='<div class="terminal-welcome"><div class="tw-line">Terminal جاهز 🐍</div><div class="tw-line tw-dim">──────────────────</div></div>';}
function copyCode(){navigator.clipboard.writeText(document.getElementById('codeEditor').value).then(()=>showNotification('📋','تم نسخ الكود!'));}

function updateLineNumbers(){
  const ed=document.getElementById('codeEditor');
  if(!ed)return;
  const lines=(ed.value.match(/\n/g)||[]).length+1;
  document.getElementById('lineNumbers').textContent=Array.from({length:lines},(_,i)=>i+1).join('\n');
}

const codeEditor=document.getElementById('codeEditor');
if(codeEditor){
  codeEditor.addEventListener('input',updateLineNumbers);
  codeEditor.addEventListener('keydown',e=>{
    if(e.key==='Tab'){
      e.preventDefault();
      const s=e.target.selectionStart;
      e.target.value=e.target.value.substring(0,s)+'    '+e.target.value.substring(e.target.selectionEnd);
      e.target.selectionStart=e.target.selectionEnd=s+4;
      updateLineNumbers();
    }
  });
}

const SNIPPETS={
  hello:'print("أهلاً يا عالم! 🌍")\nprint("أنا بتعلم Python")',
  variables:'name = "علي"\nage = 25\ncity = "بغداد"\nprint(f"الاسم: {name}")\nprint(f"العمر: {age}")\nprint(f"المدينة: {city}")',
  loop:'for i in range(1, 6):\n    print(f"رقم {i}: " + "⭐"*i)\n\nfruits = ["تفاح","موز","عنب"]\nfor f in fruits:\n    print(f"🍎 {f}")',
  function:'def greet(name, city="بغداد"):\n    return f"أهلاً {name} من {city}!"\n\nprint(greet("علي"))\nprint(greet("سارة","البصرة"))',
  list:'nums=[1,2,3,4,5]\nprint(f"القائمة: {nums}")\nprint(f"المجموع: {sum(nums)}")\nprint(f"الأكبر: {max(nums)}")\nnums.append(6)\nprint(f"بعد الإضافة: {nums}")',
  dict:'person={"name":"علي","age":25,"skills":["Python","AI"]}\nfor k,v in person.items():\n    print(f"{k}: {v}")'
};
function loadSnippet(name){const ed=document.getElementById('codeEditor');if(ed){ed.value=SNIPPETS[name]||'';updateLineNumbers();}}

window.runInlineCode=async function(btn){
  const pre=btn.closest('.code-block').querySelector('pre');
  const raw=pre.textContent;
  navigateTo('terminal');
  setTimeout(async()=>{
    const ed=document.getElementById('codeEditor');
    if(ed){ed.value=raw;updateLineNumbers();}
    await runCode();
  },100);
};

// ===================================================
// CHALLENGES
// ===================================================
function renderChallenges(filter='all'){
  const list=document.getElementById('challengesList'); if(!list)return;
  const filtered=filter==='all'?CHALLENGES:CHALLENGES.filter(c=>c.difficulty===filter);
  list.innerHTML=filtered.map((ch,i)=>{
    const done=state.completedChallenges.has(ch.id);
    const diffLabel=ch.difficulty==='easy'?'🟢 سهل':ch.difficulty==='medium'?'🟡 متوسط':'🔴 صعب';
    return `<div class="challenge-card ${done?'done':''}" onclick="openChallenge(${ch.id})">
      <div class="ch-rank">${String(i+1).padStart(2,'0')}</div>
      <div class="ch-info">
        <div class="ch-title">${ch.title} ${done?'✅':''}</div>
        <div class="ch-desc">${ch.desc}</div>
        <div class="ch-tags"><span class="ch-tag ${ch.difficulty}">${diffLabel}</span></div>
      </div>
      <div class="ch-xp"><div class="ch-xp-num">${ch.xp}</div><div class="ch-xp-lbl">XP</div></div>
    </div>`;
  }).join('');
}

function filterChallenges(f){
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  event.target.classList.add('active');
  renderChallenges(f);
}

function openChallenge(id){
  const ch=CHALLENGES.find(c=>c.id===id); if(!ch)return;
  state.currentChallengeId=id;
  const diffColor=ch.difficulty==='easy'?'rgba(52,211,153,.1)':ch.difficulty==='medium'?'rgba(251,191,36,.1)':'rgba(248,113,113,.1)';
  const diffText=ch.difficulty==='easy'?'#34d399':ch.difficulty==='medium'?'#fbbf24':'#f87171';
  const diffLabel=ch.difficulty==='easy'?'🟢 سهل':ch.difficulty==='medium'?'🟡 متوسط':'🔴 صعب';
  document.getElementById('challengeModalContent').innerHTML=`
    <div class="cm-title">${ch.title}</div>
    <span class="cm-badge" style="background:${diffColor};color:${diffText};border:1px solid ${diffText}">${diffLabel} — ${ch.xp} XP</span>
    <div class="cm-desc">${ch.desc}</div>
    <div class="cm-io"><div class="cm-io-label">المطلوب:</div><div style="color:var(--cyan)">${ch.expected}</div></div>
    <div class="cm-io"><div class="cm-io-label">💡 تلميح:</div><div style="color:var(--yellow)">${ch.hint}</div></div>`;
  document.getElementById('challengeEditor').value=ch.starter||'';
  document.getElementById('challengeOutput').innerHTML='';
  document.getElementById('challengeResult').innerHTML='';
  document.getElementById('challengeModal').style.display='flex';
  const ln=document.getElementById('challengeLineNums');
  const editor=document.getElementById('challengeEditor');
  if(editor&&ln){
    const refresh=()=>{const l=(editor.value.match(/\n/g)||[]).length+1;ln.textContent=Array.from({length:l},(_,i)=>i+1).join('\n');};
    editor.oninput=refresh; refresh();
    editor.onkeydown=e=>{if(e.key==='Tab'){e.preventDefault();const s=e.target.selectionStart;e.target.value=e.target.value.substring(0,s)+'    '+e.target.value.substring(e.target.selectionEnd);e.target.selectionStart=e.target.selectionEnd=s+4;refresh();}};
  }
}

function closeChallengeModal(){document.getElementById('challengeModal').style.display='none';}

async function runChallengeCode(){
  const ch=CHALLENGES.find(c=>c.id===state.currentChallengeId); if(!ch)return;
  const code=document.getElementById('challengeEditor').value;
  const output=document.getElementById('challengeOutput');
  output.innerHTML='';
  const ready=await ensurePyodide(); if(!ready)return;
  let captured=[];
  try{
    pyodide.setStdout({batched:t=>{captured.push(t);const l=document.createElement('div');l.className='terminal-line output';l.textContent=t;output.appendChild(l);}});
    pyodide.setStderr({batched:t=>{const l=document.createElement('div');l.className='terminal-line error';l.textContent=t;output.appendChild(l);}});
    await pyodide.runPythonAsync(code);
  }catch(e){const l=document.createElement('div');l.className='terminal-line error';l.textContent='❌ '+e.message;output.appendChild(l);}
  const result=captured.join('\n').trim();
  const expected=ch.expected.trim();
  const pass=ch.expected==='random'?result.length>0:result===expected||result.startsWith(expected.split('\n')[0]);
  const rd=document.getElementById('challengeResult');
  if(pass){
    if(!state.completedChallenges.has(ch.id)){
      state.completedChallenges.add(ch.id);
      addXP(ch.xp);
      showNotification('🎉','تحدي مكتمل! +'+ch.xp+' XP');
      saveState(); renderChallenges();
    }
    rd.innerHTML=`<div class="result-success">🎉 ممتاز! الإجابة صحيحة! +${ch.xp} XP</div>`;
  }else{
    rd.innerHTML=`<div class="result-fail">❌ غلط — حاول مرة ثانية<br><small style="opacity:.7">المطلوب: ${ch.expected.split('\n')[0]}...</small></div>`;
  }
}

// ===================================================
// PROJECTS
// ===================================================
function renderProjects(){
  const g=document.getElementById('projectsGrid'); if(!g)return;
  g.innerHTML=PROJECTS.map(p=>`
    <div class="project-card" onclick="openProject(${p.id})">
      <div class="project-img" style="background:${p.bg}">${p.icon}</div>
      <div class="project-body">
        <span class="project-difficulty" style="background:${p.dColor};color:${p.dText}">${p.difficulty}</span>
        <div class="project-title">${p.title}</div>
        <div class="project-desc">${p.desc}</div>
        <div class="project-steps">${p.steps.length} خطوات</div>
      </div>
    </div>`).join('');
}

function openProject(id){
  const p=PROJECTS.find(pr=>pr.id===id); if(!p)return;
  document.getElementById('projectsGrid').style.display='none';
  const pv=document.getElementById('projectView');
  pv.style.display='block';
  document.getElementById('projectViewContent').innerHTML=`
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px">
      <div style="font-size:48px;width:80px;height:80px;background:${p.bg};border-radius:16px;display:flex;align-items:center;justify-content:center">${p.icon}</div>
      <div><h2 style="font-family:var(--font-display);font-size:28px">${p.title}</h2><p style="color:var(--text-secondary)">${p.desc}</p></div>
    </div>
    <div class="project-steps-list">
      ${p.steps.map((step,i)=>`
        <div class="proj-step">
          <div class="proj-step-num">${i+1}</div>
          <div class="proj-step-body">
            <div class="proj-step-title">${step.title}</div>
            <div class="proj-step-desc">${step.desc}</div>
            <div class="code-block" style="margin-top:12px">
              <div class="code-block-header">
                <span class="cb-filename">step${i+1}.py</span>
                <button class="cb-run-btn" onclick="loadProjectStep(${JSON.stringify(step.code).replace(/'/g,"&#39;")})">▶ جرب في Terminal</button>
              </div>
              <pre>${escHtml(step.code)}</pre>
            </div>
          </div>
        </div>`).join('')}
    </div>`;
}

function closeProjectView(){
  document.getElementById('projectView').style.display='none';
  document.getElementById('projectsGrid').style.display='grid';
}

function loadProjectStep(code){
  navigateTo('terminal');
  setTimeout(()=>{
    const ed=document.getElementById('codeEditor');
    if(ed){ed.value=code;updateLineNumbers();}
  },100);
}

function escHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

// ===================================================
// DICTIONARY
// ===================================================
let dictFilter='all';
function renderDictionary(search=''){
  const g=document.getElementById('dictGrid'); if(!g)return;
  let items=DICTIONARY;
  if(dictFilter!=='all') items=items.filter(d=>d.cat===dictFilter);
  if(search) items=items.filter(d=>d.cmd.toLowerCase().includes(search.toLowerCase())||d.desc.includes(search));
  g.innerHTML=items.map(d=>`
    <div class="dict-card">
      <div class="dict-cmd">${d.cmd}</div>
      <div class="dict-category">${d.cat}</div>
      <div class="dict-desc">${d.desc}</div>
      <div class="dict-example">${escHtml(d.example)}</div>
    </div>`).join('');
  const cats=[...new Set(DICTIONARY.map(d=>d.cat))];
  const catEl=document.getElementById('dictCategories');
  if(catEl&&catEl.children.length===0){
    catEl.innerHTML=`<button class="dict-cat-btn active" onclick="setDictCat('all',this)">الكل</button>`+cats.map(c=>`<button class="dict-cat-btn" onclick="setDictCat('${c}',this)">${c}</button>`).join('');
  }
}

function setDictCat(cat,btn){
  dictFilter=cat;
  document.querySelectorAll('.dict-cat-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderDictionary(document.getElementById('dictSearch').value||'');
}

function filterDictionary(val){renderDictionary(val);}

// ===================================================
// QUIZZES
// ===================================================
function renderQuizzes(){
  const g=document.getElementById('quizzesGrid'); if(!g)return;
  g.innerHTML=QUIZZES.map(q=>{
    const score=state.passedQuizzes.has(q.id);
    return `<div class="quiz-card" onclick="startQuiz(${q.id})">
      ${score?'<div class="quiz-score">✅ اجتزته</div>':''}
      <div class="quiz-icon">${q.icon}</div>
      <div class="quiz-title">${q.title}</div>
      <div class="quiz-desc">اختبار الفصل ${q.chapter+1}</div>
      <div class="quiz-meta"><span>❓ ${q.questions.length} أسئلة</span><span>🏆 ${q.questions.length*10} XP</span></div>
    </div>`;
  }).join('');
}

function startQuiz(id){
  const quiz=QUIZZES.find(q=>q.id===id); if(!quiz)return;
  state.currentQuizId=id; state.currentQuizQ=0; state.currentQuizScore=0;
  document.getElementById('quizzesGrid').style.display='none';
  document.getElementById('quizView').style.display='block';
  renderQuizQuestion();
}

function renderQuizQuestion(){
  const quiz=QUIZZES.find(q=>q.id===state.currentQuizId);
  const q=quiz.questions[state.currentQuizQ];
  const pct=Math.round(state.currentQuizQ/quiz.questions.length*100);
  document.getElementById('quizContent').innerHTML=`
    <div class="quiz-header">
      <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
      <div style="font-size:13px;color:var(--text-secondary)">السؤال ${state.currentQuizQ+1} من ${quiz.questions.length}</div>
    </div>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-options">
      ${q.options.map((opt,i)=>`<div class="quiz-option" onclick="selectOption(${i})">${opt}</div>`).join('')}
    </div>
    <div id="quizExp" style="display:none"></div>
    <button id="nextQBtn" class="btn-primary" style="display:none;margin-top:12px" onclick="nextQuestion()">${state.currentQuizQ<quiz.questions.length-1?'السؤال التالي →':'النتيجة النهائية 🏆'}</button>`;
}

function selectOption(idx){
  const quiz=QUIZZES.find(q=>q.id===state.currentQuizId);
  const q=quiz.questions[state.currentQuizQ];
  document.querySelectorAll('.quiz-option').forEach((opt,i)=>{
    opt.style.pointerEvents='none';
    if(i===q.correct) opt.classList.add('correct');
    else if(i===idx&&i!==q.correct) opt.classList.add('wrong');
  });
  if(idx===q.correct) state.currentQuizScore++;
  const exp=document.getElementById('quizExp');
  if(exp){exp.style.display='block';exp.className='quiz-explanation';exp.textContent='💡 '+q.exp;}
  const btn=document.getElementById('nextQBtn');
  if(btn) btn.style.display='block';
}

function nextQuestion(){
  const quiz=QUIZZES.find(q=>q.id===state.currentQuizId);
  state.currentQuizQ++;
  if(state.currentQuizQ>=quiz.questions.length) showQuizResult();
  else renderQuizQuestion();
}

function showQuizResult(){
  const quiz=QUIZZES.find(q=>q.id===state.currentQuizId);
  const pct=Math.round(state.currentQuizScore/quiz.questions.length*100);
  const pass=pct>=60;
  if(pass&&!state.passedQuizzes.has(quiz.id)){
    state.passedQuizzes.add(quiz.id);
    addXP(quiz.questions.length*10);
    showNotification('🎯','اجتزت الاختبار! +'+quiz.questions.length*10+' XP');
    saveState();
  }
  const emoji=pct===100?'🏆':pct>=80?'🎉':pct>=60?'👍':'😅';
  document.getElementById('quizContent').innerHTML=`
    <div class="quiz-result">
      <div class="qr-emoji">${emoji}</div>
      <div class="qr-title">${pass?'ممتاز!':'حاول مرة ثانية'}</div>
      <div class="qr-score">${pct}%</div>
      <div class="qr-msg">${state.currentQuizScore} من ${quiz.questions.length} إجابات صحيحة</div>
      <div style="display:flex;gap:12px;justify-content:center">
        <button class="btn-primary" onclick="startQuiz(${quiz.id})">إعادة الاختبار 🔄</button>
        <button class="btn-secondary" onclick="closeQuizView()">← رجوع</button>
      </div>
    </div>`;
}

function closeQuizView(){
  document.getElementById('quizView').style.display='none';
  document.getElementById('quizzesGrid').style.display='grid';
  renderQuizzes();
}

// ===================================================
// COMMUNITY
// ===================================================
function renderCommunity(){
  const posts=document.getElementById('communityPosts'); if(!posts)return;
  posts.innerHTML=state.communityPosts.map(p=>`
    <div class="post-card">
      <div class="post-header">
        <div class="post-avatar">${p.author[0]}</div>
        <div class="post-meta"><div class="post-author">${p.author}</div><div class="post-time">${p.time}</div></div>
      </div>
      <div class="post-title">${p.title}</div>
      <div class="post-body">${p.body}</div>
      <div class="post-footer">
        <button class="post-action" onclick="likePost(${p.id})">❤️ ${p.likes} إعجاب</button>
        <span class="post-action">💬 ${p.answers} إجابات</span>
      </div>
    </div>`).join('');
  const tc=document.getElementById('topContributors'); if(!tc)return;
  const contribs=[{name:'🧑 محمد علي',xp:1240},{name:'👩 زينب حسن',xp:980},{name:'🧑 أحمد كريم',xp:750},{name:'👩 نور العراق',xp:620},{name:'🧑 حيدر قاسم',xp:480}];
  tc.innerHTML=contribs.map((c,i)=>`
    <div class="contributor-item">
      <div class="contrib-rank">${i+1}</div>
      <div class="contrib-avatar">${c.name[0]}</div>
      <div class="contrib-info"><div class="contrib-name">${c.name.substring(2)}</div><div class="contrib-xp">⭐ ${c.xp} XP</div></div>
    </div>`).join('');
}

function likePost(id){
  const post=state.communityPosts.find(p=>p.id===id);
  if(post){post.likes++;saveState();renderCommunity();}
}

function addPost(){
  const title=document.getElementById('postTitle').value.trim();
  const body=document.getElementById('postBody').value.trim();
  if(!title||!body){showNotification('⚠️','أضف العنوان والمحتوى');return;}
  state.communityPosts.unshift({id:Date.now(),author:'🧑 '+state.userName,title,body,time:'الآن',likes:0,answers:0});
  document.getElementById('postTitle').value='';
  document.getElementById('postBody').value='';
  saveState(); renderCommunity();
  showNotification('✅','تم نشر سؤالك!');
}

// ===================================================
// SEARCH
// ===================================================
const searchInput=document.getElementById('searchInput');
const searchResults=document.getElementById('searchResults');

if(searchInput){
  searchInput.addEventListener('input',()=>{
    const q=searchInput.value.trim().toLowerCase();
    if(!q){searchResults.classList.remove('show');return;}
    const results=[];
    CHAPTERS.forEach(ch=>ch.lessons.forEach(l=>{
      if(l.title.includes(q)||l.title.toLowerCase().includes(q))
        results.push({type:'درس',title:l.title,action:`openLesson(${ch.id},'${l.id}')`});
    }));
    DICTIONARY.filter(d=>d.cmd.toLowerCase().includes(q)||d.desc.includes(q)).slice(0,3).forEach(d=>{
      results.push({type:'أمر',title:d.cmd+' — '+d.desc,action:`navigateTo('dictionary')`});
    });
    CHALLENGES.filter(c=>c.title.includes(q)||c.desc.includes(q)).slice(0,2).forEach(c=>{
      results.push({type:'تحدي',title:c.title,action:`openChallenge(${c.id})`});
    });
    if(results.length===0){searchResults.classList.remove('show');return;}
    searchResults.innerHTML=results.slice(0,8).map(r=>`
      <div class="search-result-item" onclick="${r.action};searchResults.classList.remove('show');searchInput.value=''">
        <span class="sri-tag">${r.type}</span>
        <span class="sri-title">${r.title}</span>
      </div>`).join('');
    searchResults.classList.add('show');
  });
  document.addEventListener('click',e=>{if(!e.target.closest('.topbar-search'))searchResults.classList.remove('show');});
}

// ===================================================
// PROFILE EDIT
// ===================================================
function editProfile(){
  const name=prompt('شنو اسمك؟',state.userName);
  if(name&&name.trim()){state.userName=name.trim();saveState();updateStatsUI();showNotification('✅','تم تحديث الملف!');}
}

// ===================================================
// INIT
// ===================================================
loadState();
updateStatsUI();
renderChapters();
renderAchievements();

// Update streak daily
const today=new Date().toDateString();
const lastVisit=localStorage.getItem('ppLastVisit');
if(lastVisit){
  const diff=(new Date(today)-new Date(lastVisit))/(1000*60*60*24);
  if(diff<=1) state.streak++;
  else if(diff>1) state.streak=1;
}else state.streak=1;
localStorage.setItem('ppLastVisit',today);
saveState(); updateStatsUI();

console.log('%c🐍 Pink Python Platform v1.0','color:#ff78a0;font-size:20px;font-weight:bold');
console.log('%cتطوير: Hussain Ali Al-Saqry','color:#4f9cf9;font-size:14px');
console.log('%ccontact: hussinalialsqry@gmail.com | +9647773615247','color:#34d399;font-size:12px');
