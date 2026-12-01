import { useState, useSyncExternalStore } from "react";
import {
  effectColorRoles,
  type EffectColorRole,
  type ParamSpec,
} from "@nf/effects";
import { NatureTheme } from "@nf/themes";
import { Button } from "@nf/components/Button";
import { useMotionPaused } from "@nf/components/MotionPreference";
import { LabFacts, PageHeader } from "../../../docs";
import { colorValue } from "../../../docs/effectContrast";
import { routeMeta } from "../../../nav";
import { Control } from "../../Playground";
import type { Value, Values } from "../../state";
import type { WebglFieldStatus } from "../../webgl/webglField";
import { BubbleNetField } from "./BubbleNetField";
import {
  frontKeys,
  groups,
  matchingPreset,
  params,
  presets,
  resolve,
  type ParamKey,
} from "./params";
import "../../playground.css";
import "./bubble-net.css";

const SOURCE_URL = "https://github.com/gamatsume/kuzira-bubble-net";
const LICENSE_URL =
  "https://github.com/gamatsume/nature-fusion-design-system/blob/main/LICENSE";
const SOURCE_COMMIT = "19bdb766a80d723c012c3c04114764ed589e177c";

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** Swatch = the tint as the scene draws it in the mid tones (tint × 0.8, as in the shader at luminance 0.5). */
const swatchOf = (r: EffectColorRole) => {
  const hex = colorValue(effectColorRoles[r], "ocean", "dark").replace("#", "");
  if (!/^[0-9a-f]{6}$/i.test(hex)) return "transparent";
  const [red, green, blue] = [0, 2, 4].map((i) =>
    Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.8),
  );
  return `rgb(${red} ${green} ${blue})`;
};
const AUTHOR_URL = "https://github.com/gamatsume";

