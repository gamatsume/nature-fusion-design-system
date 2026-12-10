import { Card } from '@nf/components/Card';
import { Media } from '@nf/components/Media';
import { Prose } from '@nf/components/Prose';
import { Section } from '@nf/components/Section';
import { Stack } from '@nf/components/Stack';
import './pageLayout.css';

/*
 * Guides › ページの組み: a page in a frame. The frame is a size container and passes its width as --nf-bleed-width,
 * so "edge to edge" reaches the frame's edges, not the screen's. The columns follow the screen width (pc from 1024px).
 * The title is a <p>: the doc page keeps one h1 (the code samples show h1).
 */

const works = ['潮だまりの地図', '鯨の歌の採譜', '霧の庭の手帖', '苔の標本箱', '雪の結晶の写し', '蛍の灯りの暦'];
const listed = ['波打ち際の音', '砂の粒の図鑑'];

/** One work: the title a step smaller, text on the second axis, the first image to the edges, the next one on the second axis. */
export function DetailSample() {
  return (
    <div className="page-layout-sample" role="group" aria-label="作品のページの見本">
      <div className="nf-container">
        <Stack gap="lead">
          <p className="nf-page-title" data-kind="detail">潮だまりの地図</p>
          <Prose axis="offset" bleed="first" measure textMediaGap="group" mediaGap="group">
            <p>引き潮のあいだだけ現れる水たまりを、一つずつ歩いて描いた地図。</p>
            <p>岩のくぼみごとに、残る水の深さと、そこにいる生き物を書き込んだ。満ちてくる前に描き終えるため、線は少ない。</p>
            <div className="nf-prose-media">
              <Media ratio="21 / 9" label="潮だまりの全景" placeholder="1枚目：画面の端まで" />
            </div>
            <div className="nf-prose-media">
              <Media ratio="3 / 2" label="一つの潮だまり" placeholder="2枚目：2本目の軸から" />
            </div>
            <p>地図は季節ごとに描き直している。同じ岩でも、冬と夏で残る水の形が違う。</p>
          </Prose>
        </Stack>
      </div>
    </div>
  );
}

/** A list: the title at full size, the list on the second axis. Then a section whose heading stays in the offset columns. */
export function IndexSample() {
  return (
    <div className="page-layout-sample" role="group" aria-label="一覧のページの見本">
      <div className="nf-container">
        <Stack gap="lead">
          <p className="nf-page-title">作品</p>
          <Stack axis="offset" gap="group" as="ul">
            {listed.map((w) => (
              <li key={w}>
                <Card title={w} headingLevel={4}>観察の記録</Card>
              </li>
            ))}
          </Stack>
        </Stack>
        <Section id="page-layout-side" title="最近の作品" axis="side" rule={false} level={3}>
          <ul className="page-layout-sample__cards" role="list">
            {works.map((w) => (
              <li key={w}>
                <Card title={w} headingLevel={4}>観察の記録</Card>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
  );
}
