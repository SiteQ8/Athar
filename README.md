<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="about/logo-dark.svg">
    <img src="about/logo.svg" height="84" alt="Athar">
  </picture>
</p>
<!-- /logo -->

# Athar

Athar is a workbench for network forensics. It writes the command for tcpdump, tshark, Zeek, nfdump or Arkime, builds capture filters, measures which connections repeat like a machine, and scores domain names that look random. The name is the Arabic word for a trace (أثر).

It is one page that runs in the browser. There is no server behind it and it works on a machine with no internet, which is where evidence is often read.

<a href="https://siteq8.github.io/Athar/"><img src="about/shot-en.webp" width="820" alt="The opening screen: one hour of connections to three hosts with the beacon score of each, above the list of tasks and the command for the first one"></a>

## Run it

Open [siteq8.github.io/Athar](https://siteq8.github.io/Athar/), or take a copy to the analysis machine and open the file:

```bash
git clone https://github.com/SiteQ8/Athar.git
# then open Athar/index.html in a browser, there is nothing to build
```

## The tools

| Tool | What it does |
|---|---|
| Command forge | Finds the command for a task you describe in a few words. It holds 12 tasks, from DNS queries and files inside a capture to NetFlow, TLS, SMB and capture that can serve as evidence. |
| BPF builder | Puts a capture filter together from its parts, says in plain English what it keeps, and shows it in tcpdump and tshark. |
| Beacon hunter | Reads a Zeek `conn.log`, as text or JSON, or any CSV with a time, a source and a destination, and scores how regular each pair of hosts is. Saves CSV. |
| DGA scorer | Scores a list of domain names by how random they look. Saves CSV. |
| Field reference | Six searchable tables: Zeek logs, capture filters, tshark display filters, nfdump, JA3, and signs of data leaving. |
| Second opinion | Optional. Sends one artifact to a language model you choose and shows the answer. |

The first five send nothing anywhere. The last one sends what you paste to the address you type, and only when you press the button. Any service that accepts the common chat completions request will do, including one on your own machine, and the address, the model and the key are kept only until you close the page. On a real case, sending evidence out may break the chain of custody, so use a model inside your network, or lab data.

## How the scores work

**Beacons.** The score is `0.55 × regularity + 0.22 × size + 0.23 × count`.

- *Regularity* comes from how far the gaps between connections stray from their median, as the median absolute deviation divided by the median. A few odd gaps do not spoil it, as they would with a standard deviation.
- *Size* comes from how much the bytes of each connection vary.
- *Count* grows with the logarithm of the number of connections and is full at 40. A pair with fewer than 6 is marked, because a few points cannot show a rhythm.

In the sample on the page, a program that connects every minute scores 0.97, one with a loose clock 0.78, and a person browsing 0.23.

**Domain names.** The part before the ending is scored, so `example.com.kw` is read as `example`. The largest share, about a third, is how many neighboring letters are common in English. Entropy, consonants in a row, length, digits and an ending that is often abused make up the rest.

## Limits

- A score says what deserves a look. Updates and health checks are as regular as malware, so check the destination, and check a name against the age of its registration.
- Names of content networks and cloud resources look random too, and so does an Arabic name, which DNS writes in Latin letters after `xn--`. A phishing name made of real words does not.
- The letter pairs are English, so names in other languages score a little higher than they should.
- Everything is read into the memory of the browser. For a large log, cut out the hosts you care about first, or use RITA.
- Capture and analyze only traffic you are authorized to handle.

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Athar is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). The options of tshark and Zeek change between releases, so a command the book asks its reader to run is taken from Athar, after it has been tried. It adds:

- The difference between a filter that drops a packet while capturing and one that only hides it on the screen (chapter 8, Network and Cloud Security, Residency and Sovereignty)
- How the regularity of a connection is worked out, from the gaps between visits and how alike their sizes are, with a sample to work through (chapter 19, Security Operations, Threat Intelligence and Incident Response)
- A capture that can stand as evidence: whole packets, and a hash taken before anyone touches the file (chapter 19, Security Operations, Threat Intelligence and Incident Response)

The [About page](https://siteq8.github.io/Athar/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

أثر أداة لمن يحقق في حركة الشبكة، تكتب له أمر tshark أو Zeek أو nfdump، وتبني مرشح الالتقاط، وتبين أي الاتصالات يتكرر بانتظام كأن آلة تجريه، وكل ذلك في المتصفح بلا إنترنت.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

تتغير خيارات tshark وZeek بين إصدار وآخر، فالأمر الذي يطلب الكتاب من قارئه أن يشغله يؤخذ من الأداة بعد تجربته.

- الفرق بين مرشح يحذف الحزمة عند الالتقاط ومرشح يخفيها عند العرض (الفصل 7، أمن الشبكات)
- كيف يحسب انتظام الاتصال من الفواصل الزمنية وتشابه الأحجام، مع عينة يعيد القارئ حسابها (الفصل 14، مراقبة الأمن والعمليات الأمنية)
- التقاط الحركة دليلا يصلح للتحقيق: حزم كاملة وبصمة تحسب قبل أن يلمس الملف أحد (الفصل 15، الاستجابة للحوادث والتحقيق الرقمي)

في [صفحة عن الأداة](https://siteq8.github.io/Athar/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

MIT, see [LICENSE](LICENSE). Athar is independent work and is not tied to any training provider, vendor or certification body.
