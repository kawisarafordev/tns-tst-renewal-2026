# เว็บไซต์ TNS

โปรเจกต์นี้แบ่งการพัฒนาเป็นสองส่วนที่ทำงานได้แยกกัน ได้แก่ เว็บไซต์ต้นแบบแบบ Static และธีม WordPress แบบ Classic เว็บไซต์รองรับเนื้อหาภาษาไทยและภาษาอังกฤษในหน้าเดียวกัน เนื้อหาที่มากับโปรเจกต์เป็นตัวอย่างสำหรับใช้ระหว่างพัฒนา

| บริการ | URL |
| --- | --- |
| เว็บไซต์ Static สำหรับพัฒนาหรือดูตัวอย่าง | http://localhost:3030 |
| WordPress | http://localhost:8888 |
| หน้าผู้ดูแล WordPress | http://localhost:8888/wp-admin/ |
| Mailpit | http://localhost:8025 |

## เครื่องมือที่ต้องใช้และวิธีเริ่มต้น

ใช้ Windows 11, Ubuntu บน WSL2, VS Code พร้อมส่วนขยาย WSL, Git, Mise และ Docker Desktop เก็บโปรเจกต์ไว้ในระบบไฟล์ Linux ของ WSL แล้วเปิดจาก Ubuntu ด้วย `code .` สำหรับ WordPress ให้เปิด Docker Desktop ในโหมด Linux containers และเปิดใช้งาน Ubuntu distro ที่ใช้อยู่ใน **Settings → Resources → WSL Integration** จากนั้นตรวจสอบด้วย `docker info` และ `docker compose version`

### เว็บไซต์ Static

ฝั่ง Static ทำงานได้โดยไม่ต้องใช้ Docker จากโฟลเดอร์รากของโปรเจกต์ ให้รัน `mise install` แล้วเปิดใช้งาน Mise ใน shell หรือเติม `mise exec --` หน้าคำสั่งที่ต้องใช้ Node.js

```bash
cd static
npm ci
npx playwright install chromium
npm run dev
```

Chromium ต้องใช้ไลบรารีของ Ubuntu เพิ่มเติม หากได้รับอนุญาตให้ติดตั้งแพ็กเกจระบบบนเครื่องพัฒนา ให้รัน `npx playwright install-deps chromium` เมื่อต้องการดูผลลัพธ์จาก production build ให้หยุด dev server เพื่อคืนพอร์ต 3030 แล้วรัน `npm run build` ตามด้วย `npm run preview`

### WordPress

รัน `scripts/setup-wordpress` จากโฟลเดอร์ราก แล้วตั้งรหัสผ่านผู้ดูแลสำหรับใช้งานในเครื่อง หากยังไม่มี `.env` สคริปต์จะสร้างจาก `.env.example` พร้อมสุ่มรหัสผ่านฐานข้อมูล โดย Git จะละเว้นไฟล์นี้ สคริปต์จะเริ่มบริการผ่าน Compose และหากฐานข้อมูลยังว่าง จะติดตั้ง WordPress และเปิดใช้ธีม `tns-theme` สำหรับเว็บไซต์ที่ติดตั้งแล้ว ให้รัน `scripts/wp theme activate tns-theme` เมื่อต้องการเปิดใช้ธีม

ปรับพอร์ตและค่าต่าง ๆ สำหรับการพัฒนาใน `.env` ได้ บัญชีและรหัสผ่านฐานข้อมูลในไฟล์นี้จะถูกนำไปใช้ตอนสร้างฐานข้อมูลครั้งแรก ข้อมูลฐานข้อมูลเก็บใน Docker volume ที่คงอยู่แม้หยุดหรือสร้างคอนเทนเนอร์ใหม่

```bash
docker compose ps
scripts/wp core version
scripts/wp theme list
docker compose logs --tail=100 wordpress db mailpit
docker compose stop
docker compose up -d --wait
```

## เวอร์ชันที่ตรวจสอบแล้ว

ตรวจสอบเมื่อวันที่ 5 ธันวาคม 2026 ตามเวลาไทย (Asia/Bangkok)