export function BubbleNet() {
  const [values, setValues] = useState<Values>(() => resolve({}));
  const [status, setStatus] = useState<WebglFieldStatus>();
  const [allowRM, setAllowRM] = useState(false);
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const paused = useMotionPaused();
  const playable = !paused && (!reduced || allowRM);
  const failed = status === "unsupported" || status === "lost";

  const setValue = (key: string, v: Value) =>
    setValues((s) => ({ ...s, [key]: v }));
  const preset = matchingPreset(values);
  const entries = Object.entries(params) as [ParamKey, ParamSpec][];
  const main = entries.filter(([k]) => frontKeys.includes(k));
  const moreCount = entries.length - main.length;
  const control = ([k, spec]: [ParamKey, ParamSpec]) => (
    <Control
      key={k}
      spec={spec}
      value={values[k]}
      swatch={swatchOf}
      onChange={(v) => setValue(k, v)}
    />
  );

  return (
    <div className="pg bn">
      <PageHeader
        title="Bubble Net"
        lab="bubble-net"
        lead="バブルネットの内側から見上げる水面。"
        meta={routeMeta["/playground/bubble-net"]}
      />
      <LabFacts name="bubble-net" only="pc" />

      {reduced && !paused && (
        <div className="pg-motion-note">
          <p>
            {allowRM
              ? "動きを減らす設定：再生中。"
              : "動きを減らす設定：静止画で表示中。"}
          </p>
          <Button
            size="s"
            variant="secondary"
            aria-pressed={allowRM}
            onClick={() => setAllowRM((on) => !on)}
          >
            この設定でも再生する
          </Button>
        </div>
      )}

      <div className="pg-workbench">
        <div className="pg-workbench__main">
          <section className="pg-workbench__stage" aria-labelledby="bn-stage">
            <h2 id="bn-stage" className="pg-visually-hidden">
              ステージ
            </h2>
            <NatureTheme
              theme="ocean"
              mode="dark"
              scope="element"
              className="pg-stage bn-stage"
            >
              <div
                className="bn-stage__canvas"
                data-still={!playable || undefined}
              >
                <BubbleNetField
                  {...values}
                  allowTouch
                  allowReducedMotion={allowRM}
                  onStatusChange={setStatus}
                />
                {failed && (
                  <div className="bn-fallback" role="status">
                    <p className="bn-fallback__title">
                      {status === "lost"
                        ? "描画が中断した"
                        : "この環境では表示できない"}
                    </p>
                    <p className="bn-fallback__text">
                      {status === "lost"
                        ? "WebGL の描画が中断した。復帰すると再開する。"
                        : "表示には WebGL2 が必要。"}
                    </p>
                  </div>
                )}
              </div>
            </NatureTheme>
          </section>
          {!failed && (
            <table className="doc-table bn-ops">
              <caption className="pg-visually-hidden">操作</caption>
              <thead>
                <tr>
                  <th scope="col">操作</th>
                  <th scope="col">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>クリック・タップ</td>
                  <td>波紋</td>
                </tr>
                <tr>
                  <td>ドラッグ（タッチは横）</td>
                  <td>
                    太陽が押した位置へ動く。光の円の中心 =
                    真上の太陽、縁へ寄るほど太陽の高度が低い（最低 5°）
                  </td>
                </tr>
                <tr>
                  <td>カーソルの軌跡</td>
                  <td>泡が生まれる</td>
                </tr>
                <tr>
                  <td>静止画のとき</td>
                  <td>操作なし（動きを減らす設定・一時停止）</td>
                </tr>
              </tbody>
            </table>
          )}
        </div>

        <aside className="pg-panel" aria-labelledby="bn-panel-title">
          {failed && (
            <p className="bn-panel-note">表示できないため、調整は効かない。</p>
          )}
          <fieldset
            className="bn-panel-set"
            disabled={failed}
            data-tint-off={values.saturation === 0 || undefined}
          >
            <div className="pg-panel__sticky">
              <div className="pg-panel__head">
                <h2 id="bn-panel-title" className="pg-heading">
                  調整
                </h2>
              </div>
              <div className="pg-presets" role="group" aria-label="プリセット">
                {presets.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="pg-chip"
                    aria-pressed={preset?.id === p.id}
                    onClick={() => setValues(resolve(p.values))}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="pg-controls">
              {main.map(control)}
              {values.saturation === 0 && (
                <p className="bn-tint-note">色は、色の強さを上げると効く。</p>
              )}
              <details className="pg-more">
                <summary>詳細（{moreCount}）</summary>
                <div className="pg-controls">
                  {groups.map((g) => (
                    <div
                      key={g.title}
                      className="bn-group"
                      role="group"
                      aria-labelledby={`bn-group-${g.title}`}
                    >
                      <h3
                        id={`bn-group-${g.title}`}
                        className="bn-group__title"
                      >
                        {g.title}
                      </h3>
                      {g.keys.map((k) => control([k, params[k]]))}
                    </div>
                  ))}
                </div>
              </details>
            </div>
            <div className="pg-actions">
              <div className="pg-actions__row">
                <Button
                  size="s"
                  variant="secondary"
                  onClick={() => setValues(resolve({}))}
                >
                  既定値に戻す
                </Button>
              </div>
            </div>
          </fieldset>
        </aside>
      </div>
      <LabFacts name="bubble-net" only="sp" />

      <section className="bn-source" aria-labelledby="bn-source">
        <h2 id="bn-source" className="pg-heading">
          元の作品
        </h2>
        <table className="doc-table">
          <tbody>
            <tr>
              <th scope="row">作品</th>
              <td>
                <a href={SOURCE_URL}>kuzira-bubble-net</a>
              </td>
            </tr>
            <tr>
              <th scope="row">取り込んだ版</th>
              <td>
                <a href={`${SOURCE_URL}/tree/${SOURCE_COMMIT}`}>
                  commit {SOURCE_COMMIT.slice(0, 7)}
                </a>
              </td>
            </tr>
            <tr>
              <th scope="row">作者</th>
              <td>
                <a href={AUTHOR_URL}>Koon Katakuri</a>
                （このデザインシステムのオーナー）
              </td>
            </tr>
            <tr>
              <th scope="row">取り込み</th>
              <td>
                色は Ocean の色のロールに置き換えた（元は白黒。色の強さ 0
                で元の見え方）。調整は 21 項目とプリセット 4
                つ（切り替えはなめらかに移る）、ほかの値は元の既定値で固定
              </td>
            </tr>
            <tr>
              <th scope="row">配布</th>
              <td>配布物（dist）に含めない</td>
            </tr>
            <tr>
              <th scope="row">ライセンス</th>
              <td>
                このリポジトリに取り込んだ版は MIT（
                <a href={LICENSE_URL}>このリポジトリの LICENSE</a>）
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default BubbleNet;
