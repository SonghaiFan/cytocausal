import { assetPath } from "../../components/site-path.ts";

export default function Entry() {
  return <main><h1>cytocausal</h1><a href={assetPath("/en/")}>English</a> · <a href={assetPath("/zh-cn/")} lang="zh-CN">简体中文</a></main>;
}
