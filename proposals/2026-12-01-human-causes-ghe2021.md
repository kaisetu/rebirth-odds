# 人間の死因内訳案：WHO 世界保健推計（GHE 2021）の所得グループ別・年齢帯別傾向

## 1. 何を直すか
`TODO.md`「人間の死因の内訳」に対応し、WHO 世界保健推計（Global Health Estimates 2021：2000〜2021 年）に基づく、**所得グループ別（低所得〜高所得）および年齢帯別の死因構造の目安**と一次資料 URL をまとめます。

## 2. WHO GHE 2021 の主な数値・構造（2021 年推計）

### 全体像（世界合計・2021 年）
- 世界の総死亡数は約 6,800 万人（COVID-19 流行の影響を含む。パンデミック前の 2019 年は約 5,700 万人、うち非感染性疾患 NCDs が約 74%）。
- 2021 年の死因大分類（世界全体）：
  - **非感染性疾患（NCDs）**：約 65%（虚血性心疾患、脳卒中、COPD、がん、アルツハイマー病・認知症など）
  - **感染症・母体・周産期・栄養状態（Group I）**：約 28%（COVID-19 が 2021 年は第 2 位、次いで下気道感染症、新生児疾患、下痢性疾患、結核、マラリアなど）
  - **外因・傷害（Group III）**：約 7%（交通事故、自傷・自殺、転落、暴力など）

### 所得グループ別の主な違い（ゲーム内の国別補正の目安）
| 所得グループ | 感染症・周産期（Group I） | 非感染性疾患（NCDs） | 外因・傷害 | 主な上位死因の特徴 |
|---|---|---|---|---|
| 低所得国 | 約 50〜55% | 約 35〜40% | 約 8〜10% | 新生児疾患、下気道感染症、マラリア、下痢性疾患、結核、虚血性心疾患 |
| 低中所得国 | 約 30〜35% | 約 55〜60% | 約 7〜9% | 虚血性心疾患、COVID-19、脳卒中、COPD、下気道感染症、新生児疾患 |
| 高中所得国 | 約 15〜20% | 約 73〜78% | 約 6〜7% | 虚血性心疾患、脳卒中、COVID-19、COPD、肺がん |
| 高所得国 | 約 10% 未満 | 約 83〜87% | 約 5〜6% | 虚血性心疾患、アルツハイマー病・認知症、脳卒中、肺がん、COPD |

### 年齢帯別の主な死因傾向
- **0〜4 歳（乳幼児）**：低・低中所得国では新生児疾患（早産・仮死・敗血症）、下気道感染症、下痢性疾患、マラリアが中心。高所得国では先天異常・周産期疾患が中心。
- **10〜24 歳（若年層）**：外因（交通事故、自傷・自殺、暴力・溺水）の割合が最も高い年齢帯。特に高・高中所得国では自傷・自殺が上位 3 位以内に入る地域が多い。
- **25〜59 歳（成人期）**：心血管疾患、がん、外因（事故・自殺）、肝疾患、一部地域で HIV/AIDS・結核。
- **60 歳以上（高齢期）**：虚血性心疾患、脳卒中、COPD、がん、アルツハイマー病・認知症が大部分を占める。

## 3. 出典（一次資料）
1. World Health Organization (2024). *Global Health Estimates 2021: Deaths by Cause, Age, Sex, by Country and by Region, 2000–2021*. https://www.who.int/data/global-health-estimates
2. World Health Organization (2024). *WHO methods and data sources for global burden of disease estimates 2000–2021*. https://cdn.who.int/media/docs/default-source/gho-documents/global-health-estimates/ghe2021_daly_methods.pdf
3. World Health Organization (2025). *World Health Statistics 2025*. https://iris.who.int/server/api/core/bitstreams/c992fbdc-11ef-43db-a478-7e7a195403ae/content
4. PAHO / *The Lancet Regional Health – Americas* (2026). "Suicide mortality among adolescents and young adults aged 10–24 years in the Americas, 2000–2021: an analysis using the WHO Global Health Estimates." https://pmc.ncbi.nlm.nih.gov/articles/PMC13188133/

## 4. 不確かな点・推定した点
- 2021 年は COVID-19 の一時的な急増（世界第 2 位）を強く含むため、ゲーム内の「平時の標準的な死因確率」に使う場合は、2019 年ベース（NCDs 約 74%）と 2021 年ベースのどちらを基準にするか Claude 側で方針を決めて調整してください。
