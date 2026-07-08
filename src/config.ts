export type SiteConfig = {
  url: string;
  title: string;
  description: string;
  author: string;
  subtitle: string;
  lang: string;
  timezone: string;
  ogImage: string;
};

export type PostConfig = {
  perPage: number;
  perIndex: number;
};

export type SocialLink = {
  name: string;
  url: string;
};

const siteConfig: SiteConfig = {
  url: "https://xymovo.github.io",
  title: "XYM 的博客",
  description: "分享技术与思考",
  author: "XYMovo",
  subtitle: "写代码，写文字",
  lang: "zh-CN",
  timezone: "Asia/Shanghai",
  ogImage: "default-og.jpg",
};

const postConfig: PostConfig = {
  perPage: 6,
  perIndex: 6,
};

const socialLinks: SocialLink[] = [
  { name: "github", url: "https://github.com/XYMovo" },
];

export default { site: siteConfig, posts: postConfig, socials: socialLinks };
