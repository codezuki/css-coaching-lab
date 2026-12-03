const lessons = [
{title:"CSS mindset & setup",short:"Start here",meta:"SESSION 01 · FOUNDATIONS",intro:"CSS is the presentation layer of the web. You will learn to read a rule, predict its effect, and make deliberate visual changes.",concept:"A CSS rule selects one or more HTML elements, then applies declarations made of a property and a value.",content:`<p>Think of a webpage as three layers: HTML gives it structure, CSS controls presentation, and JavaScript adds behavior. A CSS rule has a <b>selector</b> and a declaration block.</p><pre class="code-sample">.notice {\n  color: #253047;\n  background: #eef0ff;\n  padding: 16px;\n}</pre><ul><li><b>Selector:</b> <code class="inline-code">.notice</code> targets elements whose class is notice.</li><li><b>Property:</b> <code class="inline-code">color</code> is what you want to change.</li><li><b>Value:</b> <code class="inline-code">#253047</code> is the chosen color.</li></ul><p>Put styles in a separate <code class="inline-code">styles.css</code> file and connect it using <code class="inline-code">&lt;link rel="stylesheet" href="styles.css"&gt;</code> inside the HTML head.</p>`,challengeTitle:"Make a first visual change",challenge:"Open Magic Slate and make the preview card feel more rounded and spacious.",steps:["Change border-radius to 28px.","Increase padding to 30px.","Change the button background to a color you like."],hint:"In Magic Slate, look for the .demo-card border-radius and padding, and the .demo-button background.",level:"Beginner",question:"Which part of a CSS rule chooses the HTML element to style?",options:["The value","The selector","The semicolon"],answer:1,why:"The selector targets the element(s). Properties and values describe the styling."},
{title:"Selectors & specificity",short:"Selectors",meta:"SESSION 02 · TARGETING",intro:"Learn how to target exactly the elements you mean, and understand why one rule may override another.",concept:"Selectors match HTML elements. Specificity helps the browser decide which competing declaration wins.",content:`<p>Common selectors:</p><pre class="code-sample">p { color: #455; }          /* element */\n.card { padding: 16px; }    /* class */\n#hero { min-height: 300px; }/* id */\n.card p { line-height: 1.7; }/* descendant */\nbutton:hover { opacity: .85; }/* state */</pre><ul><li>Prefer reusable <b>class selectors</b> for everyday styling.</li><li>IDs are best kept unique and used sparingly for styling.</li><li>More specific selectors can beat less specific ones. Source order resolves ties.</li><li>Avoid escalating into long selector chains; they are hard to maintain.</li></ul>`,challengeTitle:"Target one element precisely",challenge:"Imagine a page with multiple cards. You want only the featured card to have a purple border.",steps:["Give that card class=\"card featured\".","Write a .featured selector.","Avoid styling every article or every div."],hint:"A class selector starts with a dot: .featured { border: 2px solid purple; }",level:"Beginner",question:"Which selector targets every element with class=\"primary\"?",options:["#primary",".primary","primary"],answer:1,why:"A dot targets a class. A # targets an ID, and a bare word targets an element."},
{title:"The box model",short:"Box model",meta:"SESSION 03 · SPACING",intro:"The box model explains why elements take up more space than their text alone. It is the foundation of predictable layout.",concept:"Every element is a box: content, padding, border, and margin. box-sizing: border-box makes declared widths easier to reason about.",content:`<pre class="code-sample">* {\n  box-sizing: border-box;\n}\n.card {\n  width: 320px;\n  padding: 24px;\n  border: 1px solid #ddd;\n  margin: 16px;\n}</pre><ul><li><b>Content:</b> text, image, or child elements.</li><li><b>Padding:</b> space inside the border.</li><li><b>Border:</b> visible edge around the padding/content.</li><li><b>Margin:</b> space outside the border, separating neighbors.</li></ul><p>With the default content-box model, padding and border add to the declared width. With border-box, they are included in it.</p>`,challengeTitle:"Fix a cramped card",challenge:"Use Magic Slate to make the preview feel less cramped without making its outside width huge.",steps:["Increase padding in small steps.","Try a 1px border and compare it with no border.","Change margin only when you need space outside the card."],hint:"Padding changes the space inside the card. Margin changes the space around it.",level:"Beginner",question:"Which property adds space between content and its border?",options:["margin","padding","outline"],answer:1,why:"Padding is inside the border. Margin is outside the border."},
{title:"Typography & color",short:"Type & color",meta:"SESSION 04 · VISUAL HIERARCHY",intro:"Good interfaces are easy to scan. Type scale, line-height, contrast, and consistent color choices create that clarity.",concept:"Typography is a system, not a collection of random font sizes. Use a small scale and readable line-height.",content:`<pre class="code-sample">body {\n  font-family: Arial, sans-serif;\n  color: #20283a;\n  line-height: 1.6;\n}\nh1 {\n  font-size: 2rem;\n  line-height: 1.15;\n  letter-spacing: -0.03em;\n}\n.muted { color: #687185; }</pre><ul><li>Use strong contrast for important text and softer color for supporting text.</li><li>Use unitless line-height for flexible text rhythm.</li><li>Keep body text comfortable to read; test on a phone-sized viewport.</li><li>Use design tokens such as <code class="inline-code">--color-primary</code> to avoid slightly different versions of the same color.</li></ul>`,challengeTitle:"Build a readable hierarchy",challenge:"Make the heading prominent while keeping the paragraph calm and readable.",steps:["Set a clear heading size and line-height.","Use a muted but readable paragraph color.","Use one accent color for the main action."],hint:"A larger font-size plus a tighter line-height often creates a strong heading. Don't make supporting text too pale.",level:"Beginner",question:"What does line-height mainly control?",options:["Space between lines of text","Space outside the element","The width of a font"],answer:0,why:"line-height controls the height of each line box, affecting vertical rhythm and readability."},
{title:"Flexbox layouts",short:"Flexbox",meta:"SESSION 05 · ONE-DIMENSIONAL LAYOUT",intro:"Flexbox is ideal for arranging items in a row or column: nav bars, toolbars, button groups, and aligned card content.",concept:"The parent becomes a flex container. Its children become flex items, which can be aligned and distributed along a main axis and cross axis.",content:`<pre class="code-sample">.toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n}\n.actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}</pre><ul><li><code class="inline-code">display: flex</code> activates Flexbox on the parent.</li><li><code class="inline-code">justify-content</code> distributes items along the main axis.</li><li><code class="inline-code">align-items</code> aligns items on the cross axis.</li><li><code class="inline-code">gap</code> creates consistent space between children.</li><li><code class="inline-code">flex-wrap: wrap</code> lets items move to another line when needed.</li></ul>`,challengeTitle:"Create a responsive toolbar",challenge:"Arrange a logo on the left and two action buttons on the right.",steps:["Set the parent to display:flex.","Use align-items:center.","Use justify-content:space-between and gap:12px.","Test what happens when the available width shrinks."],hint:"Flexbox goes on the parent, not on each child. Start with display:flex.",level:"Beginner → Intermediate",question:"Which property aligns flex items along the main axis?",options:["align-items","justify-content","flex-wrap"],answer:1,why:"justify-content controls distribution along the main axis; align-items handles the cross axis."},
{title:"CSS Grid",short:"Grid",meta:"SESSION 06 · TWO-DIMENSIONAL LAYOUT",intro:"Grid shines when you need rows and columns together, such as dashboards, galleries, and responsive card collections.",concept:"Define columns on the grid parent, then let the browser distribute child items across that structure.",content:`<pre class="code-sample">.card-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 16px;\n}\n@media (max-width: 760px) {\n  .card-grid {\n    grid-template-columns: 1fr;\n  }\n}</pre><ul><li><code class="inline-code">fr</code> means a fraction of available space.</li><li><code class="inline-code">repeat()</code> avoids repeating the same track definition.</li><li><code class="inline-code">minmax(0, 1fr)</code> helps prevent long content from forcing columns wider than intended.</li><li>Grid and Flexbox work together: Grid for page/card structure, Flexbox for component alignment.</li></ul>`,challengeTitle:"Create a card grid",challenge:"Plan a dashboard with three equal cards on desktop and one column on mobile.",steps:["Use display:grid on the container.","Define three equal columns with repeat().","Add gap for consistent gutters.","Add a media query for a narrow screen."],hint:"Try grid-template-columns: repeat(3, minmax(0, 1fr)); then switch to 1fr in a media query.",level:"Intermediate",question:"Which is the strongest default choice for a layout with rows and columns?",options:["CSS Grid","text-align","position: absolute"],answer:0,why:"Grid is designed for two-dimensional layouts. Flexbox is especially useful for one-dimensional alignment."},
{title:"Responsive design",short:"Responsive",meta:"SESSION 07 · ADAPTIVE UI",intro:"Responsive design lets the same interface work across phones, tablets, and desktops without creating a separate site for each device.",concept:"Start with flexible sizing and content-first layouts, then use media queries only where the design needs a change.",content:`<pre class="code-sample">.page {\n  width: min(100% - 32px, 1120px);\n  margin-inline: auto;\n}\nimg { max-width: 100%; height: auto; }\n@media (max-width: 700px) {\n  .sidebar { display: none; }\n  .layout { grid-template-columns: 1fr; }\n}</pre><ul><li>Use flexible widths, max-width, percentages, and <code class="inline-code">min()</code>/<code class="inline-code">max()</code>/<code class="inline-code">clamp()</code>.</li><li>Choose breakpoints when content becomes awkward, not only because a device has a specific name.</li><li>Test keyboard focus, touch targets, text wrapping, and horizontal overflow.</li><li>Use the viewport meta tag in HTML so mobile browsers render the layout at device width.</li></ul>`,challengeTitle:"Make a card layout mobile-friendly",challenge:"The layout should fit a narrow phone without sideways scrolling.",steps:["Make images fluid with max-width:100%.","Use a single-column layout at a narrow breakpoint.","Check long headings and buttons for overflow."],hint:"A media query can override a desktop grid: @media (max-width: 700px) { .grid { grid-template-columns: 1fr; } }",level:"Intermediate",question:"When is a good time to add a breakpoint?",options:["At every common device width, automatically","When the content/layout needs to change","Only when the page uses images"],answer:1,why:"Breakpoints should respond to the design's needs, not a fixed list of device labels."},
{title:"Reusable classes & polish",short:"Class systems",meta:"SESSION 08 · PROFESSIONAL PRACTICE",intro:"Professional CSS is maintainable CSS. Reusable classes, tokens, states, and small component rules help a UI grow without becoming fragile.",concept:"Create a small vocabulary of predictable classes and variables. Keep component-specific styles separate from reusable utilities.",content:`<pre class="code-sample">:root {\n  --color-primary: #5b5ce2;\n  --color-text: #182033;\n  --space-3: 12px;\n  --radius-card: 16px;\n}\n.card { border-radius: var(--radius-card); }\n.text-muted { color: #70798c; }\n.flex { display: flex; }\n.items-center { align-items: center; }\n.gap-3 { gap: var(--space-3); }\n.button:focus-visible {\n  outline: 3px solid #a6a7ff;\n  outline-offset: 3px;\n}</pre><ul><li>Use component classes like <code class="inline-code">.profile-card</code> for meaningful UI units.</li><li>Use utilities like <code class="inline-code">.text-muted</code> or <code class="inline-code">.gap-3</code> for repeatable small rules.</li><li>Use CSS custom properties for shared colors, spacing, and radii.</li><li>Style hover and keyboard focus states; don't remove focus outlines without a visible replacement.</li><li>Group styles by component and remove unused or duplicate rules as you learn.</li></ul>`,challengeTitle:"Build a mini class toolkit",challenge:"Create a small set of reusable classes for a card, muted text, spacing, and a primary button.",steps:["Add 3–5 CSS variables under :root.","Create classes that each do one clear job.","Use the classes on two different HTML components.","Check focus-visible and hover states."],hint:"Keep the toolkit small. Reuse a class only when its meaning stays consistent across components.",level:"Intermediate",question:"What is a good reason to use CSS custom properties?",options:["To share design values consistently","To replace HTML tags","To make CSS execute JavaScript"],answer:0,why:"Custom properties centralize values such as colors, spacing, and radii so updates stay consistent."}
];

