(() => {
const $ = id => document.getElementById(id);
const types = window.MBTI_TYPES;
const getType = code => types.find(t => t[0] === code);
const screens = ["home","select","result"];
function show(id){screens.forEach(s => $(s).classList.toggle("hidden",s!==id));window.scrollTo({top:0,behavior:"smooth"});}
function setupSelect(id,descId,initial){
  const select=$(id);
  select.innerHTML=types.map(t=>`<option value="${t[0]}">${t[0]}　${t[1]}</option>`).join("");
  select.value=initial;
  const update=()=>$(descId).textContent=getType(select.value)[2];
  select.addEventListener("change",update);update();
}
setupSelect("typeA","descA","INTJ");
setupSelect("typeB","descB","ENFP");
$("startButton").addEventListener("click",()=>show("select"));
$("logoHome").addEventListener("click",e=>{e.preventDefault();show("home");});
$("backButton").addEventListener("click",()=>show("home"));
$("editButton").addEventListener("click",()=>show("select"));
$("againButton").addEventListener("click",()=>show("select"));

const sections = [
 ["総合分析","2人の基本的な関係性"],
 ["恋愛相性","恋愛における関係性"],
 ["友情相性","友人としての関係性"],
 ["価値観","考え方・価値観の違い"],
 ["会話・コミュニケーション","会話の特徴"],
 ["喧嘩・衝突","衝突しやすい場面"],
 ["長所・短所","お互いに補える部分"],
 ["長期的な関係","関係を長く続けるために"]
];
const dimensions = [
 ["E","I","外向・内向","外向型は人との交流から活力を得やすく、内向型は一人で考える時間を大切にする傾向があります。","会う頻度や一人で過ごす時間について、お互いの希望を確認するとよいでしょう。"],
 ["S","N","感覚・直観","感覚型は具体的な事実を、直観型は可能性や全体像を重視する傾向があります。","具体例と将来の展望の両方を話すと、理解を深めやすくなります。"],
 ["T","F","思考・感情","思考型は論理や公平性を、感情型は人への影響や価値観を重視する傾向があります。","意見を伝えるときは、論理と気持ちの両方を意識するとよいでしょう。"],
 ["J","P","判断・知覚","判断型は計画や見通しを、知覚型は柔軟性や選択肢を大切にする傾向があります。","予定を決める範囲と自由にしておく範囲を相談するとよいでしょう。"]
];
function buildAnalysis(a,b){
 const shared=dimensions.filter(d=>a[0][dimensions.indexOf(d)]===b[0][dimensions.indexOf(d)]);
 const different=dimensions.filter(d=>a[0][dimensions.indexOf(d)]!==b[0][dimensions.indexOf(d)]);
 const score=55+shared.length*8;
 const sameText=shared.length?shared.map(d=>d[2]).join("・")+"の指標に共通点があります。":"4つの指標すべてに違いがあります。";
 const diffText=different.length?different.map(d=>d[2]).join("・")+"では物事の捉え方に差が出ることがあります。":"似た視点から物事を考えやすい可能性があります。";
 const entries=[
  [`${a[1]}と${b[1]}の傾向を比べると、${sameText} 共通点と違いの両方を理解することが、関係を考える手がかりになります。`,"タイプだけで相手を判断せず、実際の言動や本人の考えも大切にしましょう。"],
  [`親密さの表し方や安心できる距離感は、人によって異なります。${a[1]}と${b[1]}の違いを知ることは、お互いの希望を話すきっかけになります。`,"好意や希望を決めつけず、言葉で確認することが大切です。"],
  [`友人としては、共通の趣味や関心を見つけることが交流のきっかけになります。異なる得意分野があれば、お互いの世界を広げる機会にもなります。`,"一緒に楽しめることと、それぞれが楽しむ時間の両方を大切にしましょう。"],
  [`${diffText} これは優劣ではなく、情報の受け取り方や判断の基準の違いとして考えられます。`,"どちらが正しいかを決める前に、なぜそう考えるのかを聞いてみましょう。"],
  [`会話では、情報の受け取り方や説明の仕方が異なることがあります。具体的な説明を好むか、全体像から話すことを好むかなどを意識すると、意思疎通の助けになります。`,"相手の話を最後まで聞き、分からない点を確認することが有効です。"],
  [`${diffText} 意見が異なるときは、性格タイプだけで原因を決めつけず、その場の状況や伝え方も振り返ることが大切です。`,"感情が強くなったときは少し時間を置き、事実と気持ちを分けて話してみましょう。"],
  [`${a[1]}は${a[2]}。${b[1]}は${b[2]}。異なる視点を持ち寄ることで、一人では気づきにくい考え方を知る機会になります。`,"相手の得意なことを認め、自分とは異なる方法も尊重しましょう。"],
  [`共通する指標は理解しやすい部分を見つける手がかりになります。一方、違いのある指標は話し合いを通してお互いを知る機会になります。`,"タイプの一致よりも、日々の対話や信頼、相互理解を大切にしましょう。"]
 ];
 return {score,shared,different,entries};
}
function analyze(){
 const a=getType($("typeA").value),b=getType($("typeB").value);
 if(!a||!b){$("validation").textContent="2人のタイプを選択してください。";return;}
 const result=buildAnalysis(a,b);
 $("validation").textContent="";
 $("resultA").textContent=a[0];$("resultB").textContent=b[0];
 $("nameA").textContent=a[1];$("nameB").textContent=b[1];
 $("score").textContent=result.score;
 $("scoreRing").style.background=`conic-gradient(#b58ce5 ${result.score*3.6}deg,#33283d 0deg)`;
 $("scoreTitle").textContent=result.score>=79?"共通点が多い関係":result.score>=63?"違いを補い合える関係":"異なる視点を持つ関係";
 $("summary").textContent=`${a[0]}（${a[1]}）は${a[2]}。${b[0]}（${b[1]}）は${b[2]}。4つの指標のうち${result.shared.length}つに共通点があります。共通点を活かしながら、異なる部分を理解することが関係を深める手がかりになります。`;
 $("details").innerHTML=result.entries.map((entry,i)=>`<article class="result-item"><p class="eyebrow">0${i+1} / ${sections[i][0]}</p><h3>${sections[i][1]}</h3><p>${entry[0]}</p><div class="tip"><b>RELATIONSHIP TIP</b>${entry[1]}</div></article>`).join("");
 window.currentReport=`MBTI相性診断\n${a[0]} × ${b[0]}\n参考スコア：${result.score}/100\n${$("summary").textContent}\n\n`+result.entries.map((e,i)=>sections[i][0]+"\n"+e[0]+"\nポイント："+e[1]).join("\n\n");
 show("result");
}
$("analyzeButton").addEventListener("click",analyze);
$("copyButton").addEventListener("click",async()=>{
 try{await navigator.clipboard.writeText(window.currentReport);$("copyStatus").textContent="結果をコピーしました。";}
 catch(e){$("copyStatus").textContent="コピーできませんでした。ブラウザの権限をご確認ください。";}
});
})();
