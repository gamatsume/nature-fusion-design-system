import { Link as RouterLink } from 'react-router';
import { Button } from '@nf/components/Button';
import { Footer } from '@nf/components/Footer';
import { Header } from '@nf/components/Header';
import { Hero } from '@nf/components/Hero';
import { Kasumi, KasumiLayer } from '@nf/components/Kasumi';
import { Navigation } from '@nf/components/Navigation';
import { MoonIcon, SunIcon } from '@nf/icons';
import { DemoShell, useInitialMode } from './DemoShell';
import { DemoImage } from './DemoImage';
import './asagiri.css';

/*
 * Asagiri (朝霧): a fictional small museum of a stone garden. Theme: mist (Header / Footer mist, Hero mist-words, Kasumi).
 * One narrow column; one thing per screen; each layer clears out of the mist by the time it reaches 2/3 of the screen
 * from the top.
 * Grounds: no two neighbouring layers share one (low → surface → container → low → surface → container; the Hero
 * above is surface, the Footer below low). A text comes first, its picture right after it, on surface: the pictures'
 * own grounds are grays (surface-container-*), so they keep their edge on white / black. Captions under the pictures.
 */

const nav = [
  { label: '庭', href: '#garden' },
  { label: '石', href: '#stones' },
  { label: '展示', href: '#exhibit' },
  { label: '訪ねる', href: '#visit' },
];

const Logo = () => (
  <a href="#top" className="ag-logo">
    朝霧<span className="ag-logo__en">Asagiri</span>
  </a>
);

export default function Asagiri() {
  const [mode, setMode] = useInitialMode();
  const dark = mode === 'dark';
  return (
    <DemoShell theme="mist" mode={mode} name="asagiri" motion title="朝霧 ASAGIRI — 石庭の美術館">
      <div className="asagiri" id="top">
        <Header
          logo={<Logo />}
          navigation={<Navigation items={nav} aria-label="サイト" />}
          drawerActions={
            <Button variant="secondary" onClick={() => setMode(dark ? 'light' : 'dark')}>
              {dark ? <SunIcon size={20} /> : <MoonIcon size={20} />}
              {dark ? '朝の表示にする' : '夜の表示にする'}
            </Button>
          }
          skipTo="#ag-main"
        />

        <main id="ag-main" tabIndex={-1} className="demo-main">
          {/* words only (mist-words): the column of the words is the column of Kasumi below (32rem) */}
          <Hero
            variant="mist-words"
            eyebrow="石庭の小さな美術館"
            title={
              /* the three phrases kept whole at every width (320px: one per line) */
              <>
                <span className="ag-phrase">霧が晴れる</span>
                <span className="ag-phrase">順に、</span>
                <span className="ag-phrase">庭を見る</span>
              </>
            }
            lead="朝の庭は白い。歩いて近づくと、手前の石から形が見えてくる。"
            actions={
              <>
                <Button nativeButton={false} render={<a href="#garden" />}>
                  庭へ
                </Button>
                <Button variant="secondary" nativeButton={false} render={<a href="#visit" />}>
                  訪ねる
                </Button>
              </>
            }
          />

          <Kasumi className="ag-kasumi">
            {/* each layer its own shape: words sunk to the foot of the layer (toward the picture), a composition of the
                three stones on a screen, the strip of grays, the hours at their own height */}
            <KasumiLayer as="section" id="garden" aria-labelledby="garden-title" ground="low" size="short" className="ag-layer--garden">
              <h2 id="garden-title">庭は、遠いものから隠れる</h2>
              <p>霧の朝、奥の塀と松はまだ見えない。見えるのは足もとの砂紋と、手前の石だけ。</p>
            </KasumiLayer>

            <KasumiLayer width="media" ground="surface">
              <DemoImage scene="mossGarden" className="ag-photo ag-photo--garden" captionPlacement="below" meaningful caption="仮の図：霧の朝の石庭。手前の飛び石だけが見える" />
            </KasumiLayer>

            <KasumiLayer as="section" id="stones" aria-labelledby="stones-title" ground="container">
              <h2 id="stones-title">三つの石</h2>
              {/* the three stones as three sizes of one character: the near one large and dark, the far two small and paler */}
              <p className="ag-stones" aria-hidden="true">
                <span className="ag-stone ag-stone--near">石</span>
                <span className="ag-stone ag-stone--mid">石</span>
                <span className="ag-stone ag-stone--far">石</span>
              </p>
              <p>大きな石が一つ、小さな石が二つ。形は似ていて、灰色の濃さだけが違う。</p>
              <p className="ag-note">近い石ほど濃く、遠い石ほど地の灰色に近い。</p>
            </KasumiLayer>

            <KasumiLayer as="section" id="exhibit" aria-labelledby="exhibit-title" ground="low" size="short">
              <p className="ag-eyebrow">展示</p>
              <h2 id="exhibit-title">灰色の六段</h2>
              {/* the six grays themselves, from the ground to the letters (Theme colors only) */}
              <div className="ag-bands" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <p>地の色から文字の色まで、六つの段に染め分けた和紙を、手前から奥へ順に吊るす。</p>
              <p className="ag-note" data-kasumi-plain>1月11日〜3月29日・東の間</p>
            </KasumiLayer>

            <KasumiLayer width="media" ground="surface">
              <DemoImage scene="dapple" className="ag-photo ag-photo--dapple" captionPlacement="below" meaningful caption="仮の図：霧の切れ間から、砂の上に光が落ちる" />
            </KasumiLayer>

            <KasumiLayer as="section" id="visit" aria-labelledby="visit-title" ground="container" size="fit" className="ag-layer--visit">
              <h2 id="visit-title">訪ねる</h2>
              <dl className="ag-hours" data-kasumi-plain>
                <div>
                  <dt>開館</dt>
                  <dd>9時〜16時。霧の出た朝は8時から</dd>
                </div>
                <div>
                  <dt>休館</dt>
                  <dd>火曜</dd>
                </div>
                <div>
                  <dt>入館</dt>
                  <dd>600円</dd>
                </div>
                <div>
                  <dt>道</dt>
                  <dd>霧ヶ谷駅（架空）から歩いて12分</dd>
                </div>
              </dl>
            </KasumiLayer>
          </Kasumi>
        </main>

        <Footer
          logo={<Logo />}
          groups={[
            {
              title: 'リンク',
              links: [
                { label: '庭を見る', href: '#garden' },
                { label: '訪ねる', href: '#visit' },
                { label: 'デモ一覧', href: '/demos', render: <RouterLink to="/demos" viewTransition /> },
              ],
            },
          ]}
          copyright={
            <>
              © 2026 朝霧の庭<span className="demo-fiction">朝霧は見本のための架空の美術館。</span>
            </>
          }
        />
      </div>
    </DemoShell>
  );
}
