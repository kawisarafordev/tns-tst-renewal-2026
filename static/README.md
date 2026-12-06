# คู่มือพัฒนาเว็บไซต์ Static ของ TNS

โฟลเดอร์ `static/` คือเว็บไซต์ต้นแบบของโครงการ ใช้ Eleventy สร้าง HTML จากเทมเพลต Liquid และข้อมูลใน `src/_data/` จากนั้น Vite จัดการ CSS, JavaScript และไฟล์ประกอบ โดยใช้ Tailwind CSS 4 ร่วมกับ CSS ของโครงการ ฝั่งนี้เปิดและทดสอบได้ด้วย Node.js และ npm แยกจาก WordPress

## เริ่มต้นในเครื่อง

ใช้ Bash ใน Ubuntu บน WSL และติดตั้ง Node.js ผ่าน Mise ตามเวอร์ชันที่กำหนดใน [mise.toml](../mise.toml) โปรเจกต์ใช้ Node.js 26.14.0 โดยเวอร์ชัน npm ที่บันทึกใน [package.json](package.json) คือ 11.21.3

จากโฟลเดอร์รากของโปรเจกต์ ให้รัน

```bash
mise install
cd static
mise exec -- node --version
mise exec -- npm --version
mise exec -- npm ci
mise exec -- npm run dev
```

เปิด `http://127.0.0.1:3030/` หลังจากเซิร์ฟเวอร์เริ่มทำงาน Eleventy เฝ้าดูซอร์สเพื่อสร้างหน้าใหม่เมื่อบันทึกไฟล์ และ Vite โหลดการเปลี่ยนแปลงในเบราว์เซอร์ ใช้ `Ctrl+C` เพื่อหยุดเซิร์ฟเวอร์ หากเปิดใช้งาน Mise ใน Bash แล้ว สามารถรัน `npm` หรือ `npx` โดยตรงได้ ตัวอย่างคำสั่งที่เหลือให้รันจากโฟลเดอร์ `static/`

## แก้ไขไฟล์ไหน

| งาน                                             | ตำแหน่ง                                                   |
| ----------------------------------------------- | -------------------------------------------------------- |
| แก้ข้อความหรือจัดส่วนประกอบเฉพาะหน้า                  | [src/pages/](src/pages/)                                 |
| แก้เมนู การ์ดสินค้า แกลเลอรี หรือ Contact CTA ที่ใช้ร่วมกัน | [src/_includes/components/](src/_includes/components/)   |
| แก้หัวเว็บ ท้ายเว็บ หรือข้อมูลใน `<head>`               | [src/_includes/partials/](src/_includes/partials/)       |
| แก้โครงหน้าและเงื่อนไขที่ใช้กับหลายหน้า                  | [base.liquid](src/_includes/layouts/base.liquid)         |
| แก้ข้อมูลบริษัท ลิงก์ติดต่อ และโลโก้                      | [company.js](src/_data/company.js)                       |
| แก้ภาพสไลด์หน้าแรกและ Products Update              | [home.js](src/_data/home.js)                             |
| แก้หมวดสินค้า รายการ Demo หรือข้อมูล Product Detail   | [catalog.js](src/_data/catalog.js)                       |
| แก้ชื่อและปลายทางของสินค้าจากแค็ตตาล็อกเดิม             | [catalog-products.json](src/_data/catalog-products.json) |
| แก้ CSS, JavaScript, ฟอนต์หรือรูปภาพ                | [src/assets/](src/assets/)                               |
| เพิ่มไฟล์ที่ต้องคงชื่อและเส้นทางเดิมในผลลัพธ์               | [public/](public/)                                       |
| แก้หรือเพิ่มชุดทดสอบเบราว์เซอร์                        | [tests/](tests/)                                         |

ให้แก้ที่ซอร์สใน `src/` หรือไฟล์ต้นฉบับใน `public/` เพราะ `.generated/` และ `dist/` จะถูกสร้างใหม่ทุกครั้งที่ build

### เพิ่มหน้าหรือแก้คอมโพเนนต์

1. สร้างไฟล์ `.liquid` ใน `src/pages/` แล้วกำหนด `title`, `description` และ `permalink` ใน front matter ที่อยู่เช่น `/example/index.html` จะเปิดได้ที่ `/example/`
2. ใช้คอมโพเนนต์ที่มีอยู่ผ่าน `{% render %}` และอ้างอิง [design.md](../design.md) กับ [tokens.css](src/assets/css/tokens.css) สำหรับสี ตัวอักษร และระยะห่าง
3. วางข้อความไทยและอังกฤษในหน้าเดียวกัน ระบุ `lang="th"` สำหรับส่วนภาษาไทย และใช้ `| escape` กับข้อมูลที่แสดงจากตัวแปร
4. หากเพิ่ม JavaScript เฉพาะหน้า ให้แยกเป็นโมดูลใน `src/assets/js/` แล้วเริ่มทำงานจาก [main.js](src/assets/js/main.js) เมื่อพบองค์ประกอบของหน้านั้นใน HTML