const nav = document.getElementById("lessonNav");
let current = 0;
let completed = JSON.parse(localStorage.getItem("csslab_completed") || "[]");
let quizAnswered = {};
function renderNav(){nav.innerHTML="";lessons.forEach((l,i)=>{const b=document.createElement("button");b.className="lesson-link"+(i===current?" active":"")+(completed.includes(i)?" done":"");b.innerHTML=`<span class="lesson-num">${completed.includes(i)?"✓":String(i+1).padStart(2,"0")}</span><span>${l.short}</span>`;b.onclick=()=>loadLesson(i);nav.appendChild(b)});document.getElementById("progressText").textContent=`${completed.length} / ${lessons.length}`;document.getElementById("progressBar").style.width=`${completed.length/lessons.length*100}%`}
function loadLesson(i){current=i;const l=lessons[i];document.getElementById("lessonMeta").textContent=l.meta;document.getElementById("lessonTitle").textContent=l.title;document.getElementById("lessonIntro").textContent=l.intro;document.getElementById("conceptText").textContent=l.concept;document.getElementById("lessonContent").innerHTML=`<div class="lesson-copy">${l.content}</div>`;document.getElementById("challengeLevel").textContent=l.level;document.getElementById("challengeTitle").textContent=l.challengeTitle;document.getElementById("challengeText").textContent=l.challenge;document.getElementById("challengeSteps").innerHTML=l.steps.map(s=>`<li>${s}</li>`).join("");document.getElementById("hintText").textContent="Hint: "+l.hint;document.getElementById("hintText").classList.add("hidden");document.getElementById("completeBtn").textContent=completed.includes(i)?"Session completed ✓":"Mark session complete ✓";document.getElementById("prevBtn").disabled=i===0;document.getElementById("nextBtn").textContent=i===lessons.length-1?"Review course ↗":"Next session →";document.getElementById("lessonCounter").textContent=`${i+1} of ${lessons.length}`;document.getElementById("notesInput").value=localStorage.getItem(`csslab_note_${i}`)||"";renderQuiz();renderNav()}
function renderQuiz(){const l=lessons[current],box=document.getElementById("quizBox");box.innerHTML=`<p class="quiz-question">${l.question}</p>`+l.options.map((o,i)=>`<label class="quiz-option"><input type="radio" name="quiz" value="${i}" ${quizAnswered[current]===i?"checked":""}><span>${o}</span></label>`).join("")+`<div id="quizFeedback"></div>`;box.querySelectorAll("input").forEach(input=>input.addEventListener("change",()=>{quizAnswered[current]=Number(input.value);const f=document.getElementById("quizFeedback");const correct=Number(input.value)===l.answer;f.className="quiz-feedback "+(correct?"good":"bad");f.textContent=(correct?"Correct! ":"Not quite. ")+l.why;localStorage.setItem("csslab_quiz",JSON.stringify(quizAnswered))}));if(quizAnswered[current]!==undefined){const f=document.getElementById("quizFeedback"),correct=quizAnswered[current]===l.answer;f.className="quiz-feedback "+(correct?"good":"bad");f.textContent=(correct?"Correct! ":"Not quite. ")+l.why}}
document.getElementById("hintBtn").onclick=()=>document.getElementById("hintText").classList.toggle("hidden");
document.getElementById("completeBtn").onclick=()=>{if(!completed.includes(current))completed.push(current);localStorage.setItem("csslab_completed",JSON.stringify(completed));renderNav();document.getElementById("completeBtn").textContent="Session completed ✓";if(current<lessons.length-1&&confirm("Nice work! Move to the next session?"))loadLesson(current+1)};
document.getElementById("prevBtn").onclick=()=>loadLesson(Math.max(0,current-1));
document.getElementById("nextBtn").onclick=()=>{if(current<lessons.length-1)loadLesson(current+1);else alert("Course review: revisit any session from the left menu and try the challenges again.")};
document.getElementById("notesInput").addEventListener("input",e=>{localStorage.setItem(`csslab_note_${current}`,e.target.value);document.getElementById("saveStatus").textContent="Saved just now"});
document.getElementById("downloadNotes").onclick=()=>{const notes=lessons.map((l,i)=>`SESSION ${i+1}: ${l.title}\n${localStorage.getItem(`csslab_note_${i}`)||"(No notes yet)"}\n`).join("\n--------------------\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([notes],{type:"text/plain"}));a.download="css-coaching-notes.txt";a.click();URL.revokeObjectURL(a.href)};
document.getElementById("resetProgress").onclick=()=>{if(confirm("Reset completed sessions, quiz answers and notes on this device?")){Object.keys(localStorage).filter(k=>k.startsWith("csslab_")&&!k.startsWith("csslab_slate_")).forEach(k=>localStorage.removeItem(k));completed=[];quizAnswered={};loadLesson(0)}};

const slateDefaults={
  html:`<main class="demo-card">
  <span class="demo-label">A NOTE TO YOURSELF</span>
  <h1>Make space for good ideas.</h1>
  <p>A small, thoughtful interface can make everyday work feel a little better.</p>
  <button class="demo-button">Explore the idea <span aria-hidden="true">↗</span></button>
</main>`,
  css:`* {
  box-sizing: border-box;
}
body {
  min-height: 100vh;
  margin: 0;
  padding: 28px;
  display: grid;
  place-items: center;
  background: #f3f4fa;
  color: #182033;
  font: 15px/1.6 Arial, sans-serif;
}
.demo-card {
  width: min(100%, 390px);
  padding: 32px;
  border: 1px solid #e4e8ef;
  border-radius: 22px;
  background: white;
  box-shadow: 0 18px 48px #18203314;
}
.demo-label {
  color: #5b5ce2;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .12em;
}
h1 {
  margin: 14px 0 10px;
  font-size: 32px;
  line-height: 1.12;
}
p {
  margin: 0 0 22px;
  color: #687185;
}
.demo-button {
  padding: 12px 16px;
  border: 0;
  border-radius: 10px;
  background: #5b5ce2;
  color: white;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: box-shadow 180ms ease;
}
.demo-button.is-animating {
  animation: button-pop 360ms cubic-bezier(.2, .8, .2, 1);
}
@keyframes button-pop {
  0%, 100% { transform: translateY(0) scale(1); }
  45% { transform: translateY(-5px) scale(1.06); }
}
@media (prefers-reduced-motion: reduce) {
  .demo-button.is-animating { animation: none; }
}`,
  js:`const button = document.querySelector(".demo-button");

button.addEventListener("click", () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  button.classList.remove("is-animating");
  void button.offsetWidth;
  button.classList.add("is-animating");
});

button.addEventListener("animationend", () => {
  button.classList.remove("is-animating");
});`
};
const slateEditor=document.getElementById("slateEditor");
const slatePreview=document.getElementById("slatePreview");
const editorTitle=document.getElementById("editorTitle");
const slateStatus=document.getElementById("slateStatus");
const slateCode={};
const languageNames={html:"HTML",css:"CSS",js:"JavaScript"};
const languageIcons={
  html:'<path d="m10 9-2 2.5 2 2.5m4-5 2 2.5-2 2.5"/>',
  css:'<path d="M10 8l-1 7m5-7-1 7M8 10.5h8M7.5 13h8"/>',
  js:'<text x="12" y="13.8" text-anchor="middle" font-family="Arial,sans-serif" font-size="5.5" font-weight="700">JS</text>'
};
const languagePickerToggle=document.getElementById("languagePickerToggle");
const languagePicker=document.getElementById("languagePicker");
const languageOptions=[...languagePicker.querySelectorAll(".language-option")];
const languageGlyph=document.getElementById("languageGlyph");
let activeLanguage="css";
let previewGeneration=0;
let previewIssueGeneration=-1;
function setSlateNotice(message,state=""){
  slateStatus.classList.remove("error","rendering");
  if(state)slateStatus.classList.add(state);
  slateStatus.textContent=message;
}
for(const language of ["html","css","js"]){
  slateCode[language]=localStorage.getItem(`csslab_slate_${language}`)||slateDefaults[language];
}
function renderSlate(){
  const generation=++previewGeneration;
  previewIssueGeneration=-1;
  const documentContent=`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${slateCode.css}</style></head><body>${slateCode.html}<script>window.addEventListener("error",event=>parent.postMessage({type:"magic-slate-error",generation:${generation},message:event.message},"*"));</script><script>${slateCode.js}<\/script></body></html>`;
  setSlateNotice("Rendering…","rendering");
  slatePreview.removeAttribute("srcdoc");
  slatePreview.src=`data:text/html;charset=utf-8,${encodeURIComponent(documentContent)}`;
}
slatePreview.addEventListener("load",()=>{
  if(previewIssueGeneration===previewGeneration)return;
  setSlateNotice(`Rendered · ${activeLanguage.toUpperCase()}`);
});
window.addEventListener("message",event=>{
  if(event.source!==slatePreview.contentWindow||!event.data||event.data.type!=="magic-slate-error"||event.data.generation!==previewGeneration)return;
  previewIssueGeneration=previewGeneration;
  setSlateNotice(`Issue · ${event.data.message||"Check your JavaScript."}`,"error");
});
function updateLanguagePickerIcon(animate=false){
  const current=languageNames[activeLanguage];
  languagePickerToggle.dataset.language=activeLanguage;
  languagePickerToggle.title=`${current} selected · Alt+S switches code panels`;
  languagePickerToggle.setAttribute("aria-label",`${current} editor selected. Open code panel choices. Press Alt S to switch code panels directly.`);
  languageGlyph.innerHTML=languageIcons[activeLanguage];
  languageOptions.forEach(option=>{
    const selected=option.dataset.language===activeLanguage;
    option.classList.toggle("active",selected);
    option.setAttribute("aria-pressed",String(selected));
    option.querySelector("[data-language-glyph]").innerHTML=languageIcons[option.dataset.language];
  });
  if(animate){
    languagePickerToggle.classList.remove("is-popping");
    void languagePickerToggle.offsetWidth;
    languagePickerToggle.classList.add("is-popping");
  }
}
function selectLanguage(language){
  if(activeLanguage)slateCode[activeLanguage]=slateEditor.value;
  activeLanguage=language;
  slateEditor.value=slateCode[language];
  slateEditor.setAttribute("aria-label",`${language.toUpperCase()} code editor`);
  editorTitle.textContent=language==="js"?"JavaScript studio":`${language.toUpperCase()} studio`;
  setSlateNotice(`${language.toUpperCase()} ready`);
  updateLanguagePickerIcon(true);
  updateInlineColorControl();
}
const cssSuggestions=document.getElementById("cssSuggestions");
const cssProperties=["align-content","align-items","align-self","animation","background","background-color","border","border-color","border-radius","border-style","border-width","box-shadow","color","display","filter","flex","flex-direction","flex-wrap","font-family","font-size","font-weight","gap","grid-template-columns","grid-template-rows","height","justify-content","line-height","margin","max-height","max-width","min-height","min-width","opacity","overflow","padding","position","text-align","text-decoration","transform","transition","width","z-index"];
const cssValues={
  "align-content":["center","space-between","space-around","stretch"],
  "align-items":["center","flex-start","flex-end","stretch","baseline"],
  "align-self":["auto","center","flex-start","flex-end","stretch"],
  animation:["none","button-pop 360ms ease"],
  background:["#ffffff","#f3f4fa","#5b5ce2","transparent","linear-gradient(135deg, #5b5ce2, #83b5f5)"],
  "background-color":["#ffffff","#f3f4fa","#5b5ce2","transparent","rgb(91, 92, 226)"],
  "border-color":["#e4e8ef","#5b5ce2","transparent"],
  "border-radius":["0","4px","8px","12px","16px","50%"],
  "border-style":["none","solid","dashed","dotted"],
  "border-width":["0","1px","2px","3px"],
  "box-shadow":["none","0 4px 12px #18203320","0 8px 24px #18203318"],
  color:["#182033","#687185","#5b5ce2","#ffffff","rgb(91, 92, 226)","transparent"],
  display:["block","flex","grid","inline-block","inline-flex","none"],
  filter:["none","blur(4px)","grayscale(100%)"],
  flex:["1","0 1 auto","0 0 auto"],
  "flex-direction":["row","column","row-reverse","column-reverse"],
  "flex-wrap":["nowrap","wrap","wrap-reverse"],
  "font-family":["Arial, sans-serif","system-ui, sans-serif","Georgia, serif","monospace"],
  "font-size":["12px","14px","16px","1rem","1.25rem","2rem"],
  "font-weight":["400","500","600","700","bold"],
  gap:["4px","8px","12px","16px","24px"],
  "grid-template-columns":["1fr","repeat(2, minmax(0, 1fr))","repeat(3, minmax(0, 1fr))"],
  "grid-template-rows":["auto","1fr","repeat(2, minmax(0, 1fr))"],
  height:["auto","100%","100vh","100dvh"],
  "justify-content":["center","space-between","space-around","flex-start","flex-end"],
  "line-height":["1","1.2","1.5","1.6","1.75"],
  margin:["0","8px","12px","16px","auto"],
  "max-height":["none","100vh","100dvh"],
  "max-width":["100%","320px","640px","1200px"],
  "min-height":["0","100vh","100dvh"],
  "min-width":["0","100%"],
  opacity:["0","0.5","0.75","1"],
  overflow:["visible","hidden","auto","scroll"],
  padding:["0","8px","12px","16px","24px"],
  position:["static","relative","absolute","fixed","sticky"],
  "text-align":["left","center","right","justify"],
  "text-decoration":["none","underline","line-through"],
  transform:["none","translateY(-2px)","scale(1.05)"],
  transition:["all 180ms ease","background-color 180ms ease","transform 180ms ease"],
  width:["auto","100%","50%","min(100%, 400px)"],
  "z-index":["0","1","10","100"]
};
let suggestionState=null;
function hideCssSuggestions(){
  suggestionState=null;
  cssSuggestions.hidden=true;
  cssSuggestions.replaceChildren();
  slateEditor.removeAttribute("aria-activedescendant");
  slateEditor.setAttribute("aria-expanded","false");
}
function getCssCompletion(force=false){
  if(activeLanguage!=="css")return null;
  const caret=slateEditor.selectionStart;
  const before=slateEditor.value.slice(0,caret).replace(/\/\*[\s\S]*?\*\//g,"");
  const depth=(before.match(/{/g)||[]).length-(before.match(/}/g)||[]).length;
  if(depth<=0)return null;
  const lineStart=before.lastIndexOf("\n")+1;
  const line=before.slice(lineStart);
  const valueMatch=line.match(/^\s*([\w-]+)\s*:\s*([^;}]*)$/);
  if(valueMatch){
    const partial=valueMatch[2].match(/[^\s,]*$/)[0];
    const candidates=cssValues[valueMatch[1].toLowerCase()]||[];
    const values=candidates.filter(value=>value.toLowerCase().startsWith(partial.toLowerCase()));
    return values.length?{kind:"value",start:caret-partial.length,items:values.slice(0,8)}:null;
  }
  const propertyMatch=line.match(/^(\s*)([\w-]*)$/);
  if(!propertyMatch)return null;
  const partial=propertyMatch[2];
  if(!partial&&!force)return null;
  const properties=cssProperties.filter(property=>property.startsWith(partial.toLowerCase()));
  return properties.length?{kind:"property",start:caret-partial.length,items:properties.slice(0,8)}:null;
}
function showCssSuggestions(force=false){
  const completion=getCssCompletion(force);
  if(!completion){hideCssSuggestions();return}
  suggestionState={...completion,activeIndex:0};
  cssSuggestions.replaceChildren();
  completion.items.forEach((item,index)=>{
    const option=document.createElement("button");
    option.type="button";
    option.id=`css-suggestion-${index}`;
    option.className="css-suggestion";
    option.setAttribute("role","option");
    option.setAttribute("aria-selected",String(index===0));
    option.innerHTML=`<span>${item.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}</span><small>${completion.kind}</small>`;
    option.addEventListener("mousedown",event=>event.preventDefault());
    option.addEventListener("click",()=>applyCssSuggestion(index));
    cssSuggestions.appendChild(option);
  });
  cssSuggestions.hidden=false;
  slateEditor.setAttribute("aria-expanded","true");
  slateEditor.setAttribute("aria-activedescendant","css-suggestion-0");
}
function applyCssSuggestion(index){
  if(!suggestionState)return;
  const item=suggestionState.items[index];
  const insertion=suggestionState.kind==="property"?`${item}: `:item;
  const start=suggestionState.start;
  const end=slateEditor.selectionStart;
  slateEditor.setRangeText(insertion,start,end,"end");
  hideCssSuggestions();
  slateEditor.focus();
  slateEditor.dispatchEvent(new Event("input",{bubbles:true}));
}
function moveCssSuggestion(direction){
  if(!suggestionState)return;
  suggestionState.activeIndex=(suggestionState.activeIndex+direction+suggestionState.items.length)%suggestionState.items.length;
  cssSuggestions.querySelectorAll(".css-suggestion").forEach((option,index)=>{
    const active=index===suggestionState.activeIndex;
    option.setAttribute("aria-selected",String(active));
    if(active)slateEditor.setAttribute("aria-activedescendant",option.id);
  });
}
const inlineColorControl=document.getElementById("inlineColorControl");
const inlineColorPicker=document.getElementById("inlineColorPicker");
const inlineColorHex=document.getElementById("inlineColorHex");
const colorProperties=new Set(["color","background","background-color","border","border-color","outline-color","text-decoration-color","fill","stroke","box-shadow","text-shadow"]);
function getInlineColorContext(){
  if(activeLanguage!=="css")return null;
  const caret=slateEditor.selectionStart;
  const lineStart=slateEditor.value.lastIndexOf("\n",caret-1)+1;
  const lineEnd=slateEditor.value.indexOf("\n",caret);
  const line=slateEditor.value.slice(lineStart,lineEnd<0?slateEditor.value.length:lineEnd);
  const declaration=line.match(/^(\s*)([-\w]+)(\s*:\s*)(.*)$/);
  if(!declaration||!colorProperties.has(declaration[2].toLowerCase()))return null;
  const valueStart=declaration[1].length+declaration[2].length+declaration[3].length;
  const value=declaration[4].split(/[;}]/,1)[0];
  const caretInLine=caret-lineStart;
  if(caretInLine<valueStart||caretInLine>valueStart+value.length)return null;
  const colorPattern=/#(?:[0-9a-f]{0,8})|(?:rgba?|hsla?)\([^)]*\)|[a-z]+/gi;
  let token=null;
  for(const match of value.matchAll(colorPattern)){
    const start=valueStart+match.index;
    const end=start+match[0].length;
    if(caretInLine>=start&&caretInLine<=end&&isCssColorToken(match[0])){
      token={start:lineStart+start,end:lineStart+end,value:match[0]};
      break;
    }
  }
  if(!token&&value.trim()===""){
    const at=lineStart+valueStart;
    token={start:at,end:at,value:""};
  }
  return token;
}
function isCssColorToken(value){
  if(/^#(?:[0-9a-f]{0,8})$/i.test(value)||/^(?:rgba?|hsla?)\(/i.test(value))return true;
  if(/^(?:inherit|initial|unset|revert|revert-layer|var)$/i.test(value))return false;
  const probe=document.createElement("span");
  probe.style.color=value;
  return Boolean(probe.style.color);
}
function colorToHex(color){
  if(/^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(color)){
    if(color.length===4)return `#${color.slice(1).split("").map(digit=>digit+digit).join("")}`;
    if(color.length===5)return `#${color.slice(1,4).split("").map(digit=>digit+digit).join("")}`;
    return color.slice(0,7).toLowerCase();
  }
  const probe=document.createElement("span");
  probe.style.color=color;
  if(!probe.style.color)return "#5b5ce2";
  probe.style.position="fixed";
  probe.style.visibility="hidden";
  document.body.appendChild(probe);
  const channels=getComputedStyle(probe).color.match(/[\d.]+/g);
  probe.remove();
  return channels?`#${channels.slice(0,3).map(value=>Math.round(Number(value)).toString(16).padStart(2,"0")).join("")}`:"#5b5ce2";
}
function updateInlineColorControl(){
  const context=getInlineColorContext();
  inlineColorControl.hidden=!context;
  if(context){
    const hex=colorToHex(context.value);
    inlineColorPicker.value=hex;
    inlineColorHex.value=hex;
  }
}
function applyInlineColor(hex){
  const context=getInlineColorContext();
  if(!context)return;
  slateEditor.setRangeText(hex,context.start,context.end,"end");
  slateEditor.dispatchEvent(new Event("input",{bubbles:true}));
}
inlineColorPicker.addEventListener("input",()=>applyInlineColor(inlineColorPicker.value));
function applyInlineHex(){
  const value=inlineColorHex.value.trim();
  if(!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(value))return;
  const hex=value.length===4?`#${value.slice(1).split("").map(digit=>digit+digit).join("")}`:value.toLowerCase();
  inlineColorPicker.value=hex;
  applyInlineColor(hex);
}
inlineColorHex.addEventListener("change",applyInlineHex);
inlineColorHex.addEventListener("keydown",event=>{
  if(event.key==="Enter")applyInlineHex();
});
slateEditor.value=slateCode.css;
updateLanguagePickerIcon();
function openLanguagePicker(){
  languagePicker.hidden=false;
  languagePickerToggle.setAttribute("aria-expanded","true");
  languageOptions.find(option=>option.dataset.language===activeLanguage).focus();
}
languagePickerToggle.addEventListener("click",()=>{
  if(languagePicker.hidden)openLanguagePicker();
  else closeLanguagePicker();
});
languageOptions.forEach(option=>option.addEventListener("click",()=>{
  selectLanguage(option.dataset.language);
  languagePicker.hidden=true;
  languagePickerToggle.setAttribute("aria-expanded","false");
  languagePickerToggle.focus();
}));
languagePicker.addEventListener("keydown",event=>{
  if(event.key==="Escape"){
    event.preventDefault();
    closeLanguagePicker(true);
  }else if(event.key==="ArrowRight"||event.key==="ArrowLeft"){
    event.preventDefault();
    const currentIndex=languageOptions.indexOf(document.activeElement);
    const direction=event.key==="ArrowRight"?1:-1;
    languageOptions[(currentIndex+direction+languageOptions.length)%languageOptions.length].focus();
  }
});
languagePickerToggle.addEventListener("animationend",event=>{
  if(event.animationName==="selector-pop")languagePickerToggle.classList.remove("is-popping");
});
function closeLanguagePicker(restoreFocus=false){
  if(languagePicker.hidden)return;
  languagePicker.hidden=true;
  languagePickerToggle.setAttribute("aria-expanded","false");
  if(restoreFocus)languagePickerToggle.focus();
}
document.addEventListener("click",event=>{
  const path=event.composedPath?event.composedPath():[];
  const insidePicker=languagePicker.contains(event.target)||path.includes(languagePicker);
  const onToggle=event.target===languagePickerToggle||languagePickerToggle.contains(event.target);
  if(!insidePicker&&!onToggle)closeLanguagePicker();
});
document.addEventListener("keydown",event=>{
  if(event.altKey&&!event.shiftKey&&!event.ctrlKey&&!event.metaKey&&event.code==="KeyS"){
    event.preventDefault();
    hideCssSuggestions();
    const languages=["html","css","js"];
    const currentIndex=languages.indexOf(activeLanguage);
    selectLanguage(languages[(currentIndex+1)%languages.length]);
    return;
  }
  if(event.key==="Escape")closeLanguagePicker(true);
});
function saveAndRenderSlate(){
  slateCode[activeLanguage]=slateEditor.value;
  localStorage.setItem(`csslab_slate_${activeLanguage}`,slateEditor.value);
  renderSlate();
}
slateEditor.addEventListener("input",()=>{
  saveAndRenderSlate();
  showCssSuggestions();
  updateInlineColorControl();
});
slateEditor.addEventListener("click",updateInlineColorControl);
slateEditor.addEventListener("keyup",updateInlineColorControl);
slateEditor.addEventListener("select",updateInlineColorControl);
slateEditor.setAttribute("aria-keyshortcuts","Alt+S");
languagePickerToggle.setAttribute("aria-keyshortcuts","Alt+S");
slateEditor.addEventListener("keydown",event=>{
  if((event.ctrlKey||event.metaKey)&&event.code==="Space"){
    event.preventDefault();
    showCssSuggestions(true);
    return;
  }
  if(cssSuggestions.hidden)return;
  if(event.key==="ArrowDown"||event.key==="ArrowUp"){
    event.preventDefault();
    moveCssSuggestion(event.key==="ArrowDown"?1:-1);
  }else if(event.key==="Enter"||event.key==="Tab"){
    event.preventDefault();
    applyCssSuggestion(suggestionState.activeIndex);
  }else if(event.key==="Escape"){
    hideCssSuggestions();
  }
});
slateEditor.addEventListener("blur",()=>window.setTimeout(()=>hideCssSuggestions(),100));
document.getElementById("refreshPreview").onclick=renderSlate;
const slatePanes=document.querySelector(".slate-panes");
const splitToggle=document.getElementById("splitToggle");
splitToggle.addEventListener("click",()=>{
  const compact=slatePanes.classList.toggle("editor-compact");
  splitToggle.setAttribute("aria-pressed",String(compact));
  splitToggle.setAttribute("aria-label",compact?"Restore editor size":"Compact code editor");
  splitToggle.title=compact?"Restore editor size":"Compact code editor";
});
document.querySelectorAll(".view-tab").forEach(button=>button.addEventListener("click",()=>{
  const showSlate=button.dataset.view==="slate";
  document.querySelector(".app-shell").classList.toggle("slate-active",showSlate);
  document.getElementById("courseView").hidden=showSlate;
  document.getElementById("magicSlate").hidden=!showSlate;
  document.querySelectorAll(".view-tab").forEach(tab=>tab.classList.toggle("active",tab===button));
  if(showSlate)renderSlate();
}));
document.getElementById("resetSlate").onclick=()=>{
  for(const language of ["html","css","js"]){
    slateCode[language]=slateDefaults[language];
    localStorage.removeItem(`csslab_slate_${language}`);
  }
  activeLanguage="";
  selectLanguage("css");
  renderSlate();
};
document.getElementById("copyCode").onclick=async()=>{
  try{
    await navigator.clipboard.writeText(slateEditor.value);
    setSlateNotice(`${activeLanguage.toUpperCase()} copied`);
  }catch(error){
    slateEditor.select();
    const copied=document.execCommand("copy");
    setSlateNotice(copied
      ?`${activeLanguage.toUpperCase()} copied`
      :"Clipboard copy failed; select the code to copy it.",copied?"":"error");
  }
};
quizAnswered=JSON.parse(localStorage.getItem("csslab_quiz")||"{}");loadLesson(0);renderSlate();