| ส่วนประกอบ | เวอร์ชันที่กำหนดหรือใช้ทดสอบ | แหล่งอ้างอิง |
| --- | --- | --- |
| Node.js / npm | 26.14.0 Active LTS / 11.21.3 | [ข้อมูลรุ่นที่เผยแพร่ของ Node.js](https://nodejs.org/dist/index.json) |
| Vite / Eleventy | 8.4.1 / 3.1.8 | [Vite](https://vite.dev/), [Eleventy](https://www.11ty.dev/) |
| Tailwind / ปลั๊กอิน Vite | 4.3.5 / 4.3.5 | [การใช้ Tailwind กับ Vite](https://tailwindcss.com/docs/installation/using-vite) |
| Prettier / ปลั๊กอิน Liquid / ESLint | 3.10.2 / 1.11.8 / 10.16.0 | [npm registry](https://registry.npmjs.org/) |
| Playwright / axe สำหรับ Playwright / Lighthouse | 1.65.2 / 4.14.1 / 13.7.0 | [npm registry](https://registry.npmjs.org/) |
| WordPress / PHP / Apache | 7.1.5 / PHP 8.3.37 / Apache 2.4.71 | [รุ่นที่เผยแพร่ของ WordPress](https://wordpress.org/download/releases/), [ความเข้ากันได้ของ WordPress 7.1](https://make.wordpress.org/hosting/handbook/compatibility/version/7-1/), [อิมเมจ WordPress](https://hub.docker.com/_/wordpress) |
| MariaDB | 10.11.20 | [รุ่นที่เผยแพร่ของ MariaDB](https://mariadb.org/mariadb/all-releases/), [อิมเมจ MariaDB](https://hub.docker.com/_/mariadb) |
| Mailpit | 1.34.1 | [รุ่นที่เผยแพร่ของ Mailpit](https://github.com/axllent/mailpit/releases) |
| WP-CLI / Composer | WP-CLI 3.0.1 จากอิมเมจที่ระบุ digest / Composer 2.11.3 | [อิมเมจ WordPress](https://hub.docker.com/_/wordpress), [Composer](https://github.com/composer/composer/releases) |
| PHPCS / WPCS / PHPCompatibilityWP | 3.13.6 / 3.4.1 / 2.1.8 | [Packagist](https://packagist.org/) |
| เครื่องมือบนเครื่องพัฒนา | Git 2.53.0, Mise 2026.12.3 (ทดสอบจากไดเรกทอรีชั่วคราว), Docker Engine 29.9.3, Compose plugin v5.7.1 ใช้คำสั่ง `docker compose` | [Docker Compose](https://docs.docker.com/compose/), [Mise](https://mise.jdx.dev/) |

ตรวจสอบเวอร์ชันแพ็กเกจที่ฝั่ง Static ใช้โดยตรงและข้อกำหนดเวอร์ชัน Node.js จากข้อมูลใน npm registry ส่วน lockfile บันทึกเวอร์ชันและค่า integrity ของแพ็กเกจที่ถูกดึงเข้ามาทางอ้อมด้วย ค่า digest ของดัชนีอิมเมจทางการอยู่ใน `.env.example` ดูสถานะ Active LTS ของ Node.js 26 และรายการตรวจสอบที่ผ่านหรือยังค้างได้จาก [กำหนดการเผยแพร่ Node.js](https://github.com/nodejs/Release/blob/main/schedule.json) และ [ผลการทดสอบโปรเจกต์](docs/testing.md)

## โครงสร้างโฟลเดอร์

```text
.
├── static/
│   ├── src/
│   │   ├── _data/              ข้อมูลที่ใช้ร่วมกัน เช่น ชื่อเว็บไซต์และ SEO
│   │   ├── _includes/
│   │   │   ├── layouts/        โครง HTML หลักของแต่ละหน้า
│   │   │   ├── partials/       ส่วนหัว ส่วนท้าย และข้อมูลใน <head>
│   │   │   └── components/     ส่วนประกอบ Liquid เช่น เมนู ปุ่ม และช่องกรอกข้อมูล
│   │   ├── pages/              หน้าแรก เกี่ยวกับ ติดต่อ และ 404
│   │   └── assets/             ซอร์ส CSS, JavaScript, รูปภาพ และฟอนต์
│   ├── public/                 ไฟล์ที่ Vite คัดลอกไปยังผลลัพธ์โดยตรง
│   ├── scripts/                สคริปต์เปิด dev server และล้างไฟล์ที่ระบบสร้าง
│   ├── tests/                  ชุดทดสอบ Playwright, axe และ Lighthouse
│   ├── .generated/             HTML และไฟล์ประกอบที่ Eleventy สร้างให้ Vite ใช้
│   ├── dist/                   เว็บไซต์ที่ได้จาก npm run build
│   ├── eleventy.config.js      การตั้งค่า Eleventy
│   ├── vite.config.js          การตั้งค่า Vite และ Tailwind CSS
│   ├── playwright.config.js    การตั้งค่าชุดทดสอบเบราว์เซอร์
│   ├── package.json            คำสั่ง npm และรายการแพ็กเกจ
│   └── package-lock.json       เวอร์ชันแพ็กเกจที่ติดตั้งซ้ำได้
├── wordpress/                  ตำแหน่ง bind mount ของ WordPress ในเครื่อง
│   └── wp-content/
│       ├── plugins/            ปลั๊กอินของ WordPress ในเครื่อง
│       ├── mu-plugins/         ปลั๊กอินที่ WordPress โหลดอัตโนมัติ เช่น การตั้งค่า Mailpit
│       ├── uploads/            ไฟล์ที่อัปโหลดผ่าน Media Library
│       └── themes/
│           └── tns-theme/      ซอร์สธีม Classic ที่ Git ติดตาม
│               ├── style.css           ข้อมูลสำหรับให้ WordPress รู้จักธีม
│               ├── functions.php       จุดเริ่มต้นการโหลดโค้ดของธีม
│               ├── *.php               เทมเพลตหน้าแรก หน้าเนื้อหา โพสต์ และหน้าประเภทอื่น
│               ├── inc/                การตั้งค่าธีมและการโหลด CSS/JavaScript
│               ├── template-parts/     ส่วนประกอบ PHP ที่ใช้ซ้ำ
│               ├── page-templates/     พื้นที่สำหรับเทมเพลตหน้าแบบกำหนดเอง
│               ├── assets/             CSS, JavaScript, รูปภาพ และฟอนต์ของธีม
│               ├── languages/          พื้นที่สำหรับไฟล์คำแปลของธีม
│               └── acf-json/           พื้นที่เตรียมไว้สำหรับ ACF Local JSON
├── docker/
│   ├── wordpress/              Dockerfile, การตั้งค่า PHP, permalink และ Mailpit
│   └── php-qa/                 Composer lockfile และกฎตรวจโค้ด PHP
├── scripts/
│   ├── setup-wordpress         เริ่มบริการและตั้งค่า WordPress ในเครื่อง
│   ├── wp                      เรียก WP-CLI ในคอนเทนเนอร์
│   ├── php-qa                  ตรวจไวยากรณ์ มาตรฐานโค้ด และความเข้ากันได้ของ PHP
│   ├── backup-db               สำรองฐานข้อมูล MariaDB
│   └── package-theme          สร้างไฟล์ ZIP ของธีม
├── docs/                       เอกสารสถาปัตยกรรม การทดสอบ การย้ายระบบ และโฮสติ้ง
├── backups/                    ไฟล์สำรองฐานข้อมูลและ ZIP ของธีมในเครื่อง
├── compose.yaml                บริการ WordPress, MariaDB และ Mailpit
├── .env.example                ตัวอย่างค่าที่ใช้สร้างไฟล์ .env ในเครื่อง
├── .node-version               เวอร์ชัน Node.js ของโปรเจกต์
├── mise.toml                   การตั้งค่าเครื่องมือผ่าน Mise
└── README.md                   คู่มือเริ่มต้นใช้งาน
```

`static/.generated/` และ `static/dist/` จะเกิดขึ้นเมื่อรันคำสั่งพัฒนาหรือ build ส่วนไฟล์ WordPress Core และโฟลเดอร์สำหรับปลั๊กอินกับไฟล์อัปโหลดจะถูกสร้างระหว่างตั้งค่า WordPress ในเครื่อง Git ละเว้นไฟล์เหล่านี้ รวมถึง `.env` และไฟล์สำรองใน `backups/`

## ขั้นตอนพัฒนา

| คำสั่ง npm ใน `static/` | ใช้สำหรับ |
| --- | --- |
| `dev`, `build`, `preview`, `clean` | เปิดเซิร์ฟเวอร์พัฒนา สร้างเว็บไซต์ ดูผลจาก build และลบไฟล์ที่ระบบสร้าง |
| `lint`, `lint:fix`, `format`, `format:check` | ตรวจหรือแก้โค้ดด้วย ESLint และจัดหรือตรวจรูปแบบด้วย Prettier |
| `test` | รันชุดทดสอบ Playwright ทั้งหมด |
| `test:functional`, `test:responsive`, `test:seo` | เลือกทดสอบการทำงาน การแสดงผลตามขนาดหน้าจอ หรือ SEO |
| `test:a11y`, `test:performance` | ตรวจการเข้าถึงด้วย axe และวัดประสิทธิภาพด้วย Lighthouse |
| `test:ui`, `test:report` | เปิดหน้าทดสอบแบบโต้ตอบหรือรายงาน HTML |

แก้ซอร์สเว็บไซต์ใน `static/src` หรือแก้ไฟล์ในโฟลเดอร์ธีมตามงานที่ทำ เมื่อแก้ PHP ให้รัน `scripts/php-qa` หากต้องการทดสอบอีเมลในเครื่อง ให้รันคำสั่งด้านล่างแล้วเปิด Mailpit เพื่อตรวจว่าได้รับข้อความ

```bash
scripts/wp eval 'var_export( wp_mail( "qa@example.test", "TNS local mail check", "Mailpit smoke test" ) );'
```

เมื่อพักงานให้หยุดบริการด้วย `docker compose stop` แล้วใช้ `docker compose up -d --wait` เมื่อต้องการกลับมาทำงานต่อ

Git ติดตามซอร์ส การตั้งค่า ไฟล์ประกอบธีม และ lockfiles โดยละเว้น WordPress Core, การตั้งค่าเฉพาะเครื่อง, ไฟล์อัปโหลด, ปลั๊กอินที่ดาวน์โหลด, ธีมอื่น, ไฟล์ที่ระบบสร้าง, รายงานทดสอบ, ข้อมูลรับรอง, การตั้งค่าส่วนตัว และไฟล์สำรอง ส่วน `AGENTS.md` ถูกละเว้นเฉพาะในเครื่องผ่าน `.git/info/exclude`

## วิธีใช้ Playwright

### ติดตั้งและรันทดสอบทั้งหมด

จากโฟลเดอร์รากของโปรเจกต์ ให้เข้า `static/` แล้วติดตั้งแพ็กเกจและ Chromium หากติดตั้งแล้ว ให้ข้ามไปที่ `npm test` ได้เลย

```bash
cd static
npm ci
npx playwright install chromium
npm test
```

ก่อนเริ่มทดสอบ ให้หยุด `npm run dev` หรือ `npm run preview` ที่ใช้พอร์ต 3030 อยู่ Playwright จะ build เว็บไซต์ เปิดเซิร์ฟเวอร์ preview ที่ `http://127.0.0.1:3030` และปิดเซิร์ฟเวอร์เมื่อทดสอบเสร็จ ใช้ชุดทดสอบนี้ได้โดยไม่ต้องเปิด Docker หรือ WordPress

### เลือกชุดทดสอบ

รันคำสั่งจากโฟลเดอร์ `static/`

| คำสั่ง | ตรวจอะไร |
| --- | --- |
| `npm run test:functional` | การนำทาง การโหลด CSS และพฤติกรรมฟอร์มตัวอย่าง |
| `npm run test:responsive` | การแสดงผลที่ความกว้าง 375, 768, 1024, 1440 และ 1920 พิกเซล |
| `npm run test:seo` | ชื่อหน้า คำอธิบาย และ robots metadata |
| `npm run test:a11y` | การเข้าถึงด้วยแป้นพิมพ์และ axe |
| `npm run test:performance` | ประสิทธิภาพหน้าแรกด้วย Lighthouse |

### ดูผลและแก้ปัญหา

- รัน `npm run test:ui` เพื่อเปิด Playwright UI เลือกรายการทดสอบ และดูการทำงานทีละขั้น
- หลังทดสอบแล้ว รัน `npm run test:report` เพื่อเปิดรายงาน HTML หรือดูไฟล์ `static/playwright-report/index.html` ผล Lighthouse อยู่ในไฟล์แนบของรายการทดสอบประสิทธิภาพ
- หาก Chromium เปิดไม่ได้เพราะขาดไลบรารีบน Ubuntu ให้รัน `npx playwright install-deps chromium` จาก `static/` เมื่อได้รับอนุญาตให้ติดตั้งแพ็กเกจระบบ
- หากพอร์ต 3030 ถูกใช้งานอยู่ ให้หยุดโปรเซสที่ใช้พอร์ตนั้นแล้วรันชุดทดสอบอีกครั้ง

ไฟล์ทดสอบอยู่ใน `static/tests/` และการตั้งค่าอยู่ใน `static/playwright.config.js` ดูรายละเอียดเพิ่มเติมที่ [วิธีทดสอบและผลการตรวจสอบ](docs/testing.md)

## เอกสารเพิ่มเติม

- [สถาปัตยกรรมและการย้ายไฟล์ประกอบเข้าสู่ธีม](docs/architecture.md)
- [การตั้งค่าสภาพแวดล้อมในเครื่องและวิธีแก้ปัญหา](docs/environment.md)
- [วิธีทดสอบและผลการตรวจสอบ](docs/testing.md)
- [การสำรอง กู้คืน และนำขึ้นใช้งาน](docs/migration.md)
- [การดูแลระบบและความเข้ากันได้](docs/maintenance.md)
- [ข้อจำกัดของโฮสต์จริง](docs/production-hosting.md)
