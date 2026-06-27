# THAR HTOO

## Contact Information

* **Phone**: +959450042974, +66 804513385
* **Email**: <iterdare.2977@gmail.com>
* **Website**: [tharhtoo.netlify.app](https://tharhtoo.netlify.app)
* **Address**: Bangkok, Thailand
* **LinkedIn**: [linkedin.com/in/etharrra](https://linkedin.com/in/etharrra)
* **GitHub**: [github.com/etharrra](https://github.com/etharrra)
* **LeetCode**: [leetcode.com/u/etharrra/](https://leetcode.com/u/etharrra/)
* **HackerRank**: [www.hackerrank.com/profile/etharrra](https://www.hackerrank.com/profile/etharrra)

## Profile

Backend-focused developer with 5+ years of experience designing and building scalable APIs and data-intensive backends. Strong in **PHP/Laravel** and **JavaScript/Node.js**, with hands-on experience delivering real-time streaming systems, analytics dashboards, and large-scale data ingestion pipelines. Comfortable working with **MySQL**, **Redis**, and other relational and NoSQL databases.

Recently led the development of a **streaming API backend** for a Korean meditech company (host–client B2B/B2C, WebSockets → MQTT, SSE) and a **Laravel Filament analytics CMS** powering an internal iPad app for a large US pharmacy company (big CSV/Excel imports, chart APIs, scheduled data sync via cron, Pest tests). Previously delivered production projects across e-commerce, CMS, and automation, including PrestaShop migrations, Go-based CMS backends, and log-processing pipelines on AWS.

Experienced in architecting, deploying, and operating systems on **AWS** (EC2, EBS, S3, API Gateway, Lambda) and in implementing CI/CD, background jobs, and cron-driven tasks. A collaborative team player used to Agile/Scrum environments, code reviews, and cross-functional communication, with a focus on clean, maintainable code and measurable business impact.

## Skills

* **Languages**: JavaScript, PHP, SQL, Go
* **Frameworks**: Laravel, Symfony, Yii, PrestaShop, Node.js, Express.js, Strapi, Jquery, Gin, Go Fiber, Hugo
* **Databases**: MySQL, MongoDB, Redis, SQLite, PostgreSQL
* **DevOps/Tools**: AWS (EC2, Light Sail, Lambda, API Gateway, IAM), Nginx, Apache Supervisor, Shell Script
* **Others**: WebSockets, PHPUnit, REST, GraphQL

## Professional Experiences

### Backend Developer (Remote) at [High Ground](https://highground.life/)

June 2025 – Present

* **Backend Development**: Developed and maintained robust backend systems, including admin panels and APIs for frontend and mobile applications, primarily utilizing Laravel and Filament.

* **Agile Development & Collaboration**: Engaged in a dynamic Scrum environment, actively participating in daily stand-ups to align on plans and address blockers. Attended regular Scrum meetings for discussing features, bugs, implementation, and backlog planning with Project Managers, Product Owners, Head of IT, QAs, and other team members. Continuously tracked assigned tasks and integrated QA feedback from Jira/Taiga, ensuring high-quality code delivery and transparent communication. Produced daily reports for project management and CEO.

* **DevOps & Infrastructure**: Managed server configurations for hosting Laravel applications on Debian, and contributed to CI/CD pipelines using Bitbucket.

* **Quality Assurance & Testing**: Ensured the robustness and reliability of backend solutions by implementing comprehensive testing strategies and participating in code reviews.

### Backend Developer (Remote) at [Pixels Magic Asia](https://www.pixelsmagic.com/)

December 2023 – May 2025 (Full-time)
June 2025 – Present (Part-time) (Hong Kong)

* **Developed and maintained dynamic content management systems** using **PHP, JavaScript, Node.js** **Laravel**, **Strapi**, and **Yii** frameworks, delivering robust and scalable solutions that improved site performance and efficiency.

* **Client Projects**: Contributed to the development of CMS solutions for major global brands including **Qeelin**, **Shiseido**, **Serge Lutens**, **Issey Miyake**, and **Narciso Rodriguez**, enhancing their digital presence and content management capabilities.

* **Database Management**: Ensured data integrity across multiple servers by implementing database migrations and updates while adhering to best practices for reliability and performance.

* **Scripting and Automation**: Improved operational efficiency by leveraging Shell scripting to automate daily traffic reports. Extracted and processed complex server log data to generate actionable insights.

* **Cloud Computing**: Architected, deployed, and managed robust cloud infrastructure on AWS, utilizing services such as **EC2** for hosting applications (React, Vue, Nuxt, Next, WordPress, Laravel, Yii), **EBS** for persistent storage, and **AWS Backup** for data resilience. Developed and integrated serverless solutions using **API Gateway** and **Lambda** for efficient data processing and communication. Maintained strong security postures by managing IAM user access and configuring security groups following least privilege principles.

### Web Developer (Remote) at [MySkinRecipes](https://myskinrecipes.com/)

February 2023 – December 2023 (Bangkok, Thailand)

* E-commerce Platform Development: **Developed and maintained** an e-commerce platform using **Prestashop 8.0**. **Implemented customized modules** for payment processing, tax calculations, and shipping functionalities, ensuring a **seamless user experience**.
* Web Application Development with Automation: Developed a web application utilizing **Laravel**and **Roach PHP** to automate **hourly data scraping**. This project demonstrates proficiency in **data extraction**and **efficient scheduling**.
* Cross-functional Collaboration: **Collaborated effectively** with **cross-functional teams** to **identify and resolve technical website issues**. **Optimized website performance** and **implemented robust security protocols**, contributing to a **secure and efficient e-commerce platform**.
* Quality Assurance and Documentation: Conducted thorough **quality assurance testing** to ensure the **highest standards** in **application functionality**. Maintained **comprehensive development documentation** for future reference, fostering knowledge transfer and ongoing maintenance.

### Web Developer (Hybrid) at Brain Myanmar Co.,Ltd

June 2020 – February 2023 (Yangon, Myanmar)

* Developed **comprehensive project specifications** and **documentation**, including **detailed flowcharts** to visualize **website processes** and **functionalities**.
* Utilized **JavaScript**, **PHP**, **Laravel**, **Google App Script**, and **Excel VBA** to enhance website functionality and improve user experience by implementing new features and optimizing existing functionalities.
* Played an active role in **testing**and **validating**website **functionalities**, conducting **rigorous testing** to identify and fix **bugs**, and ensuring adherence to **project specifications** and **quality standards**.
* Generated daily project reports for the **Project Manager**, providing updates on **progress**, **challenges**, and **accomplishments**, and maintaining clear communication with the **project team** to ensure **alignment**and **timely project completion**.

## Projects

### Streaming Service Backend for Korean Meditech Company

**Objective**: Build a scalable API-only backend to power real-time streaming between hosts and clients for B2B platforms and server-to-client streaming for B2C apps. The system tracks live connection sessions, calculates durations, and exposes analytics for organizations and programs, while providing validated APIs for the MQTT streaming server and multiple client applications.
**My Role**: Started as the sole backend developer, designing the initial MVP with a Filament-based admin panel and Laravel WebSocket-based streaming, then evolving it into a dedicated API backend. Defined and implemented domain models for organizations, programs, devices (host/client), and detailed connection and streaming logs. Initially integrated real-time streaming directly in Laravel via WebSockets, and later migrated to a standalone MQTT streaming server as the system and feature requirements grew. Designed REST APIs consumed by the host app, multiple types of client apps (B2B and B2C), and the MQTT streaming server, which relies on this backend for authentication, authorization, and session validation between hosts and clients. Implemented device lifecycle and session management (connect/disconnect, on/off), enforced organization-level and role-based access control, and built endpoints for analytics dashboards that surface active streams, historical durations, and client counts.   
**Technologies**: **Laravel 12**, **PHP 8.2**, **Laravel Sanctum**, **MySQL**, **Filament (admin MVP)**, **REST APIs**, **WebSockets (MVP)**, **MQTT (current)**, **Server-Sent Events (SSE)**, **Redis**.

### iPad Analytics CMS for US Pharmacy Company

**Objective**: Build a Laravel Filament CMS and analytics backend to power an internal iPad app for a large US-based pharmacy company. The system ingests large CSV/Excel datasets from external data sources, performs aggregations and calculations, and exposes optimized chart APIs consumed by the iPad app.
**My Role**: Designed and implemented the Filament admin panel and underlying data model for pharmacy analytics data, including secure authentication and role-based access. Built robust CSV/Excel import workflows using Maatwebsite Excel (header validation, staged tables, chunked processing, background jobs) with user-facing progress and error notifications via Filament and Laravel Reverb, and scheduled Artisan commands via cron for weekly data refresh and synchronization. Implemented high-performance SQL queries and API endpoints for multiple chart types (such as market share pies and bar charts) tailored for the iPad app, with logging and validation around key parameters, and added automated tests with Pest to cover critical import and chart logic. Collaborated with stakeholders to iterate on new metrics and visualizations as requirements evolved.
**Technologies**: **Laravel 12**, **PHP 8.2**, **Filament 3**, **Laravel Sanctum**, **MySQL**, **Maatwebsite Excel**, **Redis/Predis**, **REST APIs**, **Laravel Reverb**, **PestPHP**.

### MySkinRecipes E-commerce Platform Migration

**Objective**: Migration of MySkinRecipes' e-commerce platform to PrestaShop 8.0, significantly enhancing functionality and user experience.
**My Role**: Develop custom PrestaShop modules to streamline product management, automate tax calculations, improve order management, and implement easy shipping setups with carriers like DHL Express. Additionally, I integrated Stripe for secure payments, designed user-friendly product search features, and implemented a contact form, order history, product review system, and data migration scripts for a seamless transition from the old database.
**Technologies**: **PrestaShop**, **PHP**, **MySQL**, **Redis**, **Symfony Framework**, **MySQL**, **Twig Template Engine (or Smarty Templates)**, and **TypeScript**
[Link](http://www.myskinrecipes.com/shop)

### CSV Upload Project (1 Million Records)

**Objective**: Streamlined data ingestion for massive CSV files (1M+ records) by building a high-performance Laravel application.
**My Role**: I used the Laravel framework, utilizing its queue system for efficient background job processing and WebSocket for real-time data upload progress updates.
**Technologies**: **Laravel**, **JavaScript**, **MySQL**, and **WebSocket**.
[Link](http://github.com/etharrra/csv-upload)

### CMS for the Broadcasting Corporation

**Objective**: Developed a secure and user-friendly CMS for the International Broadcasting Corporation to facilitate efficient website content management.
**My Role**: Designed and implemented secure user authentication using **JWT** to protect access to the CMS. Built CRUD functionality for managing ZIP files, including optimized uploads to the **S3 server** and streamlined file downloads. Developed a command-line interface (CLI) tool for efficient file uploads to servers. Automated file publishing and maintenance tasks using **crontab**, ensuring timely and consistent content updates.
**Technologies**: Go, Gin, PostgreSQL, SQLC, AWS S3.

### Automated Log Data Processing and Integration System

**Objective**: To automate the processing of generating daily traffic logs for the server.
**My Role**: Developed a **Shell script** to parse Apache logs into CSV files and a **Node.js script** to convert these files into JSON and send them to a **Google App Script WebApp**. For China servers, an **AWS API Gateway** and **Lambda function** was implemented to bypass the China firewall. Integrated the workflow with Google Sheets using Google App Script to dynamically store and organize data for reporting.
**Technologies**: **Shell Scripting**, **Node.js**, **AWS Lambda**, **AWS API Gateway**, **Google App Script**, **Google Sheets**.

### Web Scraping Project: Extracting Data from Multiple Websites

**Objective**: To develop an automated web scraping system to efficiently collect targeted data from multiple websites.
**My Role**: Utilized Roach PHP spiders to extract data from designated websites and store it in MySQL database tables. Additionally, I've integrated Laravel's task scheduler and queue system to automate the data extraction process at predefined intervals.
**Technologies**: **Symfony Dom Crawler**, **Roach PHP**, **Laravel**, and **MySQL**

### My Online Invitation Wedding Invitation

**Objective**: Developed a personalized, bilingual (English & Myanmar) digital wedding invitation website to celebrate a special day, featuring elegant animations, ceremony details, a photo gallery, and a story section.
**My Role**: Sole developer for front-end and back-end implementation; collaboratively designed the UI/UX with my wife using Canva, making all decisions on font selection, color schemes, and overall aesthetics. Implemented interactive elements, responsive design, and smooth animations to enhance user experience, and managed full lifecycle deployment.
**Technologies**: React 18, Vite 6, TypeScript, Tailwind CSS v4, motion (animation library), embla-carousel-react.
[Link](https://tharandyuforever.netlify.app/)
[GitHub](https://github.com/etharrra/th-ynd-wedding)

### Generating JSON for the Irodori Website and App

**Android**: [Link](https://play.google.com/store/apps/details?id=jpf.go.jp.irodorionline.irodoriPractice&hl=en&gl=US)
**iOS**: [Link](https://apps.apple.com/us/app/irodori-practice/id1609046625)
**Web**: [Link](https://www.irodori-online.jpf.go.jp/)
**Objective**: This project aims to generate JSON files to be used on the Irodori website and mobile apps.
**Responsibilities**: I was responsible for using Google App Script to generate JSON files from Google Spreadsheets and VBA to create JSON files from Excel. Additionally, I exported these files to an Amazon S3 server.
**Technologies**: **Google App Script**, **VBA**

### Souvenir Map of Japan

**Objective**: This project aimed to create a visually appealing webpage featuring an interactive map of Japan that showcases the unique local souvenirs of each prefecture.
**My Role**: I made a slider to display souvenir items for each prefecture when hovered over on the map, along with an SVG map that highlights the region when hovered over and shows the associated souvenir items when clicked. The souvenir data is stored in a JSON file.
**Technologies**: **HTML**, **CSS**, and **JavaScript**
[Link](https://souvenir-map-japan-th.netlify.app/)

### Japan 47 Prefectures Game: An Interactive Experience

**Objective**: To develop a captivating and interactive game for the Japan Travel Fair, enhancing visitor engagement with Japanese prefectures.
**My Role**: I developed user authorization checks, an interactive roulette game using JavaScript, and a Laravel CMS backend for managing prize items, users, and winning logs and sending emails to winners.
**Technologies**: **JavaScript**, **Laravel**, and **MySQL**
[Link](http://japanbyjapan.com/food/campaign)

## Education

### Diploma in Web Development at KMD Institute

February 2019 – December 2019 (Yangon, Myanmar)
[KMD Institute](https://institute.kmd.com.sg/)

### Bachelor of Arts in English at University of West Yangon

December 2015 – December 2019 (Yangon, Myanmar)
[University of West Yangon](https://en.wikipedia.org/wiki/University_of_West_Yangon)

## Certificates

* SQL (Advanced) Certificate (HackerRank) [https://www.hackerrank.com/certificates/88b934b9eacd](https://www.hackerrank.com/certificates/88b934b9eacd)
* JavaScript Algorithms and Data Structures (freeCodeCamp) [https://www.freecodecamp.org/certification/fcc210b3c7c-347b-4a64-9a9b-0b40d6f05d21/javascript-algorithms-and-data-structures](https://www.freecodecamp.org/certification/fcc210b3c7c-347b-4a64-9a9b-0b40d6f05d21/javascript-algorithms-and-data-structures)
* Back End Development and APIs with Node.js (freeCodeCamp) [https://www.freecodecamp.org/certification/fcc210b3c7c-347b-4a64-9a9b-0b40d6f05d21/back-end-development-and-apis](https://www.freecodecamp.org/certification/fcc210b3c7c-347b-4a64-9a9b-0b40d6f05d21/back-end-development-and-apis)

## Languages

* English: [C2 Proficient](https://cert.efset.org/6QWhJ9)
* Japanese: N4 Passed