Eleventy สร้าง HTML ลงใน `.generated/` และ Vite ใช้ไฟล์ HTML ที่สร้างขึ้นเป็นจุดเริ่มต้นของ build โดยอัตโนมัติ เมื่อเพิ่มหน้าปกติจึงกำหนดเส้นทางใน front matter ได้เลย [การตั้งค่า build](vite.config.js)

### แก้แค็ตตาล็อกหรือฟอร์มติดต่อ

- **หมวดและรายการสินค้า** แก้ข้อมูลหมวดใน `catalog.js` และข้อมูลสินค้าต้นทางตาม slug ของหมวดใน `catalog-products.json` หน้าหมวดทั้งหมดใช้ [product-category.liquid](src/pages/product-category.liquid) และแบ่งหน้าละ 12 รายการ
- **รายละเอียดสินค้าตัวอย่าง** หน้า ICT #6 ใช้ข้อมูล `featuredDemo` ใน `catalog.js` และ [product-detail.liquid](src/_includes/components/product-detail.liquid) แก้ข้อความ Overview, Applications และ Specifications ใน `featuredDemo.details` ส่วนรูปและสินค้าที่เกี่ยวข้องอยู่ใน `featuredDemo.images` และ `featuredDemo.related`
- **ฟอร์มติดต่อ** แบบฟอร์มใน [contact.liquid](src/pages/contact.liquid) เป็นขั้นตอนทดลองส่ง เมื่อผ่านการตรวจช่องบังคับ ระบบจะเปิด `/contact-thanks/` ส่วนการส่งข้อความจริงใช้ลิงก์แบบฟอร์มออนไลน์ที่แสดงบนหน้า Contact

## ตรวจงานและดูผลจาก build

หยุด dev server ก่อนเปิด preview หรือรัน Playwright เพราะทั้งสามใช้พอร์ต 3030

```bash
mise exec -- npm run lint
mise exec -- npm run format:check
mise exec -- npm run build
mise exec -- npm run preview
```

เปิด `http://127.0.0.1:3030/` เพื่อดูผลจาก `dist/` แล้วใช้ `Ctrl+C` เมื่อดูเสร็จ หากแก้ซอร์สระหว่างเปิด preview ให้ build ใหม่เพื่อดูผลล่าสุด ใช้ `npm run clean` เมื่อต้องการล้างเฉพาะ `.generated/` และ `dist/`

สำหรับการทดสอบครั้งแรก ให้ติดตั้ง Chromium ของ Playwright แล้วรันชุดทดสอบ

```bash
mise exec -- npx playwright install chromium
mise exec -- npm test
```

Playwright จะ build และเปิด preview ให้เองตาม [playwright.config.js](playwright.config.js) เมื่อรันเสร็จสามารถเปิดรายงานด้วย `mise exec -- npm run test:report` หรือดูไฟล์ `playwright-report/index.html`

| คำสั่ง                       | ใช้เมื่อ                                        |
| -------------------------- | -------------------------------------------- |
| `npm run test:functional`  | ตรวจลิงก์ การแบ่งหน้า แกลเลอรี หรือการส่งฟอร์มตัวอย่าง |
| `npm run test:responsive`  | ตรวจการจัดวางตั้งแต่ขนาดมือถือถึงเดสก์ท็อป            |
| `npm run test:seo`         | ตรวจชื่อหน้า คำอธิบาย และ robots metadata        |
| `npm run test:a11y`        | ตรวจการใช้แป้นพิมพ์และการเข้าถึงด้วย axe            |
| `npm run test:performance` | วัดประสิทธิภาพหน้าแรกด้วย Lighthouse              |
| `npm run test:ui`          | เปิด Playwright UI เพื่อเลือกและตรวจชุดทดสอบทีละขั้น |

ถ้าพอร์ต 3030 ถูกใช้งาน ให้หยุด dev server หรือ preview ของโปรเจกต์ที่เปิดอยู่ก่อน หาก Chromium แจ้งว่าขาดไลบรารีใน Ubuntu ให้ใช้ `mise exec -- npx playwright install-deps chromium` เมื่อมีสิทธิ์ติดตั้งแพ็กเกจระบบ ดูข้อกำหนดการตรวจเพิ่มเติมได้ที่ [docs/testing.md](../docs/testing.md)

## การตั้งค่า SEO ระหว่างพัฒนา

ค่าเริ่มต้นเป็น `noindex, nofollow` สำหรับเว็บต้นแบบ การทดลอง canonical URL ใช้ `SITE_ORIGIN` ที่เป็น HTTPS origin เช่น `https://example.test` โดยใช้เฉพาะ scheme และ host ส่วน `SITE_INDEXABLE=true` จะให้หน้าปกติตั้ง robots เป็น index ได้เมื่อกำหนด origin แล้ว หน้า 404 และหน้าที่ระบุ `noindex: true` ใน front matter ใช้ `noindex, nofollow` เสมอ [การตั้งค่า SEO](src/_data/site.js)
