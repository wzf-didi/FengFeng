/**
 * ============================================================
 *  访客内容配置表（按姓名首字母匹配）
 * ============================================================
 *  用法：
 *   1. 在本文件 VISITOR_CONTENT 中，为每个人添加一个以「姓名拼音首字母」
 *      大写为键的配置项，例如 ZS（张三）、LMH（李明华）。
 *   2. 把对应的视频、图片放到本 HTML 同级的 media/<首字母>/ 目录下，
 *      然后把 src 改成实际文件名；也可以直接写网络地址 https://...
 *   3. 页面在红包验证通过后，按输入的首字母直接读取这里写死的内容，
 *      不需要数据库、不需要 fetch，本地双击 HTML 即可访问。
 *
 *  推荐的目录结构：
 *     red_envelope_entry.html
 *     content-data.js
 *     media/
 *       ZS/
 *         cover.jpg
 *         photo-1.jpg
 *         photo-2.jpg
 *         greeting.mp4
 *       LMH/
 *         ...
 *
 *  字段说明：
 *    initials : 姓名首字母（与外层键一致，大写，2~8 位 A-Z）
 *    name     : 姓名（可选，仅用于页面展示）
 *    title    : 该访客专属内容标题
 *    subtitle : 副标题（可选，不需要可留 ""）
 *    text     : 正文段落数组，每个元素是一段文字
 *    images   : 图片数组 { src, alt, caption }
 *    videos   : 视频数组 { src, poster, type, caption }
 *    special  : 特殊界面标记（可选），"wzfReward" 表示打开新春回礼贺卡界面
 *    message  : 特殊界面文案数组，第一条为正文，其余为醒目的注释提示
 *    reward   : 特殊界面红包金额文字，如 "¥5"
 * ============================================================
 */
(function (global) {
  "use strict";

  const VISITOR_CONTENT = {
    /* ---------------- 示例 1：ZS（张三） ---------------- */
    ZS: {
      initials: "ZS",
      name: "张三",
      title: "致张三的新春信",
      subtitle: "岁岁常欢愉，年年皆胜意",
      text: [
        "这里写第一段专属文字，可以是祝福、留言或活动说明。",
        "这里写第二段文字，支持多段；以下图片和视频都会按顺序显示在这段文字之后。",
      ],
      images: [
        { src: "media/ZS/photo-1.jpg", alt: "张三的照片 1", caption: "图一：在这里写图片说明" },
        { src: "media/ZS/photo-2.jpg", alt: "张三的照片 2", caption: "图二：在这里写图片说明" },
      ],
      videos: [
        {
          src: "media/ZS/greeting.mp4",
          poster: "media/ZS/cover.jpg",   // 视频封面图，可留 ""
          type: "video/mp4",              // 常见：video/mp4、video/webm
          caption: "视频：新春祝福短片",
        },
      ],
    },

    /* ---------------- 示例 2：LMH（李明华） ---------------- */
    LMH: {
      initials: "LMH",
      name: "李明华",
      title: "致李明华的新春信",
      subtitle: "愿新岁所愿皆成真",
      text: [
        "李明华的专属内容从这里开始写，每个人的文字、图片、视频都可以完全不同。",
      ],
      images: [
        { src: "media/LMH/photo-1.jpg", alt: "李明华的照片", caption: "图一：在这里写图片说明" },
      ],
      videos: [
        {
          src: "media/LMH/greeting.mp4",
          poster: "",
          type: "video/mp4",
          caption: "视频：专属祝福",
        },
      ],
    },

    /* ---------------- 示例 3：WXY（王小雨） ---------------- */
    WXY: {
      initials: "WXY",
      name: "王小雨",
      title: "致王小雨的新春信",
      subtitle: "春风有信，花开有期",
      text: [
        "把王小雨的文字写在这里。若某个人没有图片或视频，把对应数组留空 [] 即可。",
      ],
      images: [],
      videos: [],
    },

    /* ---------------- 特殊界面：wzf（新春回礼） ---------------- */
    WZF: {
      initials: "WZF",
      name: "wzf",
      special: "wzfReward",
      title: "致 wzf 的新春回礼",
      subtitle: "新春特别回馈 · 限首位截图",
      reward: "¥5",
      message: [
        "谢谢你这个时候还想着作者过年有没有收到祝福，我非常欣慰，因此你可以把此页面截图发给本人看到，将会获得5元红包。",
        "注：只有第一个发出此页面的截图才可以获得哦。",
      ],
      text: [],
      images: [],
      videos: [],
    },

    /* ---------------- 继续往下添加更多人 ----------------
    ABCD: {
      initials: "ABCD",
      name: "姓名",
      title: "专属标题",
      subtitle: "",
      text: ["正文段落"],
      images: [{ src: "media/ABCD/photo-1.jpg", alt: "", caption: "" }],
      videos: [{ src: "media/ABCD/clip.mp4", poster: "", type: "video/mp4", caption: "" }],
    },
    --------------------------------------------------- */
  };

  /**
   * 取指定首字母对应的内容（自动转大写、去空格）。
   * @param {string} initials 例如 "zs" 或 "ZS"
   * @returns {object|null} 找不到返回 null
   */
  function getContent(initials) {
    if (typeof initials !== "string") return null;
    const key = initials.trim().toUpperCase();
    return Object.prototype.hasOwnProperty.call(VISITOR_CONTENT, key)
      ? VISITOR_CONTENT[key]
      : null;
  }

  /** 返回所有已配置的首字母数组，例如 ["ZS", "LMH", "WXY"] */
  function getInitialsList() {
    return Object.keys(VISITOR_CONTENT);
  }

  /** 判断某个首字母是否已配置内容 */
  function hasContent(initials) {
    return getContent(initials) !== null;
  }

  // 暴露到全局：用 <script src="content-data.js"></script> 引入即可，
  // 本地 file:// 直接打开也能使用，无需服务器或 ES Module。
  global.VISITOR_CONTENT = VISITOR_CONTENT;
  global.VisitorData = { getContent, getInitialsList, hasContent };
})(window);
