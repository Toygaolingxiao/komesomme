import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalPage";
import { ReadingCategoryTag } from "@/components/editorial/ReadingCategoryTag";
import { EditorialArt } from "@/components/editorial/EditorialArt";
import { DoguAmazonLink } from "@/components/editorial/DoguAmazonLink";
import { FOCUS } from "@/components/matrix/shared";

const TITLE = "米まわりの道具――侍米師が選ぶ8点";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "おいしい米は、炊く道具と保存の道具で半分決まります。圧力IH炊飯器、土鍋、米びつなど、侍米師が理由を持って選ぶ米まわりの道具8点。",
  alternates: { canonical: "/dogu" },
  openGraph: {
    url: "/dogu?card=v2",
    type: "article",
    locale: "ja_JP",
    title: TITLE,
    description:
      "おいしい米は、炊く道具と保存の道具で半分決まります。侍米師が理由を持って選ぶ米まわりの道具8点。",
    images: [
      {
        url: "/brand-art/articles/og/dogu.jpg",
        width: 1200,
        height: 630,
        alt: TITLE,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "おいしい米は、炊く道具と保存の道具で半分決まります。侍米師が理由を持って選ぶ米まわりの道具8点。",
    images: [
      {
        url: "/brand-art/articles/og/dogu.jpg",
        width: 1200,
        height: 630,
        alt: TITLE,
        type: "image/jpeg",
      },
    ],
  },
};

const H2 =
  "font-serif text-[1.25rem] font-semibold tracking-tight text-[var(--km-ink)]";
const LINK = `text-[var(--km-brown)] underline-offset-4 hover:underline ${FOCUS}`;

const ITEMS = [
  {
    id: "pressure-ih",
    name: "圧力IH炊飯器（象印 NW-YD10 級）",
    forWhom: "毎日炊く人へ。",
    reason:
      "圧力をかけると米の芯まで熱が入り、もちっとした粘りが出ます。銘柄米の甘みと粘りを一番素直に引き出せる方式で、5万円台の機種でも十分にその差は分かります。保温の長さと内ぶたの手入れのしやすさで選ぶのが現実的です。",
    notFor: "粒立ちの固めが好みの人には、圧力の粘りが強く感じられることがあります。",
    query: "象印 圧力IH炊飯器 NW-YD10",
  },
  {
    id: "donabe-ih",
    name: "土鍋圧力IH炊飯器（タイガー 土鍋ご泡火炊き級）",
    forWhom: "銘柄米を食べ比べる人へ。",
    reason:
      "内釜が本物の土鍋で、蓄熱と遠赤外線で粒立ちよく炊き上がります。粘りより粒の輪郭を楽しみたい米——たとえば青天の霹靂やササニシキ系——と相性がいい方式です。価格は上がりますが、炊き上がりの方向性がはっきり違う一台です。",
    notFor: "内釜が重く、落とすと割れる心配があります。手入れを軽くしたい人には向きません。",
    query: "タイガー 土鍋ご泡火炊き 炊飯器",
  },
  {
    id: "donabe",
    name: "直火の土鍋（長谷園 かまどさん級）",
    forWhom: "週末だけ、ゆっくり炊く人へ。",
    reason:
      "火加減は自分で見るぶん、炊き上がりの香ばしさとおこげは電気では出にくい味です。毎日は無理でも、休日の一膳を特別にする道具として置く価値があります。吹きこぼれにくい二重蓋のものが扱いやすいです。",
    notFor: "火加減を見る時間が取れない日には向きません。毎日用ではなく、休日用と割り切る道具です。",
    query: "長谷園 かまどさん 土鍋 炊飯",
  },
  {
    id: "komebitsu",
    name: "桐の米びつ 5kg",
    forWhom: "米を5kg単位で買う人へ。",
    reason:
      "米は湿気と虫と酸化で味が落ちます。桐は調湿性があり、昔から米の保存に使われてきた素材です。袋のまま置くより、蓋の閉まる容器に移すだけで、最後の1合まで味の落ち方が緩やかになります。",
    notFor: "冷蔵庫で保存している人は、密閉容器のほうが向きます。桐は常温保存のための道具です。",
    query: "桐 米びつ 5kg",
  },
  {
    id: "frozen-container",
    name: "冷凍ごはん容器（一膳分）",
    forWhom: "炊いたごはんを冷凍する人へ。",
    reason:
      "ごはんは冷蔵より冷凍のほうが味を保ちます。一膳分ずつ小分けできて、電子レンジでそのまま温め直せる容器があると、まとめ炊きの質が安定します。おにぎり型は弁当用にも回せます。",
    notFor: "炊く量が少なく、その日のうちに食べきる家庭では出番が少なくなります。",
    query: "冷凍ごはん容器 一膳",
  },
  {
    id: "ohitsu",
    name: "おひつ",
    forWhom: "食卓でごはんを囲む人へ。",
    reason:
      "炊きたてを炊飯器に入れっぱなしにすると、蒸気で表面がべたつきます。おひつに移すと余分な水分が取れて、粒がほぐれた状態で食卓に出せます。保温の道具というより、食感を守る道具です。",
    notFor: "保温はできません。長時間置くなら炊飯器の保温のほうが向きます。",
    query: "おひつ 木製",
  },
  {
    id: "shamoji",
    name: "立つしゃもじ（エンボス加工）",
    forWhom: "ごはんがしゃもじにくっつくのが気になる人へ。",
    reason:
      "表面の凹凸で米との接点を減らし、ほぐすときに粒を潰しにくくします。自立する型なら置き場所にも困りません。小さな道具ですが、毎日触るものほど差が出ます。",
    notFor: "木のしゃもじの手触りが好きな人には、樹脂の感触が物足りないかもしれません。",
    query: "立つしゃもじ エンボス",
  },
  {
    id: "measure",
    name: "米用計量カップ（1合・すりきり）",
    forWhom: "炊き上がりが日によって変わる人へ。",
    reason:
      "水加減の前に、米の量が毎回同じであることが大事です。すりきりで量れる1合カップがあると、銘柄を変えたときの水の調整も比べやすくなります。",
    notFor: "無洗米を重さで量っている人は、キッチンスケールのほうが正確です。",
    query: "米 計量カップ 1合 すりきり",
  },
];

export default function DoguPage() {
  return (
    <LegalShell title={TITLE}>
      <ReadingCategoryTag category="kaikata" />
      <figure>
        <EditorialArt
          src="/brand-art/articles/dogu.webp"
          alt="土鍋と米びつ"
          className="aspect-[16/9] w-full"
          sizes="(min-width: 640px) 40rem, 100vw"
          priority
        />
      </figure>

      <p className="text-[12px] text-[var(--km-muted)]">
        2026年12月11日公開・2026年12月12日更新
      </p>

      <p>
        おいしい米を選んでも、炊き方と保存で味は半分変わります。ここでは侍米師が理由を持って選ぶ、米まわりの道具を8点だけ置きます。順位はありません。選び方の物差しは三つ——炊き上がりの方向性（粘りか、粒立ちか）、毎日の手入れのしやすさ、そして保存で味を落とさないことです。暮らし方に合うものをどうぞ。
      </p>

      {ITEMS.map((item) => (
        <section key={item.id} className="space-y-2 rounded-2xl border border-[var(--km-border)] bg-[var(--km-surface)] p-4 sm:p-5">
          <h2 className={H2}>{item.name}</h2>
          <p>
            {item.forWhom}
            {item.reason}
          </p>
          <p className="text-[13px] text-[var(--km-muted)]">{item.notFor}</p>
          <DoguAmazonLink query={item.query} item={item.id} />
        </section>
      ))}

      <section className="space-y-2">
        <h2 className={H2}>保存で味を落とさないために</h2>
        <p>
          米は精米した日から少しずつ香りが抜けていきます。買う量は1か月で食べきれる分を目安にし、夏場は特に短く。保存は直射日光と湿気を避け、常温なら桐の米びつ、冷蔵庫なら密閉容器に入れて野菜室へ。冷蔵庫から出した米は結露しやすいので、炊く分だけ取り出してすぐ戻すのがコツです。唐辛子や防虫剤は、におい移りの心配があるため米に直接触れさせないでください。
        </p>
      </section>

      <section className="space-y-2">
        <h2 className={H2}>炊き上がりが安定しないときは</h2>
        <p>
          まず米の量と水の量を毎回同じにすること。次に、研いだあとの浸水を30分ほど取ること。夏場は水温が高いので、浸水は短めでも芯まで水が回ります。炊き上がったらすぐほぐして余分な蒸気を逃がすと、べたつきが減ります。銘柄を変えた最初の1回は標準の水加減で炊き、固ければ次に大さじ1杯だけ水を足す——この比べ方ができるのも、量をそろえる道具があってこそです。
        </p>
      </section>

      <p className="text-[13px] text-[var(--km-muted)]">
        道具の前に、まず合う米から。
        <Link href="/shindan" className={LINK}>
          侍米師の米診断
        </Link>
        で、食卓に合う銘柄を探せます。12月の寄附で米を選ぶなら、
        <Link href="/articles/furusato-december" className={LINK}>
          ふるさと納税の米ランキング
        </Link>
        もどうぞ。
      </p>
    </LegalShell>
  );
}
