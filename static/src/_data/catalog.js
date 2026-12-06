import company from "./company.js";
import categoryProducts from "./catalog-products.json" with { type: "json" };

const productPlaceholder = {
  src: "https://placehold.co/600x300/F2F4F7/666666.webp?text=Product+image",
  width: 600,
  height: 300,
  alt: "",
};

const ictSlug = "ict-function-test-fixture";
const ictUrl = `${company.productsUrl}${ictSlug}/`;

function productCards(entries) {
  return entries.map(([name, slug]) => ({
    name,
    url: new URL(`/product/${slug}/`, company.catalogUrl).href,
    image: productPlaceholder,
  }));
}

const existingProducts = productCards([
  ["Function Test #1", "function-test-1"],
  ["Function Test #2", "function-test-2"],
  ["Function Test #3", "function-test-3"],
  ["ICT #1", "ict-1"],
  ["ICT #2", "ict-2"],
  ["ICT #3", "ict-3"],
  ["ICT #4", "ict-4"],
  ["ICT #5", "ict-5"],
]);

const demoProducts = [
  ...Array.from({ length: 10 }, (_, index) => [
    `Function Test #${index + 4}`,
    `function-test-${index + 4}`,
  ]),
  ...Array.from({ length: 10 }, (_, index) => [
    `ICT #${index + 6}`,
    `ict-${index + 6}`,
  ]),
].map(([name, slug]) => ({
  name: `${name} (Demo)`,
  url: `${ictUrl}demo/${slug}/`,
  image: productPlaceholder,
}));

const categories = [
  [
    "ICT & Function Test Fixture",
    "ฟิกซ์เจอร์ทดสอบวงจรและอุปกรณ์ทดสอบการทำงาน",
    ictSlug,
  ],
  [
    "Assembly Jig & Fixture",
    "จิ๊กและฟิกซ์เจอร์สำหรับงานประกอบ",
    "assembly-jig-fixture",
  ],
  [
    "Router Jig, Cutting Jig, Soldering Jig & Coating Jig",
    "จิ๊กสำหรับงานเราเตอร์ งานตัด งานบัดกรี และงานเคลือบ",
    "router-jig-cutting-jig-soldering-jig-coating-jig",
  ],
  [
    "Dip Pallet Jig & Solder Pallet Jig",
    "จิ๊กพาเลตสำหรับงานจุ่มและงานบัดกรี",
    "dip-pallet-jig-solder-pallet-jig",
  ],
  ["Support Jig", "จิ๊กสำหรับรองรับชิ้นงาน", "support-jig"],
  [
    "Machine Parts & Laser Cutting Parts",
    "ชิ้นส่วนเครื่องจักรและชิ้นส่วนตัดด้วยเลเซอร์",
    "machine-parts-laser-cutting-parts",
  ],
  [
    "Shachihata Stamp & Other Parts",
    "ตราประทับ Shachihata และชิ้นส่วนอื่น ๆ",
    "shachihata-stamp-other-parts",
  ],
  ["3D Design Center", "ศูนย์ออกแบบสามมิติ", "3d-design-center"],
].map(([name, thai, slug]) => ({
  name,
  thai,
  slug,
  url: `${company.productsUrl}${slug}/`,
  image: productPlaceholder,
}));

const productsPerPage = 12;
const categoryPages = categories.flatMap((category) => {
  const products =
    category.slug === ictSlug
      ? [...existingProducts, ...demoProducts]
      : productCards(categoryProducts[category.slug]);
  const hrefs = Array.from(
    { length: Math.ceil(products.length / productsPerPage) },
    (_, pageNumber) =>
      pageNumber === 0
        ? category.url
        : `${category.url}page/${pageNumber + 1}/`,
  );

  return hrefs.map((url, pageNumber) => {
    const start = pageNumber * productsPerPage;
    return {
      category,
      url,
      products: products.slice(start, start + productsPerPage),
      paginator: {
        pageNumber,
        hrefs,
        href: { previous: hrefs[pageNumber - 1], next: hrefs[pageNumber + 1] },
      },
    };
  });
});

const featuredDemo = {
  url: `${ictUrl}demo/ict-6/`,
  images: Array.from({ length: 7 }, (_, index) => {
    const number = index + 1;
    return {
      src: `https://placehold.co/800x800/F2F4F7/666666.webp?text=Product+View+${number}`,
      thumbnail: `https://placehold.co/160x160/F2F4F7/666666.webp?text=${number}`,
      alt: `ICT #6 demo product, view ${number}`,
    };
  }),
  details: {
    overview: {
      en: "This demo illustrates a custom fixture that holds a printed circuit board assembly (PCBA) in position and aligns its test pads with the probes of an in-circuit test system.",
      th: "ตัวอย่างฟิกซ์เจอร์สั่งทำสำหรับจับยึดแผงวงจรประกอบ (PCBA) และจัดแนวจุดทดสอบบนแผงให้ตรงกับโพรบของเครื่องทดสอบวงจร",
    },
    applications: [
      {
        en: "In-circuit testing of assembled circuit boards on a production line.",
        th: "ทดสอบวงจรบนแผงที่ประกอบแล้วในสายการผลิต",
      },
      {
        en: "Checking component values and detecting opens or shorts at accessible test points.",
        th: "ตรวจค่าชิ้นส่วนและตรวจหาวงจรเปิดหรือลัดวงจรที่จุดทดสอบที่เข้าถึงได้",
      },
    ],
    specifications: [
      {
        label: { en: "Fixture type", th: "ประเภทฟิกซ์เจอร์" },
        value: { en: "In-circuit test fixture", th: "ฟิกซ์เจอร์ทดสอบวงจร" },
      },
      {
        label: { en: "Supported workpiece", th: "ชิ้นงานที่รองรับ" },
        value: {
          en: "PCBA per project drawing",
          th: "แผงวงจรประกอบตามแบบของโครงการ",
        },
      },
      {
        label: { en: "Test points", th: "จุดทดสอบ" },
        value: {
          en: "Defined by the PCB layout and test plan",
          th: "กำหนดตามลายวงจรและแผนการทดสอบ",
        },
      },
      {
        label: { en: "Tester interface", th: "การเชื่อมต่อเครื่องทดสอบ" },
        value: {
          en: "Selected for the specified test system",
          th: "เลือกตามระบบทดสอบที่ระบุ",
        },
      },
    ],
  },
  related: [7, 8, 9, 10].map((number) =>
    demoProducts.find(
      (product) => product.url === `${ictUrl}demo/ict-${number}/`,
    ),
  ),
};

export default {
  productPlaceholder,
  categories,
  categoryPages,
  ict: { url: ictUrl, demoProducts, featuredDemo },
};
