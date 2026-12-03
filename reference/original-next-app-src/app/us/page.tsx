import type { Metadata } from "next";
import { CountryPage } from "@/components/CountryPage";

export const metadata: Metadata = { title: "美国对台政策与美军基地 · 台海态势" };
export const dynamic = "force-dynamic";

export default function UsPage() {
  return (
    <CountryPage
      code="US"
      path="/us"
      title="美国对台政策 · 中国周边美军基地配置"
      intro="梳理美国对台政策的法律框架与近年演变、对台军售与军援，以及在日本、韩国、关岛、菲律宾等第一、第二岛链上的美军基地、部队与新型远程火力部署。"
      policyTitle="对台政策框架"
      baseTitle="中国周边美军基地与部署"
      points={[
        { title: "《与台湾关系法》(1979)", body: "美国国内法，规定向台湾提供防御性武器、保持抵御武力或其他强制方式的能力；并未包含出兵防卫的明确义务。" },
        { title: "一个中国政策与三个联合公报", body: "美方表述为“认知 (acknowledge)”中方关于台湾属于中国一部分的立场，反对任何一方单方面改变现状，该表述被不同方面持续解读与争论。" },
        { title: "“六项保证” (1982)", body: "包括不设定终止对台军售的期限、对台军售不事先与北京磋商等，是美国对台承诺的重要参照。" },
        { title: "战略模糊 vs. 表态变化", body: "近年美国领导人多次公开表态“会防卫台湾”，随后官员强调政策未变；2025 年初国务院台湾情况说明措辞调整引发讨论（见时间线）。" },
        { title: "立法与军援 (2018 年起)", body: "《台湾旅行法》《台北法案》《台湾保证法》《台湾增强韧性法》以及 NDAA 中的台湾安全合作倡议，确立了 FMF、总统拨用权 (PDA) 等对台援助工具。" },
        { title: "军售与训练", body: "军售规模持续上升（F-16V、HIMARS、鱼叉岸防、NASAMS 等）。台湾领导人及媒体曾公开提及美方人员协助训练，具体规模以官方信息为准。" },
        { title: "岛链分散部署", body: "美军推动“分散、机动”的部署：海军陆战队濒海团、NMESIS 反舰火力、“堤丰”中程能力系统，以及与菲律宾扩展 EDCA 场地。" },
      ]}
    />
  );
}
