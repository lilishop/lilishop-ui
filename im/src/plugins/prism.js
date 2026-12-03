/**
 * PrismJS 语法高亮语言包与主题注册模块（替代原 babel-plugin-prismjs）
 *
 * 按 PrismJS 语言依赖顺序加载常用高亮语言，保持与原 babel.config.js 配置一致。
 *
 * @author Bulbasaur
 * @since 2026-12-03
 */
import Prism from "prismjs";
import "prismjs/themes/prism-okaidia.css";

// 基础语言依赖（需排在依赖它们的语言之前）
import "prismjs/components/prism-markup";
import "prismjs/components/prism-markup-templating";
import "prismjs/components/prism-css";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-c";

// 业务常用语言高亮包
import "prismjs/components/prism-less";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-json";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-nginx";
import "prismjs/components/prism-sql";
import "prismjs/components/prism-docker";
import "prismjs/components/prism-php";
import "prismjs/components/prism-java";
import "prismjs/components/prism-go";
import "prismjs/components/prism-python";
import "prismjs/components/prism-ruby";
import "prismjs/components/prism-rust";
import "prismjs/components/prism-objectivec";
import "prismjs/components/prism-csharp";
import "prismjs/components/prism-cpp";
import "prismjs/components/prism-lua";
import "prismjs/components/prism-vim";
import "prismjs/components/prism-yaml";
import "prismjs/components/prism-markdown";
import "prismjs/components/prism-erlang";
import "prismjs/components/prism-ini";

export default Prism;
